import { useId } from "react";

import {
  candleColours,
  frostingPalettes,
  spongePalettes,
} from "../../content/cake";

import type { CakeConfiguration } from "../../content/cake";

export const CAKE_WIDTH = 420;
export const CAKE_HEIGHT = 320;

const CAKE_BASE = 225;
const LAYER_HEIGHT = 34;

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

/*
 * Keep the same dimensions and
 * coordinates for every cake state.
 */

function cylinderPath(
  top: number,
  bottom: number,
  left = 105,
  right = 315,
): string {
  return [
    `M${left} ${top}`,
    `H${right}`,
    `V${bottom}`,
    `C${right} ${bottom + 32}`,
    `${left} ${bottom + 32}`,
    `${left} ${bottom}`,
    "Z",
  ].join(" ");
}

export default function CakeIllustration({
  cake,
  litCandles = NO_CANDLES,
  smokingCandles = NO_CANDLES,
  blowing = false,
  animated = false,
}: CakeIllustrationProps) {
  const id = useId();

  const standId = `${id}-stand`;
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
          : "An empty white ceramic cake stand"
      }
    >
      <defs>
        <linearGradient id={standId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D8D8D5" />

          <stop offset="48%" stopColor="#FAFAF9" />

          <stop offset="100%" stopColor="#D8D8D5" />
        </linearGradient>

        <linearGradient id={spongeId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={sponge.shadow} />

          <stop offset="35%" stopColor={sponge.light} />

          <stop offset="72%" stopColor={sponge.base} />

          <stop offset="100%" stopColor={sponge.shadow} />
        </linearGradient>

        {frosting && (
          <linearGradient id={frostingId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={frosting.shadow} />

            <stop offset="32%" stopColor={frosting.light} />

            <stop offset="68%" stopColor={frosting.base} />

            <stop offset="100%" stopColor={frosting.shadow} />
          </linearGradient>
        )}
      </defs>

      {/* -------------------------
          White ceramic cake stand
          ------------------------- */}

      <ellipse
        cx="210"
        cy="299"
        rx="113"
        ry="7"
        fill="#000000"
        opacity=".045"
      />

      <path
        d="
          M195 239
          Q204 261 179 287
          Q210 300 241 287
          Q216 261 225 239
          Z
        "
        fill={`url(#${standId})`}
        stroke="#DDDDDA"
      />

      <ellipse
        cx="210"
        cy="289"
        rx="51"
        ry="9"
        fill="#F3F3F1"
        stroke="#E1E1DF"
      />

      <path
        d="
          M65 225
          V234
          C65 273 355 273 355 234
          V225
          Z
        "
        fill="#E4E4E2"
        stroke="#D7D7D5"
      />

      <ellipse
        cx="210"
        cy="225"
        rx="145"
        ry="30"
        fill="#FAFAF9"
        stroke="#DDDDDA"
      />

      <ellipse
        cx="210"
        cy="225"
        rx="130"
        ry="24"
        fill="#FFFFFF"
        stroke="#F0F0EE"
      />

      {!hasCake && (
        <text
          x="210"
          y="229"
          textAnchor="middle"
          fontFamily="Helvetica, Arial, sans-serif"
          fontSize="11"
          fill="#A1A1A6"
        >
          Your cake stand
        </text>
      )}

      {/* -------------------------
          Individual sponge layers
          ------------------------- */}

      {Array.from({ length: cake.layers }, (_, index) => {
        const layerTop = CAKE_BASE - (index + 1) * LAYER_HEIGHT;

        const layerBottom = CAKE_BASE - index * LAYER_HEIGHT;

        return (
          <g
            key={`sponge-${index}`}
            className={animated ? "cake-layer-placement" : undefined}
          >
            <path
              d={cylinderPath(layerTop, layerBottom)}
              fill={`url(#${spongeId})`}
              stroke={sponge.shadow}
              strokeOpacity=".35"
            />

            <ellipse
              cx="210"
              cy={layerTop}
              rx="105"
              ry="24"
              fill={sponge.top}
            />

            {/* Small sponge texture */}

            {Array.from({ length: 22 }, (_, i) => (
              <circle
                key={i}
                cx={116 + ((i * 43) % 188)}
                cy={layerTop + 9 + ((i * 13) % 24)}
                r=".9"
                fill={sponge.shadow}
                opacity=".32"
              />
            ))}

            {/* Cream between sponge layers */}

            {index > 0 && (
              <path
                d={`M107 ${layerBottom}
                     C107 ${layerBottom + 30}
                     313 ${layerBottom + 30}
                     313 ${layerBottom}`}
                stroke="#F3E6CF"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </g>
        );
      })}

      {/* -------------------------
          Smooth frosting
          ------------------------- */}

      {hasCake && frosting && (
        <g
          key={`frosting-${cake.frosting}`}
          className={animated ? "cake-frosting-application" : undefined}
        >
          <path
            d={cylinderPath(top, CAKE_BASE, 103, 317)}
            fill={`url(#${frostingId})`}
            stroke={frosting.shadow}
            strokeOpacity=".5"
            strokeWidth=".7"
          />

          <ellipse
            cx="210"
            cy={top}
            rx="107"
            ry="26"
            fill={frosting.top}
            stroke={frosting.shadow}
            strokeOpacity=".35"
          />

          <ellipse
            cx="210"
            cy={top - 2}
            rx="97"
            ry="20"
            fill="#FFFFFF"
            opacity=".15"
          />

          {/* Restrained spatula details */}

          <path
            d={`M108 ${top + 15}
               C108 ${top + 43}
               312 ${top + 43}
               312 ${top + 15}`}
            stroke="#FFFFFF"
            strokeWidth="1.5"
            opacity=".27"
            fill="none"
          />

          <path
            d="
              M108 215
              C108 243 312 243 312 215
            "
            stroke="#FFFFFF"
            strokeWidth="1.5"
            opacity=".27"
            fill="none"
          />
        </g>
      )}

      {/* -------------------------
          Sugar pearl decoration
          ------------------------- */}

      {hasCake && cake.decorations.includes("Sugar pearls") && (
        <g>
          {Array.from({ length: 18 }, (_, i) => {
            const x = 132 + ((i * 37) % 156);

            const y = top + 5 + ((i * 19) % 15);

            return (
              <circle
                key={`top-pearl-${i}`}
                className={animated ? "cake-decoration-appearance" : undefined}
                style={{
                  animationDelay: `${i * 0.025}s`,
                }}
                cx={x}
                cy={y}
                r="2.4"
                fill="#FAF5EB"
                stroke="#CFC6B8"
                strokeWidth=".5"
              />
            );
          })}

          {Array.from({ length: 13 }, (_, i) => (
            <circle
              key={`base-pearl-${i}`}
              className={animated ? "cake-decoration-appearance" : undefined}
              style={{
                animationDelay: `${i * 0.035}s`,
              }}
              cx={121 + i * 14.8}
              cy={221 + 20 * Math.sin((i * Math.PI) / 12)}
              r="3"
              fill="#FAF5EB"
              stroke="#D5CABC"
              strokeWidth=".6"
            />
          ))}
        </g>
      )}

      {/* -------------------------
          Piped cream swirls
          ------------------------- */}

      {hasCake && cake.decorations.includes("Cream piping") && (
        <g>
          {Array.from({ length: 18 }, (_, i) => {
            const angle = (i * 2 * Math.PI) / 18;

            const x = 210 + 96 * Math.cos(angle);

            const y = top + 22 * Math.sin(angle);

            return {
              x,
              y,
              index: i,
            };
          })
            .sort((a, b) => a.y - b.y)
            .map((swirl) => (
              <g
                key={swirl.index}
                transform={`translate(${swirl.x} ${swirl.y})`}
              >
                <g
                  className={
                    animated ? "cake-decoration-appearance" : undefined
                  }
                  style={{
                    animationDelay: `${swirl.index * 0.035}s`,
                  }}
                >
                  <path
                    d="
                        M-8 2
                        Q-11 -4 -4 -6
                        Q-4 -11 1 -10
                        Q7 -8 6 -5
                        Q13 0 7 4
                        Q0 8 -8 2
                        Z
                      "
                    fill="#FBF5E9"
                    stroke="#D9CCB7"
                    strokeWidth=".65"
                  />

                  <path
                    d="
                        M-4 1
                        Q5 3 5 -3
                        Q1 -7 -2 -3
                      "
                    fill="none"
                    stroke="#DFD2BE"
                    strokeWidth="1"
                  />
                </g>
              </g>
            ))}
        </g>
      )}

      {/* -------------------------
          Fresh strawberries
          ------------------------- */}

      {hasCake && cake.decorations.includes("Strawberries") && (
        <g>
          {[
            {
              x: 155,
              y: top + 10,
              angle: -18,
            },
            {
              x: 265,
              y: top + 10,
              angle: 18,
            },
            {
              x: 210,
              y: top + 17,
              angle: 0,
            },
          ].map((berry, index) => (
            <g
              key={index}
              transform={`translate(${berry.x} ${berry.y})
                   rotate(${berry.angle})`}
            >
              <g
                className={animated ? "cake-decoration-appearance" : undefined}
                style={{
                  animationDelay: `${index * 0.14}s`,
                }}
              >
                <path
                  d="
                      M-10 -8
                      Q-13 -20 0 -17
                      Q13 -20 10 -8
                      L3 5
                      Q0 8 -3 5
                      Z
                    "
                  fill="#B97E86"
                  stroke="#A66E76"
                  strokeWidth=".7"
                />

                <path
                  d="
                      M-9 -15
                      L0 -11
                      L8 -17
                      L1 -17
                      L-1 -22
                      Z
                    "
                  fill="#87977D"
                />

                {[
                  [-5, -10],
                  [4, -10],
                  [0, -3],
                  [-5, -4],
                  [3, 1],
                ].map(([x, y], i) => (
                  <ellipse
                    key={i}
                    cx={x}
                    cy={y}
                    rx=".8"
                    ry="1.3"
                    fill="#F2D6C1"
                  />
                ))}

                <path
                  d="M-7 -11 Q-7 -15 -2 -14"
                  fill="none"
                  stroke="#E4BBC0"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>
            </g>
          ))}
        </g>
      )}

      {/* -------------------------
          Birthday candles
          ------------------------- */}

      {hasCake &&
        Array.from({ length: cake.candles }, (_, index) => {
          const position = getCandlePosition(index, cake.candles, cake.layers);

          const lit = litCandles.includes(index);

          const smoking = smokingCandles.includes(index);

          return (
            <g
              key={`candle-${index}`}
              transform={`translate(${position.x} ${position.y})`}
            >
              <g className={animated ? "cake-candle-placement" : undefined}>
                <ellipse cy="0" rx="4.5" ry="2" fill="#000000" opacity=".055" />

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

              {/* Animated flame */}

              {lit && (
                <g transform="translate(0 -39)">
                  <g
                    className={blowing ? "cake-flame--blowing" : "cake-flame"}
                    style={{
                      animationDelay: `${index * 0.04}s`,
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

              {/* Smoke after extinguishing */}

              {smoking && !lit && (
                <g transform="translate(0 -40)">
                  <path
                    className="cake-candle-smoke"
                    d="
                        M0 0
                        Q-10 -12 0 -22
                        Q10 -33 -3 -45
                      "
                    fill="none"
                    stroke="#A9A9AD"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />

                  <path
                    className="cake-candle-smoke cake-candle-smoke--secondary"
                    d="
                        M1 -4
                        Q9 -16 -2 -25
                        Q-10 -37 1 -49
                      "
                    fill="none"
                    stroke="#B9B9BD"
                    strokeWidth=".8"
                    strokeLinecap="round"
                  />
                </g>
              )}
            </g>
          );
        })}
    </svg>
  );
}
