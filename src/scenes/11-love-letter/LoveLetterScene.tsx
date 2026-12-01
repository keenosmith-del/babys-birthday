import { motion, useReducedMotion } from "motion/react";

import SealedEnvelope from "../10-treasure-hunt/SealedEnvelope";

import "../10-treasure-hunt/treasure-hunt.css";

export default function LoveLetterScene() {
  const reduced = Boolean(useReducedMotion());

  return (
    <div className="private-letter-transition">
      <section className="private-letter-scene">
        <div className="private-letter-heading">
          <motion.h1
            className="birthday-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: reduced ? 0 : 0.6,

              duration: reduced ? 0 : 0.65,
            }}
          >
            For you, baby.
          </motion.h1>
        </div>

        <div className="private-letter-stage">
          <div className="private-letter-stage-content">
            <div className="private-envelope-artwork">
              <SealedEnvelope unlocked />
            </div>
          </div>
        </div>

        <div className="private-progress-space" aria-hidden="true" />

        <div className="private-letter-actions" aria-hidden="true" />
      </section>
    </div>
  );
}
