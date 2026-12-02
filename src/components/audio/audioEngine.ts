import { create } from "zustand";

import { createBackgroundMusic } from "./backgroundMusic";

export type SoundEffect =
  | "select"
  | "gift-open"
  | "paper-tear"
  | "collect"
  | "scratch"
  | "reveal"
  | "box-close"
  | "camera"
  | "paper"
  | "bead"
  | "pour"
  | "pop"
  | "star"
  | "unlock"
  | "candle"
  | "celebrate"
  | "braai-tongs"
  | "bottle-open"
  | "wish-countdown"
  | "wish-go"
  | "candle-blow"
  | "flight"
  | "arrival"
  | "paper-unfold"
  | "paper-crumple";

interface AudioState {
  volume: number;
  muted: boolean;
  ready: boolean;
}

export const useAudioStore = create<AudioState>(() => ({
  volume: 35,
  muted: false,
  ready: false,
}));

interface AudioGraph {
  context: AudioContext;
  master: GainNode;
  music: GainNode;
  effects: GainNode;
  musicSource: AudioBufferSourceNode;
  noiseBuffer: AudioBuffer;
}

let graph: AudioGraph | null = null;

const lastPlayed = new Map<SoundEffect, number>();

const effectIntervals: Partial<Record<SoundEffect, number>> = {
  select: 70,
  scratch: 85,
  bead: 60,
  pop: 65,
  star: 100,
  collect: 180,
  paper: 100,
};

function createNoiseBuffer(context: AudioContext) {
  const length = Math.round(context.sampleRate);

  const buffer = context.createBuffer(1, length, context.sampleRate);

  const samples = buffer.getChannelData(0);

  for (let i = 0; i < length; i++) {
    samples[i] = Math.random() * 2 - 1;
  }

  return buffer;
}

function applyVolume() {
  if (!graph) {
    return;
  }

  const { volume, muted } = useAudioStore.getState();

  const target = muted ? 0 : volume / 100;

  graph.master.gain.setTargetAtTime(target, graph.context.currentTime, 0.055);
}

function createAudioGraph(): AudioGraph {
  const context = new AudioContext();

  const master = context.createGain();

  const music = context.createGain();

  const effects = context.createGain();

  master.gain.value = 0;

  music.gain.value = 0;

  effects.gain.value = 0.65;

  music.connect(master);

  effects.connect(master);

  master.connect(context.destination);

  const musicSource = context.createBufferSource();

  musicSource.buffer = createBackgroundMusic(context);

  musicSource.loop = true;

  musicSource.connect(music);

  musicSource.start();

  music.gain.setTargetAtTime(0.32, context.currentTime, 0.85);

  return {
    context,
    master,
    music,
    effects,
    musicSource,
    noiseBuffer: createNoiseBuffer(context),
  };
}

/*
 * Attempt audio playback immediately.
 *
 * If browser autoplay restrictions
 * suspend the AudioContext, a trusted
 * pointer or keyboard interaction
 * can retry the same audio graph.
 *
 * Only one background music source
 * is created for the application.
 */

export function unlockAudio() {
  try {
    if (graph && graph.context.state === "closed") {
      graph = null;
    }

    if (!graph) {
      graph = createAudioGraph();

      applyVolume();

      const activeGraph = graph;

      const syncState = () => {
        if (graph !== activeGraph) {
          return;
        }

        const ready = activeGraph.context.state === "running";

        if (useAudioStore.getState().ready !== ready) {
          useAudioStore.setState({
            ready,
          });
        }
      };

      activeGraph.context.addEventListener("statechange", syncState);

      syncState();
    }

    const activeGraph = graph;

    const context = activeGraph.context;

    if (context.state === "running") {
      if (!useAudioStore.getState().ready) {
        useAudioStore.setState({
          ready: true,
        });
      }

      return;
    }

    void context
      .resume()
      .then(() => {
        if (graph !== activeGraph) {
          return;
        }

        useAudioStore.setState({
          ready: context.state === "running",
        });
      })
      .catch(() => {
        if (graph !== activeGraph) {
          return;
        }

        useAudioStore.setState({
          ready: context.state === "running",
        });
      });
  } catch {
    useAudioStore.setState({
      ready: false,
    });
  }
}

