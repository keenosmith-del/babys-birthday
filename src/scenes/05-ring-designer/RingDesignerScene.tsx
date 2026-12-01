import { useCallback, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

const ringIntroduction = [
  {
    id: "ring-help",

    text: "Now I need your help.",

    animation: "stream",

    initialDelayMs: 200,

    characterDelayMs: 65,

    holdMs: 1800,

    fadeOutMs: 600,

    gapAfterMs: 250,
  },
  {
    id: "ring-instruction",

    text: "Go find one of your rings.",

    animation: "stream",

    initialDelayMs: 150,

    characterDelayMs: 65,

    holdMs: 2200,

    fadeOutMs: 600,

    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

type RingIntroductionPhase = "introduction" | "waiting" | "ready";

export default function RingDesignerScene() {
  const [phase, setPhase] = useState<RingIntroductionPhase>("introduction");

  const reducedMotion = Boolean(useReducedMotion());

  const finishIntroduction = useCallback(() => {
    setPhase("waiting");
  }, []);

  if (phase === "introduction") {
    return (
      <NarrativeSequence
        messages={ringIntroduction}
        onComplete={finishIntroduction}
      />
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={phase}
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
        style={{
          display: "flex",

          flexDirection: "column",

          alignItems: "center",

          justifyContent: "center",

          gap: "var(--space-8)",

          width: "100%",
        }}
      >
        <h1 className="birthday-message">
          {phase === "waiting" ? "I'll wait." : "Let's find your size."}
        </h1>

        {phase === "waiting" && (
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
              delay: reducedMotion ? 0 : 0.7,
            }}
            onClick={() => setPhase("ready")}
          >
            I've got it
          </motion.button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
