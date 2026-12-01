import { useEffect, useRef, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import confetti from "canvas-confetti";

import GiftBox from "./GiftBox";

import "./gift-box.css";

import { playSound } from "../../components/audio/audioEngine";

interface GiftBoxSceneProps {
  onComplete: () => void;
}

type GiftPhase = "waiting" | "opening" | "exiting";

const CONFETTI_COLORS = [
  "#D5A2AF",
  "#B9C8BA",
  "#D8BC89",
  "#A5B8D3",
  "#C3B2D7",
  "#D6A98E",
];

export default function GiftBoxScene({ onComplete }: GiftBoxSceneProps) {
  const [phase, setPhase] = useState<GiftPhase>("waiting");

  const giftRef = useRef<HTMLDivElement>(null);

  const hasOpened = useRef(false);

  const reducedMotion = Boolean(useReducedMotion());

  const isWaiting = phase === "waiting";

  const isOpening = phase !== "waiting";

  function handleOpen() {
    if (hasOpened.current) {
      return;
    }

    hasOpened.current = true;

    playSound("gift-open");

    setPhase("opening");
  }

  useEffect(() => {
    if (phase !== "opening") {
      return;
    }

    const rect = giftRef.current?.getBoundingClientRect();

    const origin = rect
      ? {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height * 0.42) / window.innerHeight,
        }
      : {
          x: 0.5,
          y: 0.5,
        };

    /*
     * First burst originates from the gift box,
     * immediately after the compression animation.
     */

    const firstBurst = window.setTimeout(() => {
      if (reducedMotion) {
        return;
      }

      void confetti({
        particleCount: 150,
        spread: 110,
        startVelocity: 55,
        gravity: 0.85,
        ticks: 280,
        decay: 0.94,
        scalar: 1,
        origin,
        colors: CONFETTI_COLORS,
        shapes: ["square", "circle"],
        zIndex: 1000,
        disableForReducedMotion: true,
      });
    }, 160);

    /*
     * A second burst expands the celebration
     * across the viewport.
     */

    const secondBurst = window.setTimeout(() => {
      if (reducedMotion) {
        return;
      }

      void confetti({
        particleCount: 90,
        spread: 160,
        startVelocity: 42,
        gravity: 0.7,
        ticks: 320,
        decay: 0.93,
        scalar: 0.85,
        origin,
        colors: CONFETTI_COLORS,
        shapes: ["square", "circle"],
        zIndex: 1000,
        disableForReducedMotion: true,
      });
    }, 360);

    /*
     * Allow the opening animation to finish
     * before fading out the complete scene.
     */

    const exitTimeout = window.setTimeout(
      () => {
        setPhase("exiting");
      },
      reducedMotion ? 500 : 1450,
    );

    return () => {
      window.clearTimeout(firstBurst);
      window.clearTimeout(secondBurst);
      window.clearTimeout(exitTimeout);
    };
  }, [phase, reducedMotion]);

  useEffect(() => {
    if (phase === "exiting" && reducedMotion) {
      onComplete();
    }
  }, [phase, reducedMotion, onComplete]);

  return (
    <motion.section
      className="gift-scene"
      initial={false}
      animate={phase === "exiting" ? "exiting" : "visible"}
      variants={{
        visible: {
          opacity: 1,
        },
        exiting: {
          opacity: 0,
        },
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.65,
        ease: "easeInOut",
      }}
      onAnimationComplete={(definition) => {
        if (definition === "exiting" && phase === "exiting") {
          onComplete();
        }
      }}
    >
      {/* Scene heading */}

      <motion.h1
        className="gift-scene-heading"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.65,
          ease: "easeInOut",
        }}
      >
        Go on.. open it.
      </motion.h1>

      {/* Interactive gift */}

      <motion.button
        type="button"
        className="gift-box-button"
        aria-label="Open your birthday gift"
        disabled={!isWaiting}
        onClick={handleOpen}
      >
        {/* Entrance animation */}

        <motion.div
          className="gift-box-entrance"
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.82,
                  y: 16,
                }
          }
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  type: "spring",
                  stiffness: 180,
                  damping: 18,
                  delay: 0.2,
                }
          }
        >
          {/* Repeating idle shake */}

          <motion.div
            ref={giftRef}
            className="gift-box-object"
            initial={false}
            animate={{
              rotate:
                isWaiting && !reducedMotion ? [0, -5, 5, -4, 4, -2, 0] : 0,
            }}
            transition={{
              duration: isWaiting && !reducedMotion ? 0.7 : 0.1,
              repeat: isWaiting && !reducedMotion ? Infinity : 0,
              repeatDelay: 1.8,
              ease: "easeInOut",
            }}
            whileHover={
              isWaiting && !reducedMotion
                ? {
                    scale: 1.045,
                  }
                : undefined
            }
          >
            <GiftBox opening={isOpening} reducedMotion={reducedMotion} />
          </motion.div>
        </motion.div>

        {/* Secondary instruction */}

        <motion.span
          className="gift-scene-instruction"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: isWaiting ? 1 : 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.4,
            delay: isWaiting && !reducedMotion ? 0.55 : 0,
          }}
        >
          Click to open
        </motion.span>
      </motion.button>
    </motion.section>
  );
}
