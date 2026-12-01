import { motion, useReducedMotion } from "motion/react";

interface SealedEnvelopeProps {
  unlocked?: boolean;
  reveal?: boolean;
}

export default function SealedEnvelope({
  unlocked = false,
  reveal = false,
}: SealedEnvelopeProps) {
  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      className="private-envelope-svg"
      viewBox="0 0 340 240"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={
        unlocked
          ? "An ivory envelope with a rose-coloured heart seal"
          : "An ivory envelope with a silver lock seal"
      }
    >
      {/* Soft shadow */}

      <ellipse
        cx="170"
        cy="219"
        rx="130"
        ry="6"
        fill="#000000"
        opacity="0.12"
      />

      {/* Ivory envelope */}

      <rect
        x="25"
        y="27"
        width="290"
        height="182"
        rx="5"
        fill="#F1EDE6"
        stroke="#D7D0C4"
        strokeWidth="0.8"
      />

      {/* Folded paper seams */}

      <path
        d="
          M25 209 L134 113
          M315 209 L206 113
        "
        stroke="#D7D0C4"
        strokeWidth="1"
        fill="none"
      />

      <path
        d="M25 27 L170 143 L315 27"
        fill="#E5DFD5"
        stroke="#D7D0C4"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Subtle paper highlight */}

      <path
        d="M35 30 L170 137 L305 30"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="1"
        fill="none"
      />

      {/* Transition from silver to rose seal */}

      <motion.circle
        cx="170"
        cy="143"
        r="22"
        initial={
          reveal && !reduced
            ? {
                fill: "#B9B9BD",
                stroke: "#A3A3A8",
              }
            : false
        }
        animate={{
          fill: unlocked ? "#B98E98" : "#B9B9BD",

          stroke: unlocked ? "#AB7B86" : "#A3A3A8",
        }}
        transition={{
          duration: reduced ? 0 : 0.8,
        }}
      />

      <motion.circle
        cx="170"
        cy="143"
        r="17"
        fill="none"
        strokeWidth="0.8"
        initial={
          reveal && !reduced
            ? {
                stroke: "#D5D5D8",
              }
            : false
        }
        animate={{
          stroke: unlocked ? "#D9B5BE" : "#D5D5D8",
        }}
        transition={{
          duration: reduced ? 0 : 0.8,
        }}
      />

      {/* Silver lock symbol */}

      <motion.g
        initial={reveal && !reduced ? { opacity: 1 } : false}
        animate={{
          opacity: unlocked ? 0 : 1,
        }}
        transition={{
          duration: reduced ? 0 : 0.35,
        }}
      >
        <g
          transform="translate(158 130)"
          stroke="#F5F5F7"
          fill="none"
          strokeWidth="1.7"
          strokeLinecap="round"
        >
          <rect x="4" y="12" width="16" height="12" rx="3" />

          <path
            d="
              M7 12 V7
              A5 5 0 0 1 17 7
              V12
            "
          />

          <circle cx="12" cy="17" r="1" />
        </g>
      </motion.g>

      {/* Embossed heart */}

      <motion.path
        d="
          M170 141
          C158 130 153 144 170 155
          C187 144 182 130 170 141
          Z
        "
        fill="#EBD7DC"
        initial={reveal && !reduced ? { opacity: 0 } : false}
        animate={{
          opacity: unlocked ? 1 : 0,
        }}
        transition={{
          delay: unlocked && !reduced ? 0.3 : 0,

          duration: reduced ? 0 : 0.5,
        }}
      />
    </svg>
  );
}
