import type { ReactNode } from "react";
import { motion } from "motion/react";

interface FadeTransitionProps {
  children: ReactNode;
  visible: boolean;
  fadeIn?: boolean;
  enterDurationMs?: number;
  exitDurationMs?: number;
  onAnimationComplete?: () => void;
}

export default function FadeTransition({
  children,
  visible,
  fadeIn = true,
  enterDurationMs = 650,
  exitDurationMs = 650,
  onAnimationComplete,
}: FadeTransitionProps) {
  const durationMs = visible ? enterDurationMs : exitDurationMs;

  return (
    <motion.div
      className="narrative-transition"
      initial={fadeIn ? { opacity: 0 } : false}
      animate={{
        opacity: visible ? 1 : 0,
      }}
      transition={{
        duration: durationMs / 1000,
        ease: "easeInOut",
      }}
      onAnimationComplete={onAnimationComplete}
    >
      {children}
    </motion.div>
  );
}