export function setAudioVolume(volume: number) {
  useAudioStore.setState({
    volume: Math.max(0, Math.min(100, volume)),

    muted: false,
  });

  applyVolume();
}

export function toggleAudioMute() {
  useAudioStore.setState((state) => ({
    muted: !state.muted,
  }));

  applyVolume();
}

/*
 * Soft tonal effects.
 */

function tone(
  frequency: number,
  duration: number,
  volume: number,
  delay = 0,
  type: OscillatorType = "sine",
) {
  if (!graph) {
    return;
  }

  const { context, effects } = graph;

  const start = context.currentTime + delay;

  const oscillator = context.createOscillator();

  const envelope = context.createGain();

  oscillator.type = type;

  oscillator.frequency.setValueAtTime(frequency, start);

  envelope.gain.setValueAtTime(0.0001, start);

  envelope.gain.exponentialRampToValueAtTime(volume, start + 0.012);

  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(envelope);

  envelope.connect(effects);

  oscillator.start(start);

  oscillator.stop(start + duration + 0.02);

  oscillator.onended = () => {
    oscillator.disconnect();

    envelope.disconnect();
  };
}

/*
 * Filtered noise for tactile sounds.
 */

function noise(
  duration: number,
  volume: number,
  frequency: number,
  delay = 0,
  filterType: BiquadFilterType = "bandpass",
) {
  if (!graph) {
    return;
  }

  const { context, effects, noiseBuffer } = graph;

  const start = context.currentTime + delay;

  const source = context.createBufferSource();

  const filter = context.createBiquadFilter();

  const envelope = context.createGain();

  source.buffer = noiseBuffer;

  source.loop = true;

  filter.type = filterType;

  filter.frequency.value = frequency;

  filter.Q.value = 0.7;

  envelope.gain.setValueAtTime(0.0001, start);

  envelope.gain.exponentialRampToValueAtTime(volume, start + 0.008);

  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  source.connect(filter);

  filter.connect(envelope);

  envelope.connect(effects);

  source.start(start);

  source.stop(start + duration + 0.02);

  source.onended = () => {
    source.disconnect();

    filter.disconnect();

    envelope.disconnect();
  };
}

/*
 * Movement-sensitive scratch-card friction.
 *
 * Combines filtered abrasive noise,
 * lower-frequency surface friction
 * and irregular granular modulation.
 *
 * A single audio source is maintained
 * throughout each scratching gesture.
 */

