import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

import { loveNoteColors } from "../../content/loveReasons";

interface LoveJarProps {
  open?: boolean;
  noteCount?: number;
}

const paperPositions = Array.from({ length: 20 }, (_, index) => ({
  x: 95 + ((index * 47) % 112),
  y: 163 + ((index * 29) % 105),
  rotation: ((index * 37) % 65) - 32,
  color: loveNoteColors[index % loveNoteColors.length],
}));

export default function LoveJar({
  open = false,
  noteCount = 20,
}: LoveJarProps) {
  const id = useId();
  const reduced = Boolean(useReducedMotion());

  const glassId = `${id}-glass`;
  const clipId = `${id}-clip`;

  const outline = `
    M91 70 H209 V89
    Q238 106 238 143
    V260
    Q238 281 215 285
    H85
    Q62 281 62 260
    V143
    Q62 106 91 89
    Z
  `;

  return (
    <svg
      className="love-jar-svg"
      viewBox="0 0 300 320"
      role="img"
      aria-label="A glass jar filled with little love notes"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={glassId} x1="0%" y1="0%" x2="100%" y2="20%">
          <stop offset="0%" stopColor="#DCE3DF" stopOpacity="0.55" />
          <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="80%" stopColor="#FFFFFF" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#DCE3DF" stopOpacity="0.5" />
        </linearGradient>

        <clipPath id={clipId}>
          <path d={outline} />
        </clipPath>
      </defs>

      <ellipse
        cx="150"
        cy="297"
        rx="91"
        ry="7"
        fill="#000000"
        opacity="0.035"
      />

      <path d={outline} fill="#F5F7F6" fillOpacity="0.4" />

      <g clipPath={`url(#${clipId})`}>
        {paperPositions.slice(0, Math.max(0, noteCount)).map((paper, index) => (
          <g
            key={index}
            transform={`translate(${paper.x} ${paper.y})
                 rotate(${paper.rotation})`}
          >
            <rect
              x="-24"
              y="-12"
              width="48"
              height="24"
              rx="2.5"
              fill={paper.color}
              stroke="#000000"
              strokeOpacity="0.055"
            />

            <path
              d="M-24 0 H24 M0 -12 V12"
              stroke="#000000"
              strokeOpacity="0.075"
              strokeWidth="0.8"
            />

            <path d="M-22 -10 H22" stroke="#FFFFFF" strokeOpacity="0.5" />
          </g>
        ))}
      </g>

      <path
        d={outline}
        fill={`url(#${glassId})`}
        stroke="#C5CECA"
        strokeWidth="1.3"
      />

      <path
        d="M81 139 V253 Q81 265 92 268"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.8"
      />

      <path
        d="M222 151 V251"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Small paper label */}

      <rect
        x="110"
        y="111"
        width="80"
        height="36"
        rx="3"
        fill="#FFFFFF"
        fillOpacity="0.9"
      />

      <text
        x="150"
        y="133"
        fontSize="12"
        textAnchor="middle"
        fill="#91636D"
        fontFamily="Georgia, serif"
        fontStyle="italic"
      >
        For you. ♥
      </text>

      {/* Animated cork lid */}

      <motion.g
        initial={false}
        animate={{
          x: open ? 33 : 0,
          y: open ? -26 : 0,
          rotate: open ? 12 : 0,
        }}
        transition={{
          duration: reduced ? 0 : 0.45,
          ease: "easeInOut",
        }}
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
        }}
      >
        <rect x="84" y="49" width="132" height="28" rx="5" fill="#CBB79B" />

        <rect x="88" y="48" width="124" height="5" rx="2" fill="#D9C8AE" />

        <path
          d="M92 60 H208 M92 66 H208"
          stroke="#AD987D"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      </motion.g>
    </svg>
  );
}
