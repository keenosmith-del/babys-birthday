import { useId } from "react";

import {
  candleColours,
  frostingPalettes,
  spongePalettes,
} from "../../content/cake";

import type { CakeConfiguration } from "../../content/cake";

export const CAKE_WIDTH = 420;
export const CAKE_HEIGHT = 320;

const CAKE_BASE = 238;
const LAYER_HEIGHT = 36;

const NO_CANDLES: readonly number[] = [];

interface CakeIllustrationProps {
  cake: CakeConfiguration;

  litCandles?: readonly number[];

  smokingCandles?: readonly number[];

  blowing?: boolean;

  animated?: boolean;
}

export function getCakeTop(layers: number): number {
  return CAKE_BASE - layers * LAYER_HEIGHT;
}

export function getCandlePosition(
  index: number,
  count: number,
  layers: number,
) {
  return {
    x: 210 + (index - (count - 1) / 2) * 24,

    y: getCakeTop(layers) - 3,
  };
}

function cylinderPath(
  top: number,
  bottom: number,
  left = 105,
  right = 315,
  depth = 26,
): string {
  return [
    `M${left} ${top}`,

    `H${right}`,

    `V${bottom}`,

    `C${right} ${bottom + depth}`,

    `${left} ${bottom + depth}`,

    `${left} ${bottom}`,

    "Z",
  ].join(" ");
}

interface StrawberryProps {
  x: number;

  y: number;

  rotation?: number;
}

