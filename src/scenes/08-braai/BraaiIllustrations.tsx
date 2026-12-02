import { useId } from "react";

import { motion, useReducedMotion } from "motion/react";


/* ---------------------------------
 * Hunter's Gold bottle
 * --------------------------------- */

interface CiderBottleProps {
  opened?: boolean;
  animated?: boolean;
}

export function CiderBottle({
  opened = false,
  animated = false,
}: CiderBottleProps) {
  const id = useId();
  const glassId = `${id}-cider`;

  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      className="braai-cider-svg"
      viewBox="0 0 160 280"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={
        opened
          ? "An opened Hunter's Gold cider bottle"
          : "A sealed Hunter's Gold cider bottle"
      }
    >
      <defs>
        <linearGradient id={glassId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#AD9158" />
          <stop offset="35%" stopColor="#D7BD82" />
          <stop offset="70%" stopColor="#E1CC97" />
          <stop offset="100%" stopColor="#B39A60" />
        </linearGradient>
      </defs>

      {/* Glass bottle */}

      <ellipse cx="80" cy="266" rx="34" ry="5" fill="#000000" opacity=".05" />

      <path
        d="
          M66 30 H94 V82
          Q94 95 111 111
          V251
          Q111 259 100 259
          H60
          Q49 259 49 251
          V111
          Q66 95 66 82
          Z
        "
        fill={`url(#${glassId})`}
        stroke="#A58D5C"
      />

      <path
        d="M57 116 V242"
        stroke="#F4E9C9"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".45"
      />

      <path
        d="M103 116 V242"
        stroke="#A58D5C"
        strokeWidth="1.6"
        opacity=".45"
      />

      {/* Neck label */}

      <rect x="65" y="47" width="30" height="34" rx="2" fill="#EFE2BA" />

      <text
        x="80"
        y="67"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="600"
        fontSize="6"
        fill="#78663E"
      >
        GOLD
      </text>

      {/* Main cream-and-gold label */}

      <rect x="49" y="142" width="62" height="76" rx="2" fill="#F1E5BF" />

      <path d="M53 148 H107 M53 211 H107" stroke="#B19A61" strokeWidth="1.2" />

      <text
        x="80"
        y="171"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="700"
        fontSize="11"
        fill="#5F563E"
      >
        HUNTER'S
      </text>

      <text
        x="80"
        y="190"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="16"
        fill="#8C7845"
      >
        GOLD
      </text>

      <text
        x="80"
        y="202"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontSize="6"
        letterSpacing="2"
        fill="#8C7845"
      >
        CIDER
      </text>

      {/* Cold condensation */}

      {[
        [62, 115],
        [96, 124],
        [63, 228],
        [98, 235],
        [87, 101],
      ].map(([x, y], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx="1.7"
          ry="2.8"
          fill="#FFFFFF"
          opacity=".28"
        />
      ))}

      {/* Open bottle rim */}

      {opened && (
        <ellipse
          cx="80"
          cy="30"
          rx="14"
          ry="3"
          fill="#EEE2C3"
          stroke="#A58D5C"
        />
      )}

      {/* Metallic crown cap */}

      <motion.g
        initial={false}
        animate={
          opened && animated && !reduced
            ? {
                x: [0, 14, 42, 53],

                y: [0, -16, -22, 40],

                rotate: [0, 30, 100, 160],

                opacity: [1, 1, 1, 0],
              }
            : {
                x: 0,
                y: 0,
                rotate: 0,
                opacity: opened ? 0 : 1,
              }
        }
        transition={{
          duration: animated && !reduced ? 0.8 : 0,

          ease: "easeOut",
        }}
      >
        <rect
          x="64"
          y="23"
          width="32"
          height="10"
          rx="2"
          fill="#B9AE95"
          stroke="#979080"
        />

        {[68, 74, 80, 86, 92].map((x) => (
          <path key={x} d={`M${x} 24 V32`} stroke="#8E887A" strokeWidth="1" />
        ))}
      </motion.g>

      {/* Brief carbonation after opening */}

      {opened && animated && !reduced && (
        <g>
          {[
            [75, 19, 2.5],
            [87, 8, 2],
            [66, 5, 1.5],
            [97, 19, 2],
            [80, 1, 1.3],
            [91, 24, 1.8],
          ].map(([x, y, radius], i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r={radius}
              fill="none"
              stroke="#BCA77B"
              strokeWidth=".9"
              initial={{
                opacity: 0,
                y: 18,
              }}
              animate={{
                opacity: [0, 0.85, 0],
                y: [18, 0, -20],
              }}
              transition={{
                duration: 0.85,

                delay: i * 0.07,
              }}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
