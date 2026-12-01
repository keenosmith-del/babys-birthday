import { motion, useReducedMotion } from "motion/react";

export default function BraceletScene() {
  const reduced = Boolean(useReducedMotion());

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
        duration: reduced ? 0 : 0.65,

        ease: "easeInOut",
      }}
    >
      I know you love beaded bracelets ♥️
    </motion.h1>
  );
}