export function createScratchFriction() {
  let idleTimer: number | null = null;

  function createPlayback(activeGraph: AudioGraph) {
    const { context, effects, noiseBuffer } = activeGraph;

    const source = context.createBufferSource();

    const textureSource = context.createBufferSource();

    const highPass = context.createBiquadFilter();

    const lowPass = context.createBiquadFilter();

    const bodyFilter = context.createBiquadFilter();

    const bodyGain = context.createGain();

    const granularGain = context.createGain();

    const movementGain = context.createGain();

    /*
     * Higher-frequency abrasive texture.
     */

    highPass.type = "highpass";

    highPass.frequency.value = 850;

    highPass.Q.value = 0.55;

    lowPass.type = "lowpass";

    lowPass.frequency.value = 5200;

    lowPass.Q.value = 0.6;

    /*
     * Lower-frequency friction gives
     * the scraping sound some body.
     */

    bodyFilter.type = "bandpass";

    bodyFilter.frequency.value = 1100;

    bodyFilter.Q.value = 0.85;

    bodyGain.gain.value = 0.38;

    /*
     * Irregular granular amplitude.
     *
     * Generate tiny variations in
     * pressure and surface texture.
     */

    const sampleRate = context.sampleRate;

    const textureLength = Math.round(sampleRate * 0.85);

    const textureBuffer = context.createBuffer(1, textureLength, sampleRate);

    const texture = textureBuffer.getChannelData(0);

    let current = 0.55;

    let target = current;

    let nextChange = 0;

    for (let index = 0; index < texture.length; index++) {
      if (index >= nextChange) {
        target = 0.18 + Math.random() * 0.82;

        nextChange =
          index +
          Math.max(
            1,
            Math.round(sampleRate * (0.0015 + Math.random() * 0.008)),
          );
      }

      current += (target - current) * 0.12;

      texture[index] = current;
    }

    source.buffer = noiseBuffer;

    source.loop = true;

    textureSource.buffer = textureBuffer;

    textureSource.loop = true;

    granularGain.gain.value = 0;

    movementGain.gain.value = 0;

    /*
     * Layer the abrasive and body
     * frequencies before modulation.
     */

    source.connect(highPass);

    highPass.connect(lowPass);

    lowPass.connect(granularGain);

    source.connect(bodyFilter);

    bodyFilter.connect(bodyGain);

    bodyGain.connect(granularGain);

    textureSource.connect(granularGain.gain);

    granularGain.connect(movementGain);

    movementGain.connect(effects);

    const now = context.currentTime;

    source.start(
      now,

      Math.random() * noiseBuffer.duration,
    );

    textureSource.start(
      now,

      Math.random() * textureBuffer.duration,
    );

    let released = false;

    function release() {
      if (released) {
        return;
      }

      released = true;

      function disconnect() {
        source.disconnect();

        textureSource.disconnect();

        highPass.disconnect();

        lowPass.disconnect();

        bodyFilter.disconnect();

        bodyGain.disconnect();

        granularGain.disconnect();

        movementGain.disconnect();
      }

      if (context.state === "closed") {
        disconnect();

        return;
      }

      const time = context.currentTime;

      movementGain.gain.cancelScheduledValues(time);

      movementGain.gain.setTargetAtTime(0, time, 0.012);

      source.onended = disconnect;

      source.stop(time + 0.065);

      textureSource.stop(time + 0.065);
    }

    return {
      activeGraph,

      context,

      movementGain,

      highPass,

      lowPass,

      release,
    };
  }

  let playback: ReturnType<typeof createPlayback> | null = null;

  /*
   * Stop immediately when scratching
   * ends, with a tiny audio fade to
   * prevent audible clicking.
   */

  function stop() {
    if (idleTimer !== null) {
      window.clearTimeout(idleTimer);

      idleTimer = null;
    }

    const currentPlayback = playback;

    playback = null;

    currentPlayback?.release();
  }

  /*
   * Movement controls the intensity
   * and roughness of the friction.
   */

  function move(distance: number, elapsedMs: number) {
    if (!graph || graph.context.state !== "running" || distance < 0.3) {
      return;
    }

    if (playback && playback.activeGraph !== graph) {
      stop();
    }

    if (!playback) {
      playback = createPlayback(graph);
    }

    const { context, movementGain, highPass, lowPass } = playback;

    const speed = distance / Math.max(4, elapsedMs);

    const intensity = Math.min(1, Math.max(0.08, speed / 1.3));

    const now = context.currentTime;

    /*
     * Slow movement sounds soft.
     * Fast movement becomes rougher
     * and slightly brighter.
     */

    const gain = 0.045 + intensity * 0.18;

    movementGain.gain.cancelScheduledValues(now);

    movementGain.gain.setTargetAtTime(gain, now, 0.018);

    highPass.frequency.setTargetAtTime(650 + intensity * 650, now, 0.045);

    lowPass.frequency.setTargetAtTime(3400 + intensity * 2400, now, 0.045);

    /*
     * If the cursor stops moving,
     * stop the friction even while
     * the mouse is still held down.
     */

    if (idleTimer !== null) {
      window.clearTimeout(idleTimer);
    }

    idleTimer = window.setTimeout(stop, 95);
  }

  return {
    move,
    stop,
  };
}

