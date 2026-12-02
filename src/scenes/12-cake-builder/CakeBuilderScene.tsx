import { useCallback, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import { createCakeDraft, isCakeComplete } from "../../content/cake";

import type { CakeConfiguration } from "../../content/cake";

import { useExperienceStore } from "../../store/experienceStore";

import CakeBuilder from "./CakeBuilder";

import "./cake.css";

interface CakeBuilderSceneProps {
  onComplete: () => void;
}

const completionMessages = [
  {
    id: "cake-beautiful",

    text: "Beautiful, baby.",

    animation: "fade",

    fadeInMs: 600,
    holdMs: 1800,
    fadeOutMs: 600,
    gapAfterMs: 250,
  },
  {
    id: "cake-candles-next",

    text: "Now for the candles.",

    animation: "fade",

    fadeInMs: 600,
    holdMs: 1800,
    fadeOutMs: 600,
    gapAfterMs: 300,
  },
] as const satisfies readonly NarrativeMessage[];

export default function CakeBuilderScene({
  onComplete,
}: CakeBuilderSceneProps) {
  const existingCake = useExperienceStore((state) => state.activeCake);

  const setActiveCake = useExperienceStore((state) => state.setActiveCake);

  const [cake, setCake] = useState<CakeConfiguration>(() =>
    existingCake
      ? {
          ...existingCake,

          decorations: [...existingCake.decorations],
        }
      : createCakeDraft(),
  );

  const [finished, setFinished] = useState(false);

  const reduced = Boolean(useReducedMotion());

  const finishBuilding = useCallback(() => {
    if (!isCakeComplete(cake)) {
      return;
    }

    setActiveCake({
      ...cake,

      decorations: [...cake.decorations],
    });

    setFinished(true);
  }, [cake, setActiveCake]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={finished ? "cake-completion" : "cake-builder"}
        className="cake-scene-transition"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: reduced ? 0 : 0.6,

          ease: "easeInOut",
        }}
      >
        {finished ? (
          <NarrativeSequence
            messages={completionMessages}
            onComplete={onComplete}
          />
        ) : (
          <CakeBuilder
            cake={cake}
            onChange={setCake}
            onComplete={finishBuilding}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
