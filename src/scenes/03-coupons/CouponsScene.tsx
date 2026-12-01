import { motion } from "motion/react";

export default function CouponsScene() {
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
        duration: 0.65,
        ease: "easeInOut",
      }}
    >
      Here's your first gift.
    </motion.h1>
  );
}
