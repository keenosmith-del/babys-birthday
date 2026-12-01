import { useId } from "react";

import {
  metalColors,
  stoneColors,
  stoneAccents,
  stoneShapes,
} from "../../content/ringOptions";

import type {
  RingMetal,
  RingStone,
  RingShape,
  RingDesign,
} from "../../content/ringOptions";

/* Metal finish swatches */

interface MetalSwatchProps {
  metal: RingMetal;
}

export function MetalSwatch({ metal }: MetalSwatchProps) {
  const id = useId();

  const gradientId = `${id}-finish`;

  const gold = metal === "Gold";

  return (
    <svg
      className="ring-material-swatch"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={gold ? "#A78F65" : "#9CA3AB"} />

          <stop offset="26%" stopColor={gold ? "#E3D5B5" : "#ECEEF0"} />

          <stop offset="55%" stopColor={metalColors[metal]} />

          <stop offset="78%" stopColor={gold ? "#DED0AE" : "#DDE1E5"} />

          <stop offset="100%" stopColor={gold ? "#AD986D" : "#A1A8B0"} />
        </linearGradient>
      </defs>

      <circle cx="50" cy="50" r="43" fill={`url(#${gradientId})`} />

      <circle
        cx="50"
        cy="50"
        r="42.5"
        fill="none"
        stroke="#000000"
        strokeOpacity="0.045"
      />
    </svg>
  );
}

/* Muted gemstone illustrations */

interface GemstoneIllustrationProps {
  stone: RingStone;
}

export function GemstoneIllustration({ stone }: GemstoneIllustrationProps) {
  const color = stoneColors[stone];

  const accent = stoneAccents[stone];

  return (
    <svg
      className="ring-gemstone-illustration"
      viewBox="0 0 80 90"
      aria-hidden="true"
    >
      {/* Main gemstone silhouette */}

      <path
        d="
          M40 7
          L67 22
          L75 45
          L64 70
          L40 83
          L16 70
          L5 45
          L13 22
          Z
        "
        fill={color}
        stroke={accent}
        strokeWidth="0.8"
        strokeLinejoin="round"
      />

      {/* Subtle darker facets */}

      <path
        d="
          M40 7
          L25 27
          L5 45
          L13 22
          Z

          M40 83
          L58 57
          L75 45
          L64 70
          Z
        "
        fill={accent}
        opacity="0.42"
      />

      {/* Subtle lighter facets */}

      <path
        d="
          M40 7
          L55 27
          L75 45
          L67 22
          Z

          M5 45
          L22 57
          L40 83
          L16 70
          Z
        "
        fill="#FFFFFF"
        opacity="0.32"
      />

      {/* Central table */}

      <path d="M25 27 H55 L58 57 H22 Z" fill="#FFFFFF" opacity="0.15" />

      {/* Fine facet boundaries */}

      <path
        d="
          M40 7
          L25 27
          L22 57
          L40 83
          L58 57
          L55 27
          Z

          M5 45
          L25 27
          H55
          L75 45
          L58 57
          H22
          Z
        "
        stroke="#FFFFFF"
        strokeWidth="0.9"
        strokeLinejoin="round"
        fill="none"
        opacity="0.85"
      />
    </svg>
  );
}

/* Minimal gemstone shape drawings */

interface StoneShapeIconProps {
  shape: RingShape;
}

export function StoneShapeIcon({ shape }: StoneShapeIconProps) {
  return (
    <svg
      className="ring-shape-illustration"
      viewBox="-35 -35 70 70"
      aria-hidden="true"
    >
      <g stroke="#1D1D1F" strokeWidth="0.9" strokeLinejoin="round" fill="none">
        <path d={stoneShapes[shape]} />

        {shape === "Oval" && (
          <path
            d="
              M0 -25
              L10 -12
              L12 12
              L0 25
              L-12 12
              L-10 -12
              Z

              M-18 0 H18
              M0 -25 V25
            "
          />
        )}

        {shape === "Round" && (
          <path
            d="
              M0 -22
              L15.5 -15.5
              L22 0
              L15.5 15.5
              L0 22
              L-15.5 15.5
              L-22 0
              L-15.5 -15.5
              Z

              M-15.5 -15.5
              L15.5 15.5

              M15.5 -15.5
              L-15.5 15.5

              M0 -22 V22
              M-22 0 H22
            "
          />
        )}

        {shape === "Emerald" && (
          <path
            d="
              M-9 -17
              H9
              L12 -14
              V14
              L9 17
              H-9
              L-12 14
              V-14
              Z

              M-6 -11
              H6
              V11
              H-6
              Z

              M-18 -17 L-12 -14
              M18 -17 L12 -14
              M-18 17 L-12 14
              M18 17 L12 14
            "
          />
        )}

        {shape === "Pear" && (
          <path
            d="
              M0 -27
              L11 6
              L0 24
              L-11 6
              Z

              M-19 12
              L-11 6
              H11
              L19 12

              M0 -27 V24
            "
          />
        )}
      </g>
    </svg>
  );
}

/*
 * Small symbolic ring for the jewellery box.
 *
 * This is intentionally not a full
 * product rendering.
 */

interface RingSilhouetteProps {
  design: RingDesign;
}

export function RingSilhouette({ design }: RingSilhouetteProps) {
  const metal = metalColors[design.metal];

  return (
    <g transform="translate(170 130)">
      <circle cx="0" cy="0" r="23" fill="none" stroke={metal} strokeWidth="3" />

      <circle
        cx="0"
        cy="0"
        r="22.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="0.5"
        opacity="0.3"
      />

      <g transform="translate(0 -27) scale(0.34)">
        <path
          d={stoneShapes[design.shape]}
          fill={stoneColors[design.stone]}
          stroke={metal}
          strokeWidth="2"
        />

        <path
          d="
            M0 -18
            L8 0
            L0 18
            L-8 0
            Z
          "
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity="0.8"
        />
      </g>
    </g>
  );
}
