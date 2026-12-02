import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import confetti from "canvas-confetti";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { serializeArtwork } from "../../components/animation/serializeArtwork";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import {
  finalGift,
  finaleIntroduction,
  finaleConclusion,
  finaleClosingMessage,
} from "../../content/finale";

import FlightAnimation from "./FlightAnimation";

import BirthdayGiftIllustration from "./BirthdayGiftIllustration";

import FinalCollection from "./FinalCollection";

import "./finale.css";

type Phase =
  | "introduction"
  | "light"
  | "flight"
  | "arrival"
  | "surprise"
  | "gift"
  | "flying"
  | "collected"
  | "outro"
  | "finished";

interface GiftFlight {
  source: DOMRect;

  image: string;
}

export default function FinaleScene() {
  const [phase, setPhase] = useState<Phase>("introduction");

  const [flight, setFlight] = useState<GiftFlight | null>(null);

  const artworkRef = useRef<HTMLDivElement>(null);

  const collectionStarted = useRef(false);

  const celebrationPlayed = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const setWishDark = useExperienceStore((state) => state.setWishDark);

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  /*
   * The finale begins in darkness.
   *
   * The earlier wish message has
   * already completed.
   */

  const restoreLight = useCallback(() => {
    setWishDark(false);

    setPhase("light");
  }, [setWishDark]);

  /*
   * Allow the full application
   * background to return to white.
   */

  useEffect(() => {
    if (phase !== "light") {
      return;
    }

    const timer = window.setTimeout(
      () => setPhase("flight"),

      reduced ? 300 : 1600,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, reduced]);

  const beginArrival = useCallback(() => {
    setPhase("arrival");
  }, []);

  /*
   * The stick figure walks into
   * the centre of the screen.
   */

  useEffect(() => {
    if (phase !== "arrival") {
      return;
    }

    const timer = window.setTimeout(
      () => setPhase("surprise"),

      reduced ? 650 : 2900,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, reduced]);

  /*
   * Reveal the final gift message
   * after the initial surprise.
   */

  useEffect(() => {
    if (phase !== "surprise") {
      return;
    }

    const timer = window.setTimeout(() => setPhase("gift"), 1900);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase]);

  function keepHim() {
    if (phase !== "gift" || !artworkRef.current || collectionStarted.current) {
      return;
    }

    collectionStarted.current = true;

    const image = serializeArtwork(artworkRef.current);

    const source = artworkRef.current.getBoundingClientRect();

    setFlight({
      image,
      source,
    });

    playSound("select");

    setPhase("flying");
  }

  function finishCollection() {
    if (!flight) {
      return;
    }

    collectGift({
      ...finalGift,

      imageDataUrl: flight.image,
    });

    setFlight(null);

    setPhase("collected");
  }

  /*
   * If she immediately opens her
   * gift collection, let her finish
   * looking before continuing.
   */

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(() => setPhase("outro"), 1100);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  const finishExperience = useCallback(() => {
    setPhase("finished");
  }, []);

  /*
   * One restrained celebration
   * at the end of the experience.
   */

  useEffect(() => {
    if (phase !== "finished" || celebrationPlayed.current) {
      return;
    }

    celebrationPlayed.current = true;

    playSound("celebrate");

    if (!reduced) {
      void confetti({
        particleCount: 65,

        spread: 78,

        startVelocity: 22,

        gravity: 0.8,

        scalar: 0.85,

        ticks: 180,

        origin: {
          x: 0.5,
          y: 0.65,
        },

        colors: [
          "#D5A2AF",
          "#B9C8BA",
          "#D8BC89",
          "#A5B8D3",
          "#C3B2D7",
          "#D6A98E",
        ],

        disableForReducedMotion: true,
      });
    }
  }, [phase, reduced]);

  const characterPhase =
    phase === "arrival" ||
    phase === "surprise" ||
    phase === "gift" ||
    phase === "flying" ||
    phase === "collected";

  const characterHidden = phase === "flying" || phase === "collected";

  const characterHeading =
    phase === "surprise"
      ? "Surprise, baby."
      : phase === "gift" || phase === "flying" || phase === "collected"
        ? "It's me. ♥️"
        : "";

  const sceneKey = characterPhase ? "birthday-character" : phase;

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={sceneKey}
          className="finale-transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduced ? 0 : 0.6,

            ease: "easeInOut",
          }}
        >
          {/* The last messages in darkness */}

          {phase === "introduction" && (
            <NarrativeSequence
              messages={finaleIntroduction}
              onComplete={restoreLight}
            />
          )}

          {/* Quiet transition back to white */}

          {phase === "light" && (
            <div className="finale-empty-screen" aria-hidden="true" />
          )}

          {/* Flight from South Africa */}

          {phase === "flight" && <FlightAnimation onComplete={beginArrival} />}

          {/* The little birthday gift arrives */}

          {characterPhase && (
            <section className="finale-character-scene">
              <div className="finale-character-heading">
                <AnimatePresence mode="wait">
                  {characterHeading && (
                    <motion.h1
                      key={characterHeading}
                      className="birthday-message"
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: 1,
                      }}
                      exit={{
                        opacity: 0,
                      }}
                      transition={{
                        duration: reduced ? 0 : 0.4,
                      }}
                    >
                      {characterHeading}
                    </motion.h1>
                  )}
                </AnimatePresence>
              </div>

              <div className="finale-character-stage">
                <motion.div
                  ref={artworkRef}
                  className="finale-character-artwork"
                  initial={{
                    x: reduced ? 0 : -300,

                    opacity: 0,
                  }}
                  animate={{
                    x: 0,

                    opacity: 1,
                  }}
                  transition={{
                    x: {
                      duration: reduced ? 0 : 2.15,

                      ease: "easeOut",
                    },

                    opacity: {
                      duration: reduced ? 0 : 0.45,
                    },
                  }}
                  style={{
                    visibility: characterHidden ? "hidden" : "visible",
                  }}
                >
                  <BirthdayGiftIllustration
                    walking={phase === "arrival" && !reduced}
                  />
                </motion.div>
              </div>

              <div className="finale-character-actions">
                {phase === "gift" && (
                  <motion.button
                    type="button"
                    className="button button--primary"
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    transition={{
                      delay: reduced ? 0 : 0.6,

                      duration: reduced ? 0 : 0.45,
                    }}
                    onClick={keepHim}
                  >
                    Keep him
                  </motion.button>
                )}
              </div>
            </section>
          )}

          {/* The final personal messages */}

          {phase === "outro" && (
            <NarrativeSequence
              messages={finaleConclusion}
              onComplete={finishExperience}
            />
          )}

          {/* Permanent birthday ending */}

          {phase === "finished" && (
            <section className="finale-ending">
              <motion.h1
                className="birthday-message"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  duration: reduced ? 0 : 1,
                }}
              >
                {finaleClosingMessage}
              </motion.h1>

              <motion.div
                className="finale-ending-actions"
                initial={{
                  opacity: 0,

                  y: reduced ? 0 : 8,
                }}
                animate={{
                  opacity: 1,

                  y: 0,
                }}
                transition={{
                  delay: reduced ? 0 : 1.5,

                  duration: reduced ? 0 : 0.65,
                }}
              >
                <FinalCollection />
              </motion.div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Collect the final gift */}

      {phase === "flying" && flight && (
        <CollectAnimation source={flight.source} onComplete={finishCollection}>
          <img
            className="finale-flight-image"
            src={flight.image}
            alt=""
            draggable={false}
          />
        </CollectAnimation>
      )}
    </>
  );
}
