import { useId } from "react";

import { teaColors } from "../../content/bubbleTea";

import type { TeaFlavour, TeaTopping, IceLevel } from "../../content/bubbleTea";

interface BubbleTeaCupProps {
  flavour: TeaFlavour | null;
  topping: TeaTopping | null;
  ice: IceLevel | null;
  finished?: boolean;
  animated?: boolean;
}

const icePositions = [
  [65, 95, 12],
  [103, 102, -15],
  [145, 93, 20],
  [128, 133, 8],
  [77, 141, -10],
] as const;

const pearls = Array.from({ length: 30 }, (_, index) => ({
  x: 57 + ((index * 37) % 106),

  y: 204 + ((index * 23) % 49),
}));

export default function BubbleTeaCup({
  flavour,
  topping,
  ice,
  finished = false,
  animated = false,
}: BubbleTeaCupProps) {
  const clip = `${useId()}-tea`;

  return (
    <svg
      className="treat-svg"
      viewBox="0 0 220 280"
      role="img"
      aria-label={flavour ? `${flavour} bubble tea` : "An empty bubble tea cup"}
    >
      <defs>
        <clipPath id={clip}>
          <path
            d="
              M42 70
              H178
              L162 249
              Q110 265 58 249
              Z
            "
          />
        </clipPath>
      </defs>

      {/* Ground shadow */}

      <ellipse cx="110" cy="263" rx="58" ry="5" fill="#000000" opacity="0.04" />

      {/* Transparent cup */}

      <path
        d="
          M42 70
          H178
          L162 249
          Q110 265 58 249
          Z
        "
        fill="#F5F5F7"
        fillOpacity="0.6"
        stroke="#D1D1D6"
      />

      <g clipPath={`url(#${clip})`}>
        {/* Tea */}

        {flavour && (
          <g key={flavour} className={animated ? "tea-liquid" : undefined}>
            <rect
              x="40"
              y="85"
              width="140"
              height="180"
              fill={teaColors[flavour]}
            />

            <path
              d="M40 85 Q75 78 110 85 T180 85"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="3"
              fill="none"
            />

            {flavour === "Brown sugar" && (
              <path
                d="
                  M51 86
                  Q63 146 58 197
                  Q78 138 71 85

                  M157 86
                  Q144 141 156 196
                  Q168 135 170 85
                "
                fill="#96775D"
                opacity="0.25"
              />
            )}
          </g>
        )}

        {/* Toppings */}

        {topping && (
          <g key={topping}>
            {pearls.map((point, index) => (
              <g key={index} transform={`translate(${point.x} ${point.y})`}>
                <g
                  className={animated ? "tea-pearl" : undefined}
                  style={
                    animated
                      ? {
                          animationDelay: `${index * 15}ms`,
                        }
                      : undefined
                  }
                >
                  {topping === "Jelly" ? (
                    <rect
                      x="-5"
                      y="-4"
                      width="10"
                      height="8"
                      rx="2"
                      fill="#EAE2CC"
                      stroke="#C3B8A1"
                      strokeWidth="0.4"
                    />
                  ) : (
                    <>
                      <circle
                        r="6.5"
                        fill={
                          topping === "Tapioca pearls" ? "#625044" : "#CD9C88"
                        }
                      />

                      <circle
                        cx="-2"
                        cy="-2"
                        r="1.6"
                        fill="#FFFFFF"
                        opacity="0.18"
                      />
                    </>
                  )}
                </g>
              </g>
            ))}
          </g>
        )}

        {/* Ice cubes */}

        {ice && ice !== "No ice" && (
          <g key={ice}>
            {icePositions
              .slice(0, ice === "Less ice" ? 2 : 5)
              .map(([x, y, rotation], index) => (
                <g
                  key={index}
                  transform={`translate(${x} ${y})
                     rotate(${rotation})`}
                >
                  <g
                    className={animated ? "tea-ice" : undefined}
                    style={
                      animated
                        ? {
                            animationDelay: `${index * 65}ms`,
                          }
                        : undefined
                    }
                  >
                    <rect
                      width="22"
                      height="24"
                      rx="4"
                      fill="#FFFFFF"
                      fillOpacity="0.32"
                      stroke="#FFFFFF"
                      strokeOpacity="0.65"
                    />

                    <path
                      d="M4 17 V5 H17"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeOpacity="0.5"
                    />
                  </g>
                </g>
              ))}
          </g>
        )}

        {/* Cup reflection */}

        <path
          d="M62 91 L78 231"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeOpacity="0.3"
          strokeLinecap="round"
        />
      </g>

      {/* Lid and straw */}

      {finished && (
        <>
          <g className={animated ? "tea-lid" : undefined}>
            <rect
              x="35"
              y="59"
              width="150"
              height="16"
              rx="5"
              fill="#F5F5F7"
              stroke="#D1D1D6"
            />

            <path d="M42 64 H178" stroke="#FFFFFF" strokeWidth="2" />
          </g>

          <g className={animated ? "tea-straw" : undefined}>
            <path
              d="M136 18 L132 59"
              stroke="#BBAA99"
              strokeWidth="13"
              strokeLinecap="round"
            />

            <path
              d="M134 18 L130 58"
              stroke="#E5D9CA"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </>
      )}

      {/* Minimal cup label */}

      <rect
        x="74"
        y="139"
        width="72"
        height="38"
        rx="6"
        fill="#FFFFFF"
        fillOpacity="0.8"
      />

      <text
        x="110"
        y="155"
        textAnchor="middle"
        fontSize="10"
        letterSpacing="2"
        fontFamily="Helvetica, Arial, sans-serif"
        fill="#59473C"
      >
        for
      </text>

      <text
        x="110"
        y="168"
        textAnchor="middle"
        fontSize="10"
        letterSpacing="2"
        fontFamily="Helvetica, Arial, sans-serif"
        fill="#59473C"
      >
        Jillian♥
      </text>
    </svg>
  );
}
