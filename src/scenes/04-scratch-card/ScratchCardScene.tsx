import { useCallback, useEffect, useRef, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import StreamedText from "../../components/animation/StreamedText";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { useExperienceStore } from "../../store/experienceStore";

import { scratchCardGift, scratchCardSecrets } from "../../content/scratchCard";

import ScratchCard, { ScratchCardPaper } from "./ScratchCard";

import "./scratch-card.css";

interface ScratchCardSceneProps {
  onComplete: () => void;
}

type ScratchPhase =
  | "introduction"
  | "card"
  | "collecting"
  | "collected"
  | "exiting";

const scratchIntroduction = [
  {
    id: "coupon-completion",

    text: "You can use those later 🤭",

    animation: "fade",

    variant: "narrative",

    fadeInMs: 500,

    holdMs: 2000,

    fadeOutMs: 600,

    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

const HEADING = "Here's your next gift.";

export default function ScratchCardScene({
  onComplete,
}: ScratchCardSceneProps) {
  const [phase, setPhase] = useState<ScratchPhase>("introduction");

  const [headingComplete, setHeadingComplete] = useState(false);

  const [cardVisible, setCardVisible] = useState(false);

  const [revealed, setRevealed] = useState(false);

  const [progress, setProgress] = useState(0);

  const [source, setSource] = useState<DOMRect | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);

  const collectionStarted = useRef(false);

  const reducedMotion = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const finishIntroduction = useCallback(() => {
    setPhase("card");
  }, []);

  const finishHeading = useCallback(() => {
    setHeadingComplete(true);
  }, []);

  const revealCard = useCallback(() => {
    setRevealed(true);
  }, []);

  /*
   * Display the scratch card after
   * the heading finishes streaming.
   */

  useEffect(() => {
    if (!headingComplete) {
      return;
    }

    const timeoutId = window.setTimeout(
      () => {
        setCardVisible(true);
      },
      reducedMotion ? 0 : 450,
    );

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [headingComplete, reducedMotion]);

  /*
   * Leave only after collection completes.
   * Wait if the gift collection is open.
   */

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setPhase("exiting");
    }, 650);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [phase, collectionOpen]);

  function handleCollect() {
    if (!revealed || !cardRef.current || collectionStarted.current) {
      return;
    }

    collectionStarted.current = true;

    const rect = cardRef.current.getBoundingClientRect();

    setSource(rect);

    setPhase("collecting");
  }

  function completeCollection() {
    collectGift(scratchCardGift);

    setSource(null);

    setPhase("collected");
  }

  if (phase === "introduction") {
    return (
      <NarrativeSequence
        messages={scratchIntroduction}
        onComplete={finishIntroduction}
      />
    );
  }

  const cardCollected =
    phase === "collecting" || phase === "collected" || phase === "exiting";

  return (
    <>
      <motion.section
        className="scratch-scene"
        initial={false}
        animate={phase === "exiting" ? "exit" : "visible"}
        variants={{
          visible: {
            opacity: 1,
          },

          exit: {
            opacity: 0,
          },
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.65,

          ease: "easeInOut",
        }}
        onAnimationComplete={(definition) => {
          if (definition === "exit") {
            onComplete();
          }
        }}
      >
        <motion.h1
          layout="position"
          className="scratch-scene-heading"
          aria-label={HEADING}
          transition={{
            layout: {
              duration: reducedMotion ? 0 : 0.45,

              ease: "easeInOut",
            },
          }}
        >
          <StreamedText
            text={HEADING}
            initialDelayMs={150}
            characterDelayMs={65}
            instant={reducedMotion}
            onComplete={finishHeading}
          />
        </motion.h1>

        {cardVisible && (
          <motion.div
            className="scratch-scene-content"
            initial={
              reducedMotion
                ? false
                : {
                    opacity: 0,
                    scale: 0.94,
                    y: 18,
                  }
            }
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={
              reducedMotion
                ? {
                    duration: 0,
                  }
                : {
                    type: "spring",

                    stiffness: 190,

                    damping: 21,
                  }
            }
          >
            <div
              ref={cardRef}
              className="scratch-card-wrapper"
              style={{
                visibility: cardCollected ? "hidden" : "visible",
              }}
            >
              <ScratchCard
                revealed={revealed}
                onReveal={revealCard}
                onProgress={setProgress}
              />
            </div>

            <div className="scratch-controls">
              {!cardCollected && (
                <>
                  <motion.p
                    key={
                      revealed ? "revealed-instruction" : "scratch-instruction"
                    }
                    className="scratch-scene-instruction"
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.4,
                    }}
                  >
                    {revealed
                      ? scratchCardSecrets.reminder
                      : "Click and drag to scratch."}
                  </motion.p>

                  {!revealed ? (
                    <div
                      className="scratch-progress"
                      role="progressbar"
                      aria-label="Scratch card reveal"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(progress * 100)}
                    >
                      <div
                        className="scratch-progress-fill"
                        style={{
                          width: `${progress * 100}%`,
                        }}
                      />
                    </div>
                  ) : (
                    <motion.button
                      type="button"
                      className="
                        button
                        button--primary
                        scratch-keep-button
                      "
                      initial={{
                        opacity: 0,
                        y: 8,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.35,

                        delay: reducedMotion ? 0 : 0.6,
                      }}
                      onClick={handleCollect}
                    >
                      Keep this
                    </motion.button>
                  )}
                </>
              )}
            </div>
          </motion.div>
        )}
      </motion.section>

      {source && phase === "collecting" && (
        <CollectAnimation source={source} onComplete={completeCollection}>
          <ScratchCardPaper />
        </CollectAnimation>
      )}
    </>
  );
}
