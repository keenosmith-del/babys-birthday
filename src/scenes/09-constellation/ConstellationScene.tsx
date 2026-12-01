import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { serializeArtwork } from "../../components/animation/serializeArtwork";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import {
  constellationKeyId,
  constellationStarCount,
} from "../../content/constellation";

import ConstellationCanvas from "./ConstellationCanvas";

import KeyIllustration from "./KeyIllustration";

import "./constellation.css";

const introduction = [
  {
    id: "constellation-look-up",

    text: "Look up, baby.",

    animation: "fade",

    fadeInMs: 900,
    holdMs: 2000,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
  {
    id: "constellation-distance",

    text: "No matter where we are...",

    animation: "fade",

    fadeInMs: 650,
    holdMs: 2200,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
  {
    id: "constellation-same-stars",

    text: "We're looking at the same stars.",

    animation: "stream",

    initialDelayMs: 100,
    characterDelayMs: 65,
    holdMs: 2300,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
] as const satisfies readonly NarrativeMessage[];

const conclusion = [
  {
    id: "constellation-scratch-reminder",

    text: "Remember that little scratch card I gave you?",

    animation: "fade",

    fadeInMs: 650,
    holdMs: 2600,
    fadeOutMs: 650,
    gapAfterMs: 250,
  },
  {
    id: "constellation-need-it",

    text: "You're going to need it now.",

    animation: "fade",

    fadeInMs: 600,
    holdMs: 2000,
    fadeOutMs: 600,
    gapAfterMs: 300,
  },
] as const satisfies readonly NarrativeMessage[];

type Phase =
  | "introduction"
  | "connecting"
  | "key"
  | "flying"
  | "collected"
  | "outro";

interface ConstellationSceneProps {
  onComplete: () => void;
}

interface KeyFlight {
  source: DOMRect;
  image: string;
}

export default function ConstellationScene({
  onComplete,
}: ConstellationSceneProps) {
  const [phase, setPhase] = useState<Phase>("introduction");

  const [connected, setConnected] = useState(0);

  const [flight, setFlight] = useState<KeyFlight | null>(null);

  const keyRef = useRef<HTMLDivElement>(null);

  const collectionStarted = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const beginConstellation = useCallback(() => {
    setPhase("connecting");
  }, []);

  /*
   * Reveal the key after the final
   * heart connection has appeared.
   */

  useEffect(() => {
    if (phase !== "connecting" || connected !== constellationStarCount) {
      return;
    }

    const timer = window.setTimeout(
      () => {
        playSound("reveal");

        setPhase("key");
      },
      reduced ? 700 : 1600,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, connected, reduced]);

  function keepKey() {
    if (phase !== "key" || !keyRef.current || collectionStarted.current) {
      return;
    }

    const image = serializeArtwork(keyRef.current);

    const source = keyRef.current.getBoundingClientRect();

    collectionStarted.current = true;

    setFlight({
      source,
      image,
    });

    playSound("select");

    setPhase("flying");
  }

  function finishCollection() {
    if (!flight) {
      return;
    }

    collectGift({
      id: constellationKeyId,

      kind: "keepsake",

      title: "Your little silver key",

      description:
        "Found under the same stars.\nYou'll need this for something special.",

      color: "#E4E5E7",

      accent: "#777B82",

      imageDataUrl: flight.image,
    });

    setFlight(null);

    setPhase("collected");
  }

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(() => setPhase("outro"), 750);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  const keyPhase =
    phase === "key" || phase === "flying" || phase === "collected";

  const hidden = phase === "flying" || phase === "collected";

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={keyPhase ? "key" : phase}
          className="constellation-transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduced ? 0 : 0.65,

            ease: "easeInOut",
          }}
        >
          {phase === "introduction" && (
            <NarrativeSequence
              messages={introduction}
              onComplete={beginConstellation}
            />
          )}

          {phase === "connecting" && (
            <section className="constellation-scene">
              <h1 className="birthday-message">Connect the stars.</h1>

              <ConstellationCanvas
                connected={connected}
                onConnect={setConnected}
              />

              <p className="constellation-progress" aria-live="polite">
                {connected === constellationStarCount
                  ? "You found something."
                  : `${connected} of ${constellationStarCount} stars connected`}
              </p>

              <p className="constellation-instruction">
                {connected === 0 ? "Follow the little light." : " "}
              </p>
            </section>
          )}

          {keyPhase && (
            <section className="constellation-scene constellation-key-scene">
              <h1 className="birthday-message">Look what you found.</h1>

              <motion.div
                ref={keyRef}
                className="constellation-key-artwork"
                initial={{
                  opacity: 0,
                  y: reduced ? 0 : 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reduced ? 0 : 0.8,
                }}
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <KeyIllustration />
              </motion.div>

              <div
                className="constellation-key-actions"
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <button
                  type="button"
                  className="button button--primary"
                  disabled={phase !== "key"}
                  onClick={keepKey}
                >
                  Keep this
                </button>
              </div>
            </section>
          )}

          {phase === "outro" && (
            <NarrativeSequence messages={conclusion} onComplete={onComplete} />
          )}
        </motion.div>
      </AnimatePresence>

      {phase === "flying" && flight && (
        <CollectAnimation source={flight.source} onComplete={finishCollection}>
          <img
            className="constellation-flight-image"
            src={flight.image}
            alt=""
            draggable={false}
          />
        </CollectAnimation>
      )}
    </>
  );
}
