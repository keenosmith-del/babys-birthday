import { motion, useReducedMotion } from "motion/react";

import type { RingDesign } from "../../content/ringOptions";

import { RingSilhouette } from "./RingIllustration";

interface RingBoxProps {
  design: RingDesign;

  closed?: boolean;
}

export default function RingBox({ design, closed = false }: RingBoxProps) {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <svg
      className="ring-box-svg"
      viewBox="0 0 340 240"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={
        closed ? "Closed jewellery box" : "Your ring in an open jewellery box"
      }
    >
      {/* Ground shadow */}

      <ellipse
        cx="170"
        cy="222"
        rx="105"
        ry="6"
        fill="#000000"
        opacity="0.045"
      />

      {/* Hinged upper lid */}

      <motion.g
        initial={false}
        animate={{
          y: closed ? 105 : 0,

          scaleY: closed ? 0.42 : 1,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.45,

          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          transformOrigin: "center top",

          transformBox: "fill-box",
        }}
      >
        <rect x="75" y="20" width="190" height="113" rx="12" fill="#252527" />

        <rect x="84" y="29" width="172" height="95" rx="7" fill="#363638" />

        <rect
          x="85"
          y="30"
          width="170"
          height="93"
          rx="7"
          stroke="#FFFFFF"
          strokeOpacity="0.035"
          fill="none"
        />
      </motion.g>

      {/* Lower box structure */}

      <rect x="68" y="125" width="204" height="87" rx="10" fill="#252527" />

      {/* Soft interior */}

      <rect x="77" y="125" width="186" height="49" rx="6" fill="#E8E5DE" />

      {/* Ring slot */}

      <path
        d="M144 155 Q170 148 196 155"
        stroke="#B9B5AD"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Custom ring inside the box */}

      {/* Minimal ring silhouette inside the box */}

      <motion.g
        initial={false}
        animate={{
          opacity: closed ? 0 : 1,

          y: closed ? 8 : 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.2,
        }}
      >
        <RingSilhouette design={design} />
      </motion.g>

      {/* Front face */}

      <path
        d="
          M68 173
          H272
          V202
          Q272 212 262 212
          H78
          Q68 212 68 202
          Z
        "
        fill="#252527"
      />

      {/* Restrained clasp */}

      <path
        d="M158 191 H182"
        stroke="#555557"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Closed lid surface */}

      <motion.g
        initial={false}
        animate={{
          opacity: closed ? 1 : 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.2,

          delay: closed && !reducedMotion ? 0.2 : 0,
        }}
      >
        <rect x="68" y="125" width="204" height="51" rx="9" fill="#303032" />

        <path d="M75 174 H265" stroke="#171719" strokeWidth="1" />
      </motion.g>
    </svg>
  );
}
