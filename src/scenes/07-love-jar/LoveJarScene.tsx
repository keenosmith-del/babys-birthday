import { motion, useReducedMotion } from "motion/react";

export default function LoveJarScene() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.h1
      className="birthday-message"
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
      Reasons why I love you.
    </motion.h1>
  );
}
