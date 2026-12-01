import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { serializeArtwork } from "../../components/animation/serializeArtwork";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { loveLetter, loveLetterGiftId } from "../../content/loveLetter";

import SealedEnvelope from "../10-treasure-hunt/SealedEnvelope";

import EnvelopeOpening from "./EnvelopeOpening";

import LetterPaper from "./LetterPaper";

import "../10-treasure-hunt/treasure-hunt.css";

import "./love-letter.css";

type Phase =
  | "sealed"
  | "opening"
  | "reading"
  | "closing"
  | "closed"
  | "flying"
  | "collected"
  | "outro";

interface LoveLetterSceneProps {
  onComplete: () => void;
}

interface LetterFlight {
  source: DOMRect;

  image: string;
}

const conclusion = [
  {
    id: "letter-almost-done",

    text: "Okay baby, almost done.",

    animation: "fade",

    fadeInMs: 600,
    holdMs: 1800,
    fadeOutMs: 600,
    gapAfterMs: 300,
  },
  {
    id: "letter-more-gifts",

    text: "Besides all these gifts stuffed into a tiny application just for you...",

    animation: "stream",

    initialDelayMs: 150,
    characterDelayMs: 45,
    holdMs: 2200,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
] as const satisfies readonly NarrativeMessage[];

export default function LoveLetterScene({ onComplete }: LoveLetterSceneProps) {
  const [phase, setPhase] = useState<Phase>("sealed");

  const [flight, setFlight] = useState<LetterFlight | null>(null);

  const artworkRef = useRef<HTMLDivElement>(null);

  const openingStarted = useRef(false);

  const collectionStarted = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  /*
   * The light has already been turned
   * on during the previous scene.
   */

  function openEnvelope() {
    if (phase !== "sealed" || openingStarted.current) {
      return;
    }

    openingStarted.current = true;

    playSound("paper");

    setPhase("opening");
  }

  const beginReading = useCallback(() => {
    playSound("paper");

    setPhase("reading");
  }, []);

  /*
   * The reading scene never advances
   * automatically.
   */

  function keepLetter() {
    if (phase !== "reading" || collectionStarted.current) {
      return;
    }

    collectionStarted.current = true;

    playSound("paper");

    setPhase("closing");
  }

  const finishClosing = useCallback(() => {
    playSound("box-close");

    setPhase("closed");
  }, []);

  /*
   * Export the fully closed envelope,
   * rather than an intermediate frame
   * of the opening animation.
   */

  useEffect(() => {
    if (phase !== "closed") {
      return;
    }

    const timer = window.setTimeout(
      () => {
        if (!artworkRef.current) {
          return;
        }

        const image = serializeArtwork(artworkRef.current);

        const source = artworkRef.current.getBoundingClientRect();

        setFlight({
          image,
          source,
        });

        setPhase("flying");
      },
      reduced ? 100 : 550,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, reduced]);

  function finishCollection() {
    if (!flight) {
      return;
    }

    collectGift({
      id: loveLetterGiftId,

      kind: "keepsake",

      title: "A letter from me to you",

      description:
        "For whenever you need a little reminder of how much I love you.",

      color: "#EBD7DC",

      accent: "#91636D",

      imageDataUrl: flight.image,

      letter: {
        ...loveLetter,

        paragraphs: [...loveLetter.paragraphs],
      },
    });

    setFlight(null);

    setPhase("collected");
  }

  /*
   * Respect the collection panel if
   * she opens it immediately after
   * keeping the letter.
   */

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(() => setPhase("outro"), 900);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  const openingPhase = phase === "sealed" || phase === "opening";

  const closingPhase =
    phase === "closing" ||
    phase === "closed" ||
    phase === "flying" ||
    phase === "collected";

  const hidden = phase === "flying" || phase === "collected";

  const sceneKey = openingPhase ? "envelope" : closingPhase ? "closing" : phase;

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={sceneKey}
          className="love-letter-transition"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,

            scale: phase === "reading" && !reduced ? 0.96 : 1,
          }}
          transition={{
            duration: reduced ? 0 : 0.55,

            ease: "easeInOut",
          }}
        >
          {/* Unlocked envelope */}

          {openingPhase && (
            <section className="private-letter-scene">
              <div className="private-letter-heading">
                <motion.h1
                  className="birthday-message"
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: phase === "sealed" ? 1 : 0,
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.55,
                  }}
                >
                  For you, baby.
                </motion.h1>
              </div>

              <div className="private-letter-stage">
                <div className="private-letter-stage-content">
                  {phase === "sealed" ? (
                    <button
                      type="button"
                      className="private-envelope-artwork love-envelope-button"
                      aria-label="Open your love letter"
                      onClick={openEnvelope}
                    >
                      <SealedEnvelope unlocked />
                    </button>
                  ) : (
                    <div className="private-envelope-artwork">
                      <EnvelopeOpening
                        direction="opening"
                        onComplete={beginReading}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="private-progress-space" aria-hidden="true" />

              <div className="private-letter-actions">
                {phase === "sealed" && (
                  <motion.div
                    className="love-envelope-instruction"
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    transition={{
                      delay: reduced ? 0 : 1.2,

                      duration: reduced ? 0 : 0.5,
                    }}
                  >
                    <button
                      type="button"
                      className="love-letter-text-button"
                      onClick={openEnvelope}
                    >
                      Click to open
                    </button>
                  </motion.div>
                )}
              </div>
            </section>
          )}

          {/* Complete reading experience */}

          {phase === "reading" && (
            <section
              className="love-letter-reading"
              aria-label="Read your love letter"
              tabIndex={0}
            >
              <motion.div
                className="love-letter-reading-content"
                initial={{
                  opacity: 0,

                  scale: reduced ? 1 : 0.97,

                  y: reduced ? 0 : 12,
                }}
                animate={{
                  opacity: 1,

                  scale: 1,

                  y: 0,
                }}
                transition={{
                  duration: reduced ? 0 : 0.75,

                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <LetterPaper />

                <div className="love-letter-reading-actions">
                  <button
                    type="button"
                    className="button button--primary"
                    onClick={keepLetter}
                  >
                    Keep my letter
                  </button>
                </div>
              </motion.div>
            </section>
          )}

          {/* Return the letter to its envelope */}

          {closingPhase && (
            <section className="private-letter-scene">
              <div className="private-letter-heading">
                <motion.h1
                  className="birthday-message"
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: phase === "closing" ? 0 : 1,
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.5,
                  }}
                >
                  Something to keep forever.
                </motion.h1>
              </div>

              <div className="private-letter-stage">
                <div className="private-letter-stage-content">
                  <div
                    ref={artworkRef}
                    className="private-envelope-artwork"
                    style={{
                      visibility: hidden ? "hidden" : "visible",
                    }}
                  >
                    {phase === "closing" ? (
                      <EnvelopeOpening
                        direction="closing"
                        onComplete={finishClosing}
                      />
                    ) : (
                      <SealedEnvelope unlocked />
                    )}
                  </div>
                </div>
              </div>

              <div className="private-progress-space" aria-hidden="true" />

              <div className="private-letter-actions" aria-hidden="true" />
            </section>
          )}

          {/* Return to the playful narrative */}

          {phase === "outro" && (
            <NarrativeSequence messages={conclusion} onComplete={onComplete} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* The envelope flies into her gifts */}

      {phase === "flying" && flight && (
        <CollectAnimation source={flight.source} onComplete={finishCollection}>
          <img
            className="love-letter-flight-image"
            src={flight.image}
            alt=""
            draggable={false}
          />
        </CollectAnimation>
      )}
    </>
  );
}
