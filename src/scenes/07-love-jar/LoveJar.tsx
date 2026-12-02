import { useId } from "react";

import { motion, useReducedMotion } from "motion/react";

import { loveNotePaper } from "../../content/loveReasons";

interface CrumpledPaperProps {
  variant?: number;
}

const paperShapes = [
  "M-17 -5 L-13 -15 L-2 -17 L8 -12 L17 -7 L15 6 L8 14 L-4 12 L-15 7 Z",

  "M-16 -10 L-4 -15 L6 -12 L15 -15 L19 -1 L11 13 L-1 16 L-15 8 Z",

  "M-18 -2 L-10 -14 L2 -13 L12 -17 L18 -6 L14 8 L4 14 L-9 12 Z",

  "M-17 -9 L-7 -16 L4 -13 L14 -11 L18 2 L10 15 L-4 13 L-16 6 Z",

  "M-19 -3 L-14 -12 L-3 -16 L10 -14 L17 -4 L13 11 L1 16 L-13 10 Z",
] as const;

const paperFolds = [
  "M-13 -11 L-5 0 L-15 7 L-2 5 L8 14 L6 1 L17 -7 L2 -5 L-2 -17 Z",

  "M-16 -10 L-4 -4 L-7 5 L-1 16 L5 5 L11 13 L9 -4 L15 -15 L2 -8 Z",

  "M-10 -14 L-5 -3 L-18 -2 L-9 12 L1 3 L4 14 L8 1 L12 -17 L2 -6 Z",

  "M-7 -16 L-4 -4 L-17 -9 L-9 5 L-4 13 L4 4 L10 15 L11 0 L14 -11 Z",

  "M-14 -12 L-6 -3 L-19 -3 L-13 10 L-2 4 L1 16 L7 2 L17 -4 L2 -8 Z",
] as const;

/*
 * Reusable crumpled paper.
 *
 * Each piece has its own outline,
 * angular folds and shaded creases.
 */

export function CrumpledPaper({ variant = 0 }: CrumpledPaperProps) {
  const id = useId();

  const gradientId = `${id}-paper`;

  const clipId = `${id}-paper-clip`;

  const shape = paperShapes[variant % paperShapes.length];

  const folds = paperFolds[variant % paperFolds.length];

  return (
    <g>
      <defs>
        <linearGradient id={gradientId} x1="12%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor={loveNotePaper.highlight} />

          <stop offset="50%" stopColor={loveNotePaper.base} />

          <stop offset="100%" stopColor={loveNotePaper.shadow} />
        </linearGradient>

        <clipPath id={clipId}>
          <path d={shape} />
        </clipPath>
      </defs>

      {/* Irregular paper silhouette */}

      <path
        d={shape}
        fill={`url(#${gradientId})`}
        stroke={loveNotePaper.border}
        strokeWidth=".65"
        strokeLinejoin="round"
      />

      <g clipPath={`url(#${clipId})`}>
        {/* Raised folds */}

        <path d={folds} fill={loveNotePaper.highlight} opacity=".8" />

        {/* Compressed paper centre */}

        <path
          d="
            M-5 0
            L2 -5
            L6 1
            L-2 5
            Z
          "
          fill={loveNotePaper.shadow}
          opacity=".95"
        />

        {/* Fine creases */}

        <path
          d="
            M-13 -11 L-5 0 L-2 5 L8 14
            M2 -5 L6 1 L15 6
            M-5 0 L-15 7
          "
          stroke={loveNotePaper.crease}
          strokeWidth=".65"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="none"
          opacity=".8"
        />

        <path
          d="M-12 -10 L-4 0 L3 -4"
          stroke="#FFFFFF"
          strokeWidth=".7"
          strokeLinecap="round"
          opacity=".65"
          fill="none"
        />
      </g>
    </g>
  );
}

interface LoveJarProps {
  open?: boolean;

  noteCount?: number;

  transfer?: "out" | "in";

  noteVariant?: number;
}

const jarOutline = `
  M61 98
  Q61 86 78 86
  H222
  Q239 86 239 98
  V257
  Q239 280 216 280
  H84
  Q61 280 61 257
  Z
`;

/*
 * Deterministic positions prevent
 * the notes from rearranging on
 * every React render.
 */

const paperPositions = Array.from({ length: 20 }, (_, index) => ({
  x: 84 + (index % 5) * 32 + Math.sin(index * 3) * 5,

  y: 261 - Math.floor(index / 5) * 36 + Math.cos(index * 9) * 7,

  rotation: ((index * 43) % 150) - 75,

  scale: 0.88 + (index % 4) * 0.045,
}));