/*
 * Continuous charcoal braai ambience.
 *
 * Filtered noise produces the gentle
 * sizzle of cooking meat. Occasional
 * short bursts simulate crackling coals.
 *
 * Returns an explicit cleanup function
 * so the ambience cannot leak into
 * subsequent scenes.
 */

export function startBraaiSizzle(): () => void {
  const activeGraph = graph;

  if (!activeGraph) {
    return () => {};
  }

  const { context, effects, noiseBuffer } = activeGraph;

  if (context.state === "closed") {
    return () => {};
  }

  const source = context.createBufferSource();

  const highPass = context.createBiquadFilter();

  const lowPass = context.createBiquadFilter();

  const envelope = context.createGain();

  source.buffer = noiseBuffer;

  source.loop = true;

  highPass.type = "highpass";

  highPass.frequency.value = 950;

  lowPass.type = "lowpass";

  lowPass.frequency.value = 4700;

  envelope.gain.value = 0;

  source.connect(highPass);

  highPass.connect(lowPass);

  lowPass.connect(envelope);

  envelope.connect(effects);

  source.start();

  envelope.gain.setTargetAtTime(0.032, context.currentTime, 0.45);

  let stopped = false;

  /*
   * Irregular little crackles beneath
   * the continuous cooking sound.
   */

  const crackleTimer = window.setInterval(() => {
    if (stopped || graph !== activeGraph || context.state !== "running") {
      return;
    }

    const { muted, volume } = useAudioStore.getState();

    if (muted || volume === 0) {
      return;
    }

    if (Math.random() > 0.58) {
      noise(
        0.035 + Math.random() * 0.06,

        0.025 + Math.random() * 0.03,

        1200 + Math.random() * 2200,
      );
    }
  }, 440);

  function disconnect() {
    source.disconnect();

    highPass.disconnect();

    lowPass.disconnect();

    envelope.disconnect();
  }

  source.onended = disconnect;

  return () => {
    if (stopped) {
      return;
    }

    stopped = true;

    window.clearInterval(crackleTimer);

    if (context.state === "closed") {
      disconnect();

      return;
    }

    const now = context.currentTime;

    envelope.gain.cancelScheduledValues(now);

    envelope.gain.setTargetAtTime(0, now, 0.035);

    try {
      source.stop(now + 0.16);
    } catch {
      disconnect();
    }
  };
}

function collectionChime() {
  tone(659.25, 0.28, 0.065);

  tone(880, 0.32, 0.045, 0.09);
}

function celebration() {
  noise(0.2, 0.13, 1800);

  noise(0.35, 0.08, 900, 0.07);

  tone(523.25, 0.42, 0.055, 0.04);

  tone(659.25, 0.45, 0.05, 0.12);

  tone(783.99, 0.48, 0.045, 0.2);
}

/*
 * Public sound interface.
 *
 * Future scenes only need to import
 * playSound and select an effect.
 */