function Strawberry({ x, y, rotation = 0 }: StrawberryProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation})`}>
      <path
        d="
          M-10 -9
          C-16 -20 16 -20 10 -9
          Q8 3 0 10
          Q-8 3 -10 -9
          Z
        "
        fill="#BD777B"
        stroke="#A96369"
        strokeWidth=".6"
      />

      <path
        d="
          M-9 -15
          L-4 -19
          L0 -16
          L5 -19
          L9 -15
          L3 -11
          L-3 -12
          Z
        "
        fill="#9DA98C"
      />

      <path
        d="
          M-5 -8 L-4 -6
          M3 -8 L4 -6
          M-3 -1 L-2 1
          M4 -2 L5 0
          M0 4 L1 6
        "
        fill="none"
        stroke="#F3D5BA"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      <path
        d="M-8 -11 Q-11 -4 -5 0"
        fill="none"
        stroke="#E8ABB0"
        strokeWidth="1"
        strokeLinecap="round"
        opacity=".65"
      />
    </g>
  );
}

export default function CakeIllustration({
  cake,

  litCandles = NO_CANDLES,

  smokingCandles = NO_CANDLES,

  blowing = false,

  animated = false,
}: CakeIllustrationProps) {
  const id = useId();

  const spongeId = `${id}-sponge`;

  const frostingId = `${id}-frosting`;

  const sponge = spongePalettes[cake.flavour];

  const frosting = cake.frosting ? frostingPalettes[cake.frosting] : null;

  const top = getCakeTop(cake.layers);

  const hasCake = cake.layers > 0;

  return (
    <svg
      className="birthday-cake-svg"
      viewBox={`0 0 ${CAKE_WIDTH} ${CAKE_HEIGHT}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={
        hasCake
          ? `${cake.flavour} birthday cake with ${cake.layers} sponge layers and ${cake.candles} candles`
          : "Birthday cake preview"
      }
    >
      <defs>
        <linearGradient id={spongeId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={sponge.shadow} />

          <stop offset="26%" stopColor={sponge.base} />

          <stop offset="55%" stopColor={sponge.light} />

          <stop offset="100%" stopColor={sponge.base} />
        </linearGradient>

        {frosting && (
          <linearGradient id={frostingId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={frosting.shadow} />

            <stop offset="24%" stopColor={frosting.base} />

            <stop offset="53%" stopColor={frosting.light} />

            <stop offset="100%" stopColor={frosting.base} />
          </linearGradient>
        )}
      </defs>

      {/* Only a soft ground shadow */}

      {hasCake && (
        <ellipse
          cx="210"
          cy="263"
          rx="117"
          ry="7"
          fill="#000000"
          opacity=".045"
        />
      )}

      {/* Individual sponge layers */}

      {Array.from(
        {
          length: cake.layers,
        },

        (_, index) => {
          const layerTop = CAKE_BASE - (index + 1) * LAYER_HEIGHT;

          const layerBottom = CAKE_BASE - index * LAYER_HEIGHT;

          return (
            <g
              key={`sponge-${index}`}
              className={animated ? "cake-layer-placement" : undefined}
            >
              <path
                d={cylinderPath(
                  layerTop,

                  layerBottom,
                )}
                fill={`url(#${spongeId})`}
                stroke={sponge.shadow}
                strokeWidth=".9"
              />

              <ellipse
                cx="210"
                cy={layerTop}
                rx="105"
                ry="19"
                fill={sponge.top}
                stroke={sponge.shadow}
                strokeWidth=".9"
              />

              {/* Minimal sponge texture */}

              {Array.from({ length: 10 }, (_, i) => (
                <circle
                  key={i}
                  cx={122 + ((i * 37) % 176)}
                  cy={layerTop + 23 + ((i * 7) % 12)}
                  r=".8"
                  fill={sponge.shadow}
                  opacity=".35"
                />
              ))}

              {/* Thin filling between layers */}

              {index > 0 && (
                <path
                  d={`M106 ${layerBottom - 1}
                     C106 ${layerBottom + 25}
                     314 ${layerBottom + 25}
                     314 ${layerBottom - 1}`}
                  fill="none"
                  stroke="#F8ECDD"
                  strokeWidth="3"
                  opacity=".85"
                />
              )}
            </g>
          );
        },
      )}

      {/* Smooth, uninterrupted frosting */}

      {hasCake && frosting && (
        <g
          key={`frosting-${cake.frosting}`}
          className={animated ? "cake-frosting-application" : undefined}
        >
          <path
            d={cylinderPath(
              top,

              CAKE_BASE,

              103,

              317,
            )}
            fill={`url(#${frostingId})`}
            stroke={frosting.shadow}
            strokeWidth="1"
          />

          <ellipse
            cx="210"
            cy={top}
            rx="107"
            ry="21"
            fill={frosting.top}
            stroke={frosting.shadow}
            strokeWidth="1"
          />

          {/* Quiet top-edge highlight */}

          <path
            d={`M112 ${top - 4}
               Q210 ${top - 30}
               308 ${top - 4}`}
            fill="none"
            stroke={frosting.light}
            strokeWidth="1.5"
            opacity=".85"
          />

          {/* A fine finishing edge */}

          <path
            d="
              M116 238
              C137 257 283 257 304 238
            "
            fill="none"
            stroke={frosting.shadow}
            strokeWidth="1"
            opacity=".6"
          />
        </g>
      )}

      {/* Strawberries along the rear edge */}

      {hasCake && frosting && cake.decorations.includes("Strawberries") && (
        <g className={animated ? "cake-decoration-appearance" : undefined}>
          <Strawberry x={148} y={top - 12} rotation={-16} />

          <Strawberry x={210} y={top - 17} />

          <Strawberry x={272} y={top - 12} rotation={16} />
        </g>
      )}

      {/* Small cream piping across the front */}

      {hasCake && frosting && cake.decorations.includes("Cream piping") && (
        <g className={animated ? "cake-decoration-appearance" : undefined}>
          {Array.from({ length: 7 }, (_, index) => {
            const x = 126 + index * 28;

            const y =
              top +
              20 *
                Math.sqrt(
                  Math.max(
                    0,

                    1 - Math.pow((x - 210) / 107, 2),
                  ),
                );

            return (
              <g key={index} transform={`translate(${x} ${y})`}>
                <path
                  d="
                        M-9 1
                        Q-10 -5 -4 -7
                        Q0 -9 0 -12
                        Q3 -9 7 -5
                        Q11 0 8 4
                        Q0 8 -8 4
                        Z
                      "
                  fill="#FFFAF1"
                  stroke="#DCCCB0"
                  strokeWidth=".65"
                />

                <path
                  d="
                        M-7 0 Q0 3 7 0
                        M-4 -4 Q1 -2 5 -4
                      "
                  fill="none"
                  stroke="#E1D5C1"
                  strokeWidth=".7"
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Discreet sugar pearls */}

      {hasCake && frosting && cake.decorations.includes("Sugar pearls") && (
        <g className={animated ? "cake-decoration-appearance" : undefined}>
          {Array.from({ length: 12 }, (_, index) => {
            const x = 118 + index * 16.7;

            const y =
              top +
              15 +
              11 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 210) / 107, 2)));

            return (
              <g key={index}>
                <circle
                  cx={x}
                  cy={y}
                  r="2.8"
                  fill="#F7F0DE"
                  stroke="#D8CCB8"
                  strokeWidth=".5"
                />

                <circle
                  cx={x - 0.8}
                  cy={y - 1}
                  r=".8"
                  fill="#FFFFFF"
                  opacity=".85"
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Candles remain individually interactive */}

      {hasCake &&
        Array.from(
          {
            length: cake.candles,
          },

          (_, index) => {
            const position = getCandlePosition(
              index,

              cake.candles,

              cake.layers,
            );

            const lit = litCandles.includes(index);

            const smoking = smokingCandles.includes(index);

            return (
              <g
                key={`candle-${index}`}
                transform={`translate(${position.x} ${position.y})`}
              >
                <g className={animated ? "cake-candle-placement" : undefined}>
                  <ellipse
                    cy="0"
                    rx="4.5"
                    ry="2"
                    fill="#000000"
                    opacity=".055"
                  />

                  <rect
                    x="-3.5"
                    y="-34"
                    width="7"
                    height="35"
                    rx="2"
                    fill={candleColours[index % candleColours.length]}
                    stroke="#000000"
                    strokeOpacity=".06"
                  />

                  <path
                    d="
                      M-3 -27 L3 -32
                      M-3 -17 L3 -22
                      M-3 -7 L3 -12
                    "
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    opacity=".7"
                  />

                  <path
                    d="M0 -34 V-39"
                    stroke="#555559"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                  />
                </g>

                {/* Candle flame */}

                {lit && (
                  <g transform="translate(0 -39)">
                    <g
                      className={blowing ? "cake-flame--blowing" : "cake-flame"}
                      style={{
                        animationDelay: `${index * 0.025}s`,
                      }}
                    >
                      <ellipse
                        cy="-11"
                        rx="14"
                        ry="17"
                        fill="#DAB77E"
                        opacity=".13"
                      />

                      <path
                        d="
                          M0 0
                          C-13 -6 -3 -19 1 -26
                          C4 -16 12 -9 0 0
                          Z
                        "
                        fill="#D6AA6B"
                      />

                      <path
                        d="
                          M0 -1
                          C-5 -5 -1 -10 1 -15
                          Q6 -6 0 -1
                          Z
                        "
                        fill="#FFF1D0"
                      />
                    </g>
                  </g>
                )}

                {/* Brief extinguishing smoke */}

                {smoking && !lit && (
                  <g transform="translate(0 -40)">
                    <path
                      className="cake-candle-smoke"
                      d="
                        M0 0
                        Q-7 -8 0 -15
                        Q6 -21 -2 -28
                      "
                      fill="none"
                      stroke="#A9A9AD"
                      strokeWidth="1.1"
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </g>
            );
          },
        )}
    </svg>
  );
}
