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
  finaleSurprise,
  finaleConclusion,
  finaleClosingMessage,
} from "../../content/finale";

import FlightAnimation from "./FlightAnimation";

import BirthdayGiftIllustration from "./BirthdayGiftIllustration";

import FinalCollection from "./FinalCollection";

import "./finale.css";

type Phase =
  | "light"
  | "flight"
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
  const [phase, setPhase] = useState<Phase>("light");

  const [flight, setFlight] = useState<GiftFlight | null>(null);

  const artworkRef = useRef<HTMLDivElement>(null);

  const collectionStarted = useRef(false);

  const collectionCompleted = useRef(false);

  const celebrationPlayed = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const setWishDark = useExperienceStore((state) => state.setWishDark);

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  /*
   * Restore daylight immediately.
   *
   * No additional introductory
   * narrative after the wish.
   */

  useEffect(() => {
    if (phase !== "light") {
      return;
    }

    setWishDark(false);

    const timer = window.setTimeout(
      () => setPhase("flight"),

      reduced ? 0 : 500,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, reduced, setWishDark]);

  /*
   * The flight ends directly
   * with the surprise message.
   */

  const revealSurprise = useCallback(() => {
    setPhase("surprise");
  }, []);

  const revealGift = useCallback(() => {
    setPhase("gift");
  }, []);

  /*
   * Collect the final gift.
   */

  function keepHim() {
    if (phase !== "gift" || !artworkRef.current || collectionStarted.current) {
      return;
    }

    const artwork = artworkRef.current;

    const image = serializeArtwork(artwork);

    const source = artwork.getBoundingClientRect();

    collectionStarted.current = true;

    setFlight({
      image,

      source,
    });

    playSound("select");

    setPhase("flying");
  }

  function finishCollection() {
    if (!flight || collectionCompleted.current) {
      return;
    }

    collectionCompleted.current = true;

    collectGift({
      ...finalGift,

      imageDataUrl: flight.image,
    });

    setFlight(null);

    setPhase("collected");
  }

  /*
   * Continue shortly after she
   * has collected the final gift.
   *
   * Do not interrupt an open
   * gift collection panel.
   */

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(
      () => setPhase("outro"),

      400,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  const finishExperience = useCallback(() => {
    setPhase("finished");
  }, []);

  /*
   * Keep the existing restrained
   * birthday celebration.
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
    phase === "gift" || phase === "flying" || phase === "collected";

  const characterHidden = phase === "flying" || phase === "collected";

  const sceneKey = characterPhase ? "birthday-character" : phase;

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={sceneKey}
          className="finale-transition"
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
            duration: reduced ? 0 : 0.35,

            ease: "easeInOut",
          }}
        >
          {/* Brief restoration of daylight */}

          {phase === "light" && (
            <div className="finale-empty-screen" aria-hidden="true" />
          )}

          {/* Flight from South Africa */}

          {phase === "flight" && (
            <FlightAnimation onComplete={revealSurprise} />
          )}

          {/* Surprise message on its own */}

          {phase === "surprise" && (
            <NarrativeSequence
              messages={finaleSurprise}
              onComplete={revealGift}
            />
          )}

          {/* Static, wrapped birthday gift */}

          {characterPhase && (
            <section className="finale-character-scene">
              <div className="finale-character-heading">
                <motion.h1
                  className="birthday-message"
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.45,
                  }}
                >
                  It's me ♥️
                </motion.h1>
              </div>

              <div className="finale-character-stage">
                <motion.div
                  ref={artworkRef}
                  className="finale-character-artwork"
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.5,

                    delay: reduced ? 0 : 0.15,
                  }}
                  style={{
                    visibility: characterHidden ? "hidden" : "visible",
                  }}
                >
                  <BirthdayGiftIllustration walking={false} />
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
                      delay: reduced ? 0 : 0.35,

                      duration: reduced ? 0 : 0.35,
                    }}
                    onClick={keepHim}
                  >
                    Keep him
                  </motion.button>
                )}
              </div>
            </section>
          )}

          {/* One final birthday message */}

          {phase === "outro" && (
            <NarrativeSequence
              messages={finaleConclusion}
              onComplete={finishExperience}
            />
          )}

          {/* Permanent final screen */}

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
                  duration: reduced ? 0 : 0.65,
                }}
              >
                {finaleClosingMessage}
              </motion.h1>

              <motion.div
                className="finale-ending-actions"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: reduced ? 0 : 0.4,

                  duration: reduced ? 0 : 0.45,
                }}
              >
                <FinalCollection />
              </motion.div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Collect the wrapped character */}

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
