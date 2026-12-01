import { useId } from "react";

import { BRACELET_CAPACITY, crystalDetails } from "../../content/bracelet";

import type {
  BeadSlot,
  BraceletCharm,
  CrystalType,
} from "../../content/bracelet";

export const BRACELET_WIDTH = 300;
export const BRACELET_HEIGHT = 340;

const CENTER_X = 150;
const CENTER_Y = 137;
const STRING_RADIUS = 109;

export function getBeadPosition(index: number) {
  const angle = (index * Math.PI * 2) / BRACELET_CAPACITY - Math.PI / 2;

  return {
    x: CENTER_X + STRING_RADIUS * Math.cos(angle),

    y: CENTER_Y + STRING_RADIUS * Math.sin(angle),
  };
}

interface CrystalBeadProps {
  crystal: CrystalType;
}

export function CrystalBead({ crystal }: CrystalBeadProps) {
  const id = useId();

  const gradientId = `${id}-gradient`;
  const clipId = `${id}-clip`;

  const stone = crystalDetails[crystal];

  return (
    <g>
      <defs>
        <radialGradient id={gradientId} cx="31%" cy="24%" r="80%">
          <stop offset="0%" stopColor={stone.highlight} />

          <stop offset="52%" stopColor={stone.color} />

          <stop offset="100%" stopColor={stone.shadow} />
        </radialGradient>

        <clipPath id={clipId}>
          <circle r="15.5" />
        </clipPath>
      </defs>

      {/* Polished crystal body */}

      <circle
        r="15.5"
        fill={`url(#${gradientId})`}
        stroke={stone.shadow}
        strokeOpacity="0.25"
        strokeWidth="0.5"
      />

      {/* Natural mineral markings */}

      <g clipPath={`url(#${clipId})`}>
        {crystal === "Tiger's eye" ? (
          <>
            <path
              d="
                M-20 -12 L18 0
                M-20 -4 L18 8
                M-20 4 L18 16
              "
              stroke={stone.highlight}
              strokeWidth="3.8"
              strokeOpacity="0.48"
              fill="none"
            />

            <path
              d="M-18 -7 L17 5"
              stroke={stone.shadow}
              strokeWidth="2"
              strokeOpacity="0.4"
            />
          </>
        ) : (
          <>
            <path
              d="
                M-20 2
                Q-9 -11 1 -5
                T20 -13

                M-20 10
                Q-6 -1 5 8
                T20 1
              "
              stroke={stone.highlight}
              strokeWidth="3.5"
              strokeOpacity="0.22"
              fill="none"
            />

            <path
              d="
                M-12 15
                Q-2 6 -1 -4
                T13 -17
              "
              stroke="#FFFFFF"
              strokeWidth="0.8"
              strokeOpacity={crystal === "Obsidian" ? 0.08 : 0.25}
              fill="none"
            />
          </>
        )}

        {crystal === "Moonstone" && (
          <path
            d="
              M-13 -7
              Q-3 -16 9 -8
              Q5 5 -8 8
              Z
            "
            fill="#D5DFE8"
            opacity="0.26"
          />
        )}
      </g>

      {/* Soft polished reflection */}

      <ellipse
        cx="-5"
        cy="-7"
        rx="6.2"
        ry="3.3"
        transform="rotate(-28 -5 -7)"
        fill="#FFFFFF"
        opacity={crystal === "Obsidian" ? 0.25 : 0.4}
      />

      <path
        d="M-9 11 Q0 15 9 9"
        stroke="#FFFFFF"
        strokeOpacity="0.15"
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/*
 * Individual crystal preview.
 */

export function CrystalPreview({ crystal }: CrystalBeadProps) {
  return (
    <svg
      className="bracelet-crystal-preview"
      viewBox="-20 -20 40 40"
      aria-hidden="true"
    >
      <CrystalBead crystal={crystal} />
    </svg>
  );
}

/*
 * Champagne-gold charm artwork.
 */

interface CharmDrawingProps {
  charm: BraceletCharm;
}

export function CharmDrawing({ charm }: CharmDrawingProps) {
  if (charm.type === "None") {
    return null;
  }

  return (
    <g fill="#CFBD98" stroke="#AD9873" strokeWidth="1.2" strokeLinejoin="round">
      {/* Small attachment ring */}

      <circle cx="50" cy="9" r="6" strokeWidth="3" fill="none" />

      {charm.type === "Heart" && (
        <>
          <path
            d="
              M50 34
              C28 10 10 39 50 73
              C90 39 72 10 50 34
              Z
            "
          />

          <path
            d="M30 36 Q34 26 44 34"
            stroke="#E9DEC4"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}

      {charm.type === "Moon" && (
        <path
          d="
            M62 16
            C14 11 10 85 64 82
            Q82 80 89 65
            C44 81 25 34 62 16
            Z
          "
        />
      )}

      {charm.type === "Star" && (
        <path
          d="
            M50 16
            L60 37
            L85 40
            L66 57
            L72 83
            L50 70
            L28 83
            L34 57
            L15 40
            L40 37
            Z
          "
        />
      )}

      {charm.type === "Initial" && (
        <>
          <circle cx="50" cy="50" r="32" />

          <circle cx="50" cy="50" r="27" fill="none" stroke="#E9DEC4" />

          <text
            x="50"
            y="63"
            fontFamily="Georgia, serif"
            fontSize="37"
            textAnchor="middle"
            fill="#FFFFFF"
            stroke="none"
          >
            {charm.initial}
          </text>
        </>
      )}
    </g>
  );
}

export function CharmPreview({ charm }: CharmDrawingProps) {
  return (
    <svg
      className="bracelet-charm-preview"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <CharmDrawing charm={charm} />
    </svg>
  );
}

interface BraceletIllustrationProps {
  slots: readonly BeadSlot[];
  charm?: BraceletCharm;
  showSlots?: boolean;
  animated?: boolean;
}

export default function BraceletIllustration({
  slots,
  charm = { type: "None" },
  showSlots = false,
  animated = false,
}: BraceletIllustrationProps) {
  return (
    <svg
      className="bracelet-illustration"
      viewBox={`0 0 ${BRACELET_WIDTH} ${BRACELET_HEIGHT}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="A custom crystal bead bracelet"
    >
      {/* Delicate shadow */}

      {!showSlots && (
        <ellipse
          cx="150"
          cy="324"
          rx="93"
          ry="4"
          fill="#000000"
          opacity="0.035"
        />
      )}

      {/* Empty bracelet string */}

      <circle
        cx={CENTER_X}
        cy={CENTER_Y}
        r={STRING_RADIUS}
        stroke="#C9C9CD"
        strokeWidth="1.5"
        fill="none"
      />

      {/* Individual bead positions */}

      {slots.map((crystal, index) => {
        const position = getBeadPosition(index);

        return (
          <g key={index} transform={`translate(${position.x} ${position.y})`}>
            {crystal ? (
              <g
                key={crystal}
                className={animated ? "bracelet-bead-enter" : undefined}
              >
                <CrystalBead crystal={crystal} />
              </g>
            ) : (
              showSlots && (
                <circle
                  r="11.5"
                  fill="#FFFFFF"
                  stroke="#DDDEE2"
                  strokeWidth="0.9"
                  strokeDasharray="2 3"
                />
              )
            )}
          </g>
        );
      })}

      {/* Optional pendant */}

      {charm.type !== "None" && (
        <g transform="translate(117.5 257) scale(0.65)">
          <CharmDrawing charm={charm} />
        </g>
      )}
    </svg>
  );
}
