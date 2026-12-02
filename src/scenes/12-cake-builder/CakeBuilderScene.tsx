import { useCallback, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import { createCakeDraft, isCakeComplete } from "../../content/cake";

import type { CakeConfiguration } from "../../content/cake";

import { useExperienceStore } from "../../store/experienceStore";

import CakeBuilder from "./CakeBuilder";

import "./cake.css";

interface CakeBuilderSceneProps {
  onComplete: () => void;
}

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
      : {
          ...createCakeDraft(),

          layers: 1,
        },
  );

  const [finishing, setFinishing] = useState(false);

  const reduced = Boolean(useReducedMotion());

  const finishBuilding = useCallback(() => {
    if (finishing || !isCakeComplete(cake)) {
      return;
    }

    setActiveCake({
      ...cake,

      decorations: [...cake.decorations],
    });

    setFinishing(true);
  }, [cake, finishing, setActiveCake]);

  return (
    <motion.div
      className="cake-scene-transition"
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: finishing ? 0 : 1,
      }}
      transition={{
        duration: reduced ? 0 : 0.4,

        ease: "easeInOut",
      }}
      onAnimationComplete={() => {
        if (finishing) {
          onComplete();
        }
      }}
    >
      <CakeBuilder cake={cake} onChange={setCake} onComplete={finishBuilding} />
    </motion.div>
  );
}
