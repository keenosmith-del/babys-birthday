import { useRef } from "react";
import type { ReactNode } from "react";

import { motion, useReducedMotion } from "motion/react";

interface CollectAnimationProps {
  children: ReactNode;
  source: DOMRectReadOnly;
  onComplete: () => void;
}

export default function CollectAnimation({
  children,
  source,
  onComplete,
}: CollectAnimationProps) {
  const reducedMotion = Boolean(useReducedMotion());

  const completed = useRef(false);

  const target = document
    .getElementById("gift-collection-trigger")
    ?.getBoundingClientRect();

  const sourceCenterX = source.left + source.width / 2;

  const sourceCenterY = source.top + source.height / 2;

  const targetCenterX = target
    ? target.left + target.width / 2
    : window.innerWidth - 60;

  const targetCenterY = target
    ? target.top + target.height / 2
    : window.innerHeight - 60;

  const deltaX = targetCenterX - sourceCenterX;

  const deltaY = targetCenterY - sourceCenterY;

  function finishAnimation() {
    if (completed.current) {
      return;
    }

    completed.current = true;

    onComplete();
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",

        left: source.left,
        top: source.top,

        width: source.width,
        height: source.height,

        pointerEvents: "none",

        zIndex: 200,

        transformOrigin: "center",
      }}
      initial={{
        x: 0,
        y: 0,
        scale: 1,
        rotate: 0,
        opacity: 1,
      }}
      animate={
        reducedMotion
          ? {
              opacity: 0,
            }
          : {
              x: [0, deltaX * 0.08, deltaX],

              y: [0, -24, deltaY],

              scale: [1, 1.045, 0.12],

              rotate: [0, -5, 18],

              opacity: [1, 1, 0],
            }
      }
      transition={
        reducedMotion
          ? {
              duration: 0.15,
            }
          : {
              duration: 0.8,

              delay: 0.12,

              times: [0, 0.22, 1],

              ease: "easeInOut",
            }
      }
      onAnimationComplete={finishAnimation}
    >
      {children}
    </motion.div>
  );
}
