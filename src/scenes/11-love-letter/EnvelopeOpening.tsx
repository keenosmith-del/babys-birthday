import { useEffect } from "react";

import { motion, useReducedMotion } from "motion/react";

interface EnvelopeOpeningProps {
  direction: "opening" | "closing";

  onComplete: () => void;
}

const CLOSED_FLAP = "M25 27 L170 143 L315 27 Z";

const OPEN_FLAP = "M25 27 L170 -89 L315 27 Z";

const ANIMATION_DURATION = 1.8;

const previewLines = [
  { y: -7, width: 195 },
  { y: 4, width: 195 },
  { y: 15, width: 174 },
  { y: 26, width: 188 },
  { y: 37, width: 120 },

  { y: 56, width: 195 },
  { y: 67, width: 181 },
  { y: 78, width: 195 },
  { y: 89, width: 143 },
];

export default function EnvelopeOpening({
  direction,
  onComplete,
}: EnvelopeOpeningProps) {
  const reduced = Boolean(useReducedMotion());

  const opening = direction === "opening";

  const duration = reduced ? 0 : ANIMATION_DURATION;

  useEffect(() => {
    const timer = window.setTimeout(
      onComplete,

      reduced ? 0 : ANIMATION_DURATION * 1000 + 100,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [onComplete, reduced]);

  return (
    <svg
      className="love-envelope-animation"
      viewBox="0 0 340 240"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={
        opening
          ? "The envelope opens and the letter slides out"
          : "The letter returns to its envelope"
      }
    >
      {/* Envelope shadow */}

      <ellipse
        cx="170"
        cy="219"
        rx="130"
        ry="6"
        fill="#000000"
        opacity="0.06"
      />

      {/* Interior lining */}

      <rect
        x="25"
        y="27"
        width="290"
        height="182"
        rx="5"
        fill="#DDD3C4"
        stroke="#D7D0C4"
        strokeWidth="0.8"
      />

      {/* Open envelope flap */}

      <motion.path
        initial={{
          d: opening ? CLOSED_FLAP : OPEN_FLAP,
        }}
        animate={{
          d: opening
            ? [CLOSED_FLAP, CLOSED_FLAP, OPEN_FLAP, OPEN_FLAP]
            : [OPEN_FLAP, OPEN_FLAP, CLOSED_FLAP, CLOSED_FLAP],
        }}
        transition={{
          duration,

          times: opening ? [0, 0.2, 0.48, 1] : [0, 0.48, 0.8, 1],

          ease: "easeInOut",
        }}
        fill="#E5DFD5"
        stroke="#D7D0C4"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Letter sliding from the envelope */}

      <motion.g
        initial={{
          y: opening ? 110 : 0,

          opacity: opening ? 0 : 1,
        }}
        animate={{
          y: opening ? [110, 110, 0, 0] : [0, 110, 110, 110],

          opacity: opening ? [0, 0, 1, 1] : [1, 1, 0, 0],
        }}
        transition={{
          duration,

          times: opening ? [0, 0.43, 0.85, 1] : [0, 0.43, 0.52, 1],

          ease: "easeInOut",
        }}
      >
        <g transform="rotate(-2 170 28)">
          <rect
            x="48"
            y="-65"
            width="244"
            height="181"
            rx="2"
            fill="#FFFEFC"
            stroke="#E8E3DB"
          />

          <text
            x="269"
            y="-43"
            textAnchor="end"
            fontFamily="Helvetica, Arial, sans-serif"
            fontSize="7"
            fill="#A49C90"
          >
            2 December 2026
          </text>

          <text
            x="70"
            y="-25"
            fontFamily="Helvetica, Arial, sans-serif"
            fontSize="13"
            fontWeight="500"
            fill="#55514B"
          >
            Dear baby
          </text>

          {previewLines.map((line, index) => (
            <line
              key={index}
              x1="70"
              y1={line.y}
              x2={70 + line.width}
              y2={line.y}
              stroke="#B9B3AA"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity="0.5"
            />
          ))}
        </g>
      </motion.g>

      {/* Envelope front pocket */}

      <path
        d="
          M25 27
          L170 143
          L315 27
          V204
          Q315 209 310 209
          H30
          Q25 209 25 204
          Z
        "
        fill="#F1EDE6"
        stroke="#D7D0C4"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />

      <path
        d="
          M25 209 L134 113
          M315 209 L206 113
        "
        stroke="#D7D0C4"
        strokeWidth="1"
        fill="none"
      />

      {/* Closed flap, placed above the pocket */}

      <motion.path
        d={CLOSED_FLAP}
        initial={{
          opacity: opening ? 1 : 0,
        }}
        animate={{
          opacity: opening ? [1, 1, 0, 0] : [0, 0, 1, 1],
        }}
        transition={{
          duration,

          times: opening ? [0, 0.2, 0.3, 1] : [0, 0.7, 0.85, 1],
        }}
        fill="#E5DFD5"
        stroke="#D7D0C4"
        strokeWidth="1"
      />

      {/* Releasing or restoring the wax seal */}

      <motion.g
        style={{
          transformOrigin: "170px 143px",
        }}
        initial={{
          opacity: opening ? 1 : 0,

          scale: opening ? 1 : 0.8,
        }}
        animate={{
          opacity: opening ? [1, 0, 0] : [0, 0, 1],

          scale: opening ? [1, 1.08, 0.9] : [0.8, 0.8, 1],
        }}
        transition={{
          duration,

          times: opening ? [0, 0.18, 1] : [0, 0.82, 1],

          ease: "easeInOut",
        }}
      >
        <circle cx="170" cy="143" r="22" fill="#B98E98" stroke="#AB7B86" />

        <circle
          cx="170"
          cy="143"
          r="17"
          fill="none"
          stroke="#D9B5BE"
          strokeWidth="0.8"
        />

        <path
          d="
            M170 141
            C158 130 153 144 170 155
            C187 144 182 130 170 141
            Z
          "
          fill="#EBD7DC"
        />
      </motion.g>
    </svg>
  );
}