export default function LoveJar({
  open = false,

  noteCount = 20,

  transfer,

  noteVariant = 0,
}: LoveJarProps) {
  const id = useId();

  const reduced = Boolean(useReducedMotion());

  const glassId = `${id}-glass`;

  const rimId = `${id}-rim`;

  const woodId = `${id}-wood`;

  const clipId = `${id}-jar-clip`;

  return (
    <svg
      className="love-jar-svg"
      viewBox="0 0 300 320"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="A clear glass jar filled with crumpled cream paper notes"
    >
      <defs>
        <linearGradient id={glassId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#CED9D6" stopOpacity=".55" />

          <stop offset="22%" stopColor="#FFFFFF" stopOpacity=".12" />

          <stop offset="76%" stopColor="#FFFFFF" stopOpacity=".03" />

          <stop offset="100%" stopColor="#CCD8D5" stopOpacity=".5" />
        </linearGradient>

        <linearGradient id={rimId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F6F9F8" />

          <stop offset="100%" stopColor="#D8E1DE" />
        </linearGradient>

        <linearGradient id={woodId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E3D3BE" />

          <stop offset="55%" stopColor="#D5C1A6" />

          <stop offset="100%" stopColor="#C5AF92" />
        </linearGradient>

        <clipPath id={clipId}>
          <path d={jarOutline} />
        </clipPath>
      </defs>

      {/* Subtle ground shadow */}

      <ellipse cx="150" cy="291" rx="92" ry="7" fill="#000000" opacity=".045" />

      {/* Rear glass surface */}

      <path
        d={jarOutline}
        fill="#F8FAF9"
        fillOpacity=".65"
        stroke="#C8D2CF"
        strokeWidth="1.1"
      />

      {/* Visible opening */}

      <ellipse
        cx="150"
        cy="88"
        rx="84"
        ry="15"
        fill="#E9EFEC"
        stroke="#C2CECA"
        strokeWidth="1"
      />

      <ellipse
        cx="150"
        cy="88"
        rx="76"
        ry="10"
        fill="#D4DEDA"
        fillOpacity=".6"
        stroke="#BCC9C6"
        strokeWidth=".8"
      />

      {/* Individually crumpled notes */}

      <g clipPath={`url(#${clipId})`}>
        {paperPositions
          .slice(0, Math.max(0, Math.min(paperPositions.length, noteCount)))
          .map((paper, index) => ({
            ...paper,

            index,
          }))
          .sort((a, b) => a.y - b.y)
          .map((paper) => (
            <g
              key={paper.index}
              transform={`translate(${paper.x} ${paper.y})
                 rotate(${paper.rotation})
                 scale(${paper.scale})`}
            >
              <ellipse
                cx="1"
                cy="9"
                rx="15"
                ry="7"
                fill="#776B57"
                opacity=".07"
              />

              <CrumpledPaper variant={paper.index} />
            </g>
          ))}
      </g>

      {/* Front glass and reflections */}

      <path
        d={jarOutline}
        fill={`url(#${glassId})`}
        stroke="#BCC9C6"
        strokeWidth="1.3"
      />

      <path
        d="
          M75 113
          V248
          Q75 263 88 266
        "
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity=".9"
      />

      <path
        d="M228 109 V251"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity=".75"
      />

      {/* Thick glass base */}

      <path
        d="
          M72 252
          Q72 270 91 272
          H209
          Q228 270 228 252
        "
        fill="none"
        stroke="#D3DDDA"
        strokeWidth="2"
        opacity=".65"
      />

      <path
        d="M79 270 Q150 281 221 270"
        fill="none"
        stroke="#B5C2BE"
        strokeWidth="1.4"
        opacity=".45"
      />

      {/* Front edge of the jar opening */}

      <path
        d="
          M66 87
          V94
          C66 114 234 114 234 94
          V87
        "
        fill={`url(#${rimId})`}
        fillOpacity=".65"
        stroke="#C2CECA"
        strokeWidth="1"
      />

      <path
        d="M69 87 C69 107 231 107 231 87"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        opacity=".8"
      />

      {/* Note being removed or returned */}

      {transfer && (
        <motion.g
          key={transfer}
          initial={
            transfer === "out"
              ? {
                  x: 150,
                  y: 150,
                  rotate: -12,
                  scale: 0.8,
                  opacity: 1,
                }
              : {
                  x: 150,
                  y: 32,
                  rotate: 14,
                  scale: 1.1,
                  opacity: 1,
                }
          }
          animate={
            transfer === "out"
              ? {
                  x: 150,
                  y: 32,
                  rotate: 14,
                  scale: 1.1,
                  opacity: 1,
                }
              : {
                  x: 150,
                  y: 150,
                  rotate: -12,
                  scale: 0.8,
                  opacity: 0,
                }
          }
          transition={{
            duration: reduced ? 0 : 0.5,

            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <CrumpledPaper variant={noteVariant} />
        </motion.g>
      )}

      {/* Contemporary natural oak lid */}

      <motion.g
        initial={false}
        animate={{
          x: open ? 67 : 0,

          y: open ? -37 : 0,

          rotate: open ? 14 : 0,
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
        <rect
          x="57"
          y="70"
          width="186"
          height="21"
          rx="6"
          fill={`url(#${woodId})`}
          stroke="#BDA88E"
          strokeWidth=".8"
        />

        <ellipse
          cx="150"
          cy="70"
          rx="92"
          ry="12"
          fill="#E1D2BD"
          stroke="#C4B097"
          strokeWidth=".8"
        />

        {/* Very restrained wood grain */}

        <path
          d="
            M81 67 Q150 61 219 67
            M92 74 Q150 69 207 74
            M113 63 Q150 61 187 63
          "
          fill="none"
          stroke="#C2AE92"
          strokeWidth=".7"
          strokeLinecap="round"
          opacity=".65"
        />

        <path
          d="M66 85 H234"
          stroke="#BDA88E"
          strokeWidth=".8"
          strokeLinecap="round"
          opacity=".45"
        />
      </motion.g>
    </svg>
  );
}
