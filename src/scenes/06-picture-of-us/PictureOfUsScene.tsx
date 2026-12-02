import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { useResponseStore } from "../../store/responseStore";

import CoupleIllustration from "./CoupleIllustration";

import PictureEditor from "./PictureEditor";

import "./picture-of-us.css";

interface PictureOfUsSceneProps {
  onComplete: () => void;
}

interface FinishedPicture {
  imageDataUrl: string;
  caption: string;
}

type PicturePhase =
  | "sad"
  | "instructions"
  | "ready"
  | "countdown"
  | "captured"
  | "collecting"
  | "collected"
  | "outro";

const photoInstructions = [
  {
    id: "come-closer",

    text: "Actually, come closer.",

    animation: "stream",

    initialDelayMs: 150,
    characterDelayMs: 55,
    holdMs: 1300,
    fadeOutMs: 550,
    gapAfterMs: 200,
  },
  {
    id: "little-closer",

    text: "A little closer...",

    animation: "fade",

    fadeInMs: 500,
    holdMs: 1300,
    fadeOutMs: 550,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

const pictureConclusion = [
  {
    id: "picture-better",

    text: "Our first polaroid together ♥️",

    animation: "fade",

    fadeInMs: 500,
    holdMs: 1500,
    fadeOutMs: 550,
    gapAfterMs: 200,
  },
  {
    id: "picture-missing-you",

    text: "Still wish I could be there though.",

    animation: "fade",

    fadeInMs: 600,
    holdMs: 2300,
    fadeOutMs: 600,
    gapAfterMs: 250,
  },
  {
    id: "picture-love-jar-transition",

    text: "There are a few things I want you to know.",

    animation: "stream",

    initialDelayMs: 150,
    characterDelayMs: 55,
    holdMs: 2000,
    fadeOutMs: 600,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

export default function PictureOfUsScene({
  onComplete,
}: PictureOfUsSceneProps) {
  const [phase, setPhase] = useState<PicturePhase>("sad");

  const [countdown, setCountdown] = useState(3);

  const [flash, setFlash] = useState(false);

  const [finishedPicture, setFinishedPicture] =
    useState<FinishedPicture | null>(null);

  const [source, setSource] = useState<DOMRect | null>(null);

  const collectionStarted = useRef(false);

  const reducedMotion = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const savePicture = useResponseStore((state) => state.savePicture);

  /*
   * Give the sad illustration
   * enough time to establish the joke.
   */

  useEffect(() => {
    if (phase !== "sad") {
      return;
    }

    const timer = window.setTimeout(() => setPhase("instructions"), 3600);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase]);

  const finishInstructions = useCallback(() => {
    setPhase("ready");
  }, []);

  function beginCountdown() {
    if (phase !== "ready") {
      return;
    }

    playSound("select");

    setCountdown(3);

    setPhase("countdown");
  }

  /*
   * Three, two, one.
   *
   * No real webcam access.
   * The photograph is a simulated reveal.
   */

  useEffect(() => {
    if (phase !== "countdown") {
      return;
    }

    const timer = window.setTimeout(() => {
      if (countdown > 1) {
        playSound("select");

        setCountdown((current) => current - 1);

        return;
      }

      playSound("camera");

      if (!reducedMotion) {
        setFlash(true);
      }

      setPhase("captured");
    }, 1000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, countdown, reducedMotion]);

  function handleCollect(imageDataUrl: string, caption: string, rect: DOMRect) {
    if (collectionStarted.current) {
      return;
    }

    collectionStarted.current = true;

    const picture = {
      imageDataUrl,
      caption,
    };

    savePicture(picture);

    setFinishedPicture(picture);

    setSource(rect);

    playSound("paper");

    setPhase("collecting");
  }

  function completeCollection() {
    if (!finishedPicture) {
      return;
    }

    collectGift({
      id: "picture-of-us",

      kind: "keepsake",

      title: "A picture of us",

      description: finishedPicture.caption,

      color: "#F5F5F7",

      accent: "#91636D",

      imageDataUrl: finishedPicture.imageDataUrl,
    });

    setSource(null);

    setPhase("collected");
  }

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(() => setPhase("outro"), 700);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  /*
   * Keep the photograph phase mounted
   * throughout capture and collection.
   */

  const photoPhase =
    phase === "ready" ||
    phase === "countdown" ||
    phase === "captured" ||
    phase === "collecting" ||
    phase === "collected";

  const viewKey = photoPhase ? "photo" : phase;

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={viewKey}
          className="picture-scene-transition"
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
            duration: reducedMotion ? 0 : 0.6,

            ease: "easeInOut",
          }}
        >
          {phase === "sad" && (
            <section className="picture-scene">
              <motion.h1
                className="birthday-message"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
              >
                This is me right now.
              </motion.h1>

              <motion.div
                className="picture-sad-figure"
                initial={{
                  opacity: 0,
                  y: reducedMotion ? 0 : 8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: reducedMotion ? 0 : 0.35,

                  duration: 0.55,
                }}
              >
                <motion.div
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          scale: [1, 1.015, 1],
                        }
                  }
                  transition={{
                    duration: 3,

                    repeat: Infinity,

                    ease: "easeInOut",
                  }}
                >
                  <CoupleIllustration />
                </motion.div>
              </motion.div>

              <motion.p
                className="scene-description"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: reducedMotion ? 0 : 0.8,
                }}
              >
                Missing you.
              </motion.p>
            </section>
          )}

          {phase === "instructions" && (
            <NarrativeSequence
              messages={photoInstructions}
              onComplete={finishInstructions}
            />
          )}

          {(phase === "ready" || phase === "countdown") && (
            <section className="picture-scene">
              <div className="picture-countdown-heading">
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={phase === "countdown" ? countdown : "ready"}
                    className={[
                      "birthday-message",

                      phase === "countdown" ? "picture-countdown-number" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    initial={{
                      opacity: 0,
                      scale: reducedMotion ? 1 : 0.96,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                    }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.2,
                    }}
                    aria-live="polite"
                  >
                    {phase === "ready" ? "Okay, smile for me." : countdown}
                  </motion.h1>
                </AnimatePresence>
              </div>

              <CoupleIllustration />

              <button
                type="button"
                className="button button--primary"
                onClick={beginCountdown}
                disabled={phase !== "ready"}
                style={{
                  visibility: phase === "ready" ? "visible" : "hidden",
                }}
              >
                I'm ready
              </button>
            </section>
          )}

          {phase === "captured" && (
            <section className="picture-scene picture-scene--captured">
              <motion.h1
                className="birthday-message"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: reducedMotion ? 0 : 0.2,
                }}
              >
                Much better.
              </motion.h1>

              <motion.div
                className="picture-editor-entry"
                initial={{
                  opacity: 0,

                  y: reducedMotion ? 0 : 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,

                  ease: "easeOut",
                }}
              >
                <PictureEditor onCollect={handleCollect} />
              </motion.div>
            </section>
          )}

          {(phase === "collecting" || phase === "collected") && (
            <section
              className="picture-scene picture-scene--captured"
              aria-hidden="true"
            >
              <h1 className="birthday-message">Much better.</h1>

              <div className="picture-collected-space" />
            </section>
          )}

          {phase === "outro" && (
            <NarrativeSequence
              messages={pictureConclusion}
              onComplete={onComplete}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Single simulated camera flash */}

      {flash && (
        <motion.div
          className="picture-camera-flash"
          aria-hidden="true"
          initial={{
            opacity: 1,
          }}
          animate={{
            opacity: 0,
          }}
          transition={{
            duration: 0.55,

            ease: "easeOut",
          }}
          onAnimationComplete={() => setFlash(false)}
        />
      )}

      {/* Reuse the established gift flight */}

      {phase === "collecting" && source && finishedPicture && (
        <CollectAnimation source={source} onComplete={completeCollection}>
          <img
            className="picture-flight-image"
            src={finishedPicture.imageDataUrl}
            alt=""
            draggable={false}
          />
        </CollectAnimation>
      )}
    </>
  );
}