export function playSound(effect: SoundEffect) {
  if (!graph) {
    return;
  }

  const { muted, volume } = useAudioStore.getState();

  if (muted || volume === 0) {
    return;
  }

  const now = performance.now();

  const minimumInterval = effectIntervals[effect] ?? 60;

  const previous = lastPlayed.get(effect) ?? -Infinity;

  if (now - previous < minimumInterval) {
    return;
  }

  lastPlayed.set(effect, now);

  switch (effect) {
    case "select":
      tone(740, 0.075, 0.032);
      break;

    case "gift-open":
      celebration();
      break;

    case "paper-tear":
      noise(0.16, 0.15, 2100);
      noise(0.09, 0.07, 1300, 0.055);
      break;

    case "collect":
      collectionChime();
      break;

    case "scratch":
      noise(0.105, 0.055, 1900);
      break;

    case "reveal":
      tone(523.25, 0.35, 0.055);
      tone(783.99, 0.4, 0.04, 0.08);
      break;

    case "box-close":
      noise(0.065, 0.1, 700);
      tone(170, 0.09, 0.055);
      break;

    case "camera":
      noise(0.07, 0.13, 1600);
      noise(0.1, 0.07, 1000, 0.075);
      break;

    case "paper":
      noise(0.18, 0.09, 1600);
      break;

    case "paper-unfold":
      /*
       * A loose succession of dry
       * paper creases opening.
       */

      noise(0.18, 0.055, 1600);

      noise(0.12, 0.065, 2800, 0.08);

      noise(0.16, 0.045, 2100, 0.19);

      noise(0.11, 0.035, 3400, 0.3);

      noise(0.18, 0.025, 1250, 0.4);

      break;

    case "paper-crumple":
      /*
       * Shorter and sharper folds as
       * the paper compresses again.
       */

      noise(0.09, 0.065, 2300);

      noise(0.11, 0.055, 3100, 0.06);

      noise(0.09, 0.075, 1900, 0.13);

      noise(0.15, 0.04, 2700, 0.2);

      break;

    case "bead":
      tone(1046.5, 0.075, 0.035);
      noise(0.045, 0.045, 2500);
      break;

    case "pour":
      noise(0.8, 0.065, 650);
      break;

    case "pop":
      tone(420, 0.09, 0.045);
      noise(0.04, 0.04, 800);
      break;

    case "star":
      tone(987.77, 0.42, 0.045);
      break;

    case "unlock":
      noise(0.065, 0.11, 1400);
      tone(220, 0.11, 0.06, 0.07);
      break;

    case "candle":
      noise(0.2, 0.065, 2200);
      break;

    case "braai-tongs":
      /*
       * Small metallic click, followed
       * by a soft movement of food.
       */

      tone(1450, 0.055, 0.045, 0, "triangle");

      noise(0.045, 0.07, 2900);

      tone(920, 0.07, 0.025, 0.055, "triangle");

      noise(0.16, 0.035, 1700, 0.07);

      break;

    case "bottle-open":
      /*
       * Crown cap releasing,
       * pressure escaping and fizz.
       */

      tone(1750, 0.055, 0.08, 0, "triangle");

      tone(380, 0.075, 0.085, 0.018);

      noise(0.045, 0.16, 2800);

      noise(0.32, 0.13, 4100, 0.035, "highpass");

      noise(0.68, 0.055, 2400, 0.12, "highpass");

      break;

    case "wish-countdown":
      /*
       * A soft audible count.
       *
       * She can follow the countdown
       * with her eyes closed.
       */

      tone(523.25, 0.18, 0.045);

      break;

    case "wish-go":
      /*
       * Slightly higher cue indicating
       * that it is time to blow.
       */

      tone(659.25, 0.24, 0.055);

      tone(783.99, 0.2, 0.035, 0.08);

      break;

    case "candle-blow":
      /*
       * Soft simulated breath.
       *
       * No microphone input.
       */

      noise(0.55, 0.085, 850, 0, "lowpass");

      noise(0.32, 0.045, 1700, 0.12);

      noise(0.2, 0.025, 2600, 0.25);

      break;

    case "flight":
      /*
       * A quiet aircraft-like sound.
       * Deliberately much softer than
       * the interactive sound effects.
       */

      noise(2.8, 0.025, 480, 0, "lowpass");

      noise(1.6, 0.012, 920, 0.15);

      break;

    case "arrival":
      /*
       * Soft arrival chime.
       */

      tone(523.25, 0.32, 0.045);

      tone(659.25, 0.38, 0.04, 0.12);

      tone(783.99, 0.42, 0.035, 0.24);

      break;

    case "celebrate":
      celebration();
      break;
  }
}

/*
 * Clean up the old audio graph if Vite
 * replaces this module during development.
 */

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    const previous = graph;

    graph = null;

    lastPlayed.clear();

    if (previous) {
      void previous.context.close().catch(() => {});
    }
  });
}
