const SAMPLE_RATE = 22050;

const BPM = 76;

const BEAT = 60 / BPM;

const BAR = BEAT * 4;

const CHORDS = [
  [48, 55, 60, 64],
  [45, 52, 57, 60],
  [41, 48, 53, 57],
  [43, 50, 55, 59],

  [48, 55, 60, 64],
  [40, 47, 52, 55],
  [41, 48, 53, 57],
  [43, 50, 55, 60],

  [45, 52, 57, 60],
  [40, 47, 52, 55],
  [41, 48, 53, 57],
  [48, 55, 60, 64],

  [41, 48, 53, 57],
  [45, 52, 57, 60],
  [43, 50, 55, 59],
  [43, 50, 55, 62],
] as const;

interface MelodyNote {
  bar: number;
  beat: number;
  note: number;
  velocity: number;
}

const MELODY: readonly MelodyNote[] = [
  { bar: 0, beat: 1, note: 76, velocity: 0.12 },
  { bar: 0, beat: 3, note: 74, velocity: 0.09 },

  { bar: 1, beat: 0, note: 72, velocity: 0.11 },
  { bar: 1, beat: 2.5, note: 76, velocity: 0.09 },

  { bar: 2, beat: 1, note: 77, velocity: 0.11 },
  { bar: 2, beat: 3, note: 76, velocity: 0.09 },

  { bar: 3, beat: 1, note: 74, velocity: 0.1 },

  { bar: 4, beat: 1, note: 72, velocity: 0.1 },
  { bar: 4, beat: 3, note: 76, velocity: 0.12 },

  { bar: 5, beat: 2, note: 71, velocity: 0.09 },

  { bar: 6, beat: 1, note: 72, velocity: 0.11 },
  { bar: 6, beat: 3, note: 69, velocity: 0.08 },

  { bar: 7, beat: 1, note: 67, velocity: 0.1 },

  { bar: 8, beat: 1, note: 72, velocity: 0.1 },
  { bar: 8, beat: 3, note: 76, velocity: 0.11 },

  { bar: 9, beat: 2, note: 79, velocity: 0.09 },

  { bar: 10, beat: 1, note: 77, velocity: 0.11 },
  { bar: 10, beat: 3, note: 76, velocity: 0.08 },

  { bar: 11, beat: 1, note: 72, velocity: 0.11 },

  { bar: 12, beat: 1, note: 69, velocity: 0.09 },
  { bar: 12, beat: 3, note: 72, velocity: 0.1 },

  { bar: 13, beat: 2, note: 76, velocity: 0.1 },

  { bar: 14, beat: 1, note: 74, velocity: 0.1 },

  { bar: 15, beat: 1, note: 67, velocity: 0.09 },
];

function noteFrequency(note: number) {
  return 440 * Math.pow(2, (note - 69) / 12);
}

/*
 * Render a soft, decaying piano-inspired note.
 *
 * The result is deliberately closer to
 * a quiet felt-piano texture than a
 * bright synthesizer.
 */

function renderNote(
  samples: Float32Array,
  startTime: number,
  note: number,
  velocity: number,
  duration = 2.6,
) {
  const frequency = noteFrequency(note);

  const start = Math.round(startTime * SAMPLE_RATE);

  const count = Math.round(duration * SAMPLE_RATE);

  for (let i = 0; i < count; i++) {
    const time = i / SAMPLE_RATE;

    const attack = Math.min(1, time / 0.018);

    const release = Math.min(1, (duration - time) / 0.2);

    const envelope = attack * Math.exp(-time * 1.65) * release;

    const phase = 2 * Math.PI * frequency * time;

    const fundamental = Math.sin(phase);

    const secondHarmonic =
      Math.sin(phase * 2.001) * 0.18 * Math.exp(-time * 2.4);

    const thirdHarmonic = Math.sin(phase * 3.002) * 0.055 * Math.exp(-time * 4);

    const value =
      (fundamental + secondHarmonic + thirdHarmonic) * envelope * velocity;

    /*
     * Wrap note tails across the
     * end of the composition.
     */

    const index = (start + i) % samples.length;

    samples[index] += value;
  }
}

export function createBackgroundMusic(context: AudioContext): AudioBuffer {
  const duration = CHORDS.length * BAR;

  const length = Math.round(duration * SAMPLE_RATE);

  const buffer = context.createBuffer(1, length, SAMPLE_RATE);

  const samples = buffer.getChannelData(0);

  CHORDS.forEach((chord, barIndex) => {
    const start = barIndex * BAR;

    /*
     * Warm, soft bass.
     */

    renderNote(samples, start, chord[0], 0.115, 3.1);

    /*
     * Quiet broken chords.
     */

    renderNote(samples, start + BEAT * 0.5, chord[1], 0.07);

    renderNote(samples, start + BEAT, chord[2], 0.075);

    renderNote(samples, start + BEAT * 1.5, chord[3], 0.065);

    renderNote(samples, start + BEAT * 2, chord[1], 0.065);

    renderNote(samples, start + BEAT * 2.75, chord[2], 0.06);

    renderNote(samples, start + BEAT * 3.25, chord[3], 0.045);
  });

  /*
   * Sparse upper melody.
   */

  MELODY.forEach((note) => {
    renderNote(
      samples,
      note.bar * BAR + note.beat * BEAT,
      note.note,
      note.velocity,
      2.5,
    );
  });

  /*
   * Subtle room-like reflections.
   */

  const dry = new Float32Array(samples);

  const delayA = Math.round(SAMPLE_RATE * 0.073);

  const delayB = Math.round(SAMPLE_RATE * 0.147);

  for (let i = 0; i < length; i++) {
    samples[i] += dry[(i - delayA + length) % length] * 0.09;

    samples[i] += dry[(i - delayB + length) % length] * 0.045;
  }

  /*
   * Normalise to a conservative peak.
   */

  let peak = 0;

  for (let i = 0; i < length; i++) {
    peak = Math.max(peak, Math.abs(samples[i]));
  }

  if (peak > 0) {
    const scale = 0.75 / peak;

    for (let i = 0; i < length; i++) {
      samples[i] *= scale;
    }
  }

  return buffer;
}
