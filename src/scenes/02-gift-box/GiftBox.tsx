import { motion } from "motion/react";

interface GiftBoxProps {
  opening: boolean;
  reducedMotion?: boolean;
}

export default function GiftBox({
  opening,
  reducedMotion = false,
}: GiftBoxProps) {
  return (
    <motion.svg
      className="gift-box-svg"
      viewBox="0 0 340 250"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      initial={false}
      animate={
        opening && !reducedMotion
          ? {
              scale: [1, 0.88, 1.08, 1],
              y: [0, 8, -12, 0],
            }
          : {
              scale: 1,
              y: 0,
            }
      }
      transition={{
        duration: reducedMotion ? 0 : 0.5,
        times: [0, 0.25, 0.55, 1],
        ease: "easeInOut",
      }}
    >
      {/* Ground shadow */}

      <motion.ellipse
        cx="170"
        cy="222"
        rx="90"
        ry="10"
        fill="#1D1D1F"
        initial={false}
        animate={{
          opacity: opening ? 0.035 : 0.06,
        }}
      />

      {/* Box body */}

      <g>
        <rect x="94" y="120" width="152" height="96" rx="6" fill="#DDBFC5" />

        {/* Subtle side shading */}

        <path
          d="
            M225 124
            H240
            V209
            Q240 216 225 216
            Z
          "
          fill="#000000"
          opacity="0.035"
        />

        {/* Upper box opening */}

        {opening && (
          <rect
            x="96"
            y="120"
            width="148"
            height="12"
            rx="3"
            fill="#91636D"
            opacity="0.5"
          />
        )}

        {/* Vertical ribbon */}

        <rect x="157" y="120" width="26" height="96" fill="#91636D" />

        {/* Subtle lower edge */}

        <path
          d="M100 215 H240"
          stroke="#000000"
          strokeWidth="1"
          opacity="0.035"
        />
      </g>

      {/* Independently animated lid and ribbon */}

      <motion.g
        className="gift-box-lid"
        initial={false}
        animate={
          opening
            ? {
                x: reducedMotion ? 12 : 48,
                y: reducedMotion ? -35 : -155,
                rotate: reducedMotion ? 0 : 24,
                opacity: 0,
              }
            : {
                x: 0,
                y: 0,
                rotate: 0,
                opacity: 1,
              }
        }
        transition={{
          duration: reducedMotion ? 0 : 0.85,
          delay: reducedMotion ? 0 : 0.14,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {/* Lid */}

        <rect x="84" y="91" width="172" height="34" rx="5" fill="#ECD9DC" />

        {/* Lid ribbon */}

        <rect x="157" y="91" width="26" height="34" fill="#91636D" />

        {/* Ribbon loops */}

        <path
          d="
            M170 91
            C137 40 101 40 111 65
            C122 85 146 88 170 91
            C203 40 239 40 229 65
            C218 85 194 88 170 91
            Z
          "
          fill="#ECD9DC"
          stroke="#91636D"
          strokeWidth="9"
          strokeLinejoin="round"
        />

        {/* Ribbon tails */}

        <path
          d="
            M170 89
            Q146 93 134 114

            M170 89
            Q195 93 206 114
          "
          fill="none"
          stroke="#91636D"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Ribbon knot */}

        <rect x="161" y="81" width="18" height="18" rx="5" fill="#91636D" />
      </motion.g>
    </motion.svg>
  );
}
