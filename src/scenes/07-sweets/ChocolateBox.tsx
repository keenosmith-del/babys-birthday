import { chocolateColors } from "../../content/sweets";

import type { ChocolateType } from "../../content/sweets";

interface ChocolateBoxProps {
  chocolates: readonly ChocolateType[];
  closed?: boolean;
  animated?: boolean;
}

export default function ChocolateBox({
  chocolates,
  closed = false,
  animated = false,
}: ChocolateBoxProps) {
  return (
    <svg
      className="treat-svg"
      viewBox="0 0 300 220"
      role="img"
      aria-label={
        closed
          ? "A ribbon-wrapped chocolate box"
          : "A box of assorted chocolates"
      }
    >
      <ellipse
        cx="150"
        cy="207"
        rx="116"
        ry="5"
        fill="#000000"
        opacity="0.035"
      />

      {/* Box exterior */}

      <rect x="25" y="20" width="250" height="180" rx="9" fill="#DDBFC5" />

      <rect x="36" y="31" width="228" height="158" rx="6" fill="#F1E6D8" />

      {/* Individual chocolates */}

      {Array.from({ length: 9 }, (_, index) => {
        const x = 47 + (index % 3) * 70;

        const y = 41 + Math.floor(index / 3) * 48;

        const chocolate = chocolates[index];

        return (
          <g key={index}>
            <rect x={x} y={y} width="65" height="42" rx="8" fill="#E4D7C7" />

            {chocolate && (
              <g
                key={chocolate}
                className={animated ? "treat-ingredient-drop" : undefined}
              >
                <rect
                  x={x + 6}
                  y={y + 5}
                  width="53"
                  height="32"
                  rx="7"
                  fill={chocolateColors[chocolate]}
                />

                <path
                  d={`
                      M${x + 15} ${y + 15}
                      Q${x + 32} ${y + 6}
                      ${x + 50} ${y + 15}

                      M${x + 15} ${y + 24}
                      Q${x + 32} ${y + 15}
                      ${x + 50} ${y + 24}
                    `}
                  stroke="#FFFFFF"
                  strokeOpacity="0.25"
                  strokeWidth="1.5"
                  fill="none"
                />

                <path
                  d={`
                      M${x + 10} ${y + 9}
                      H${x + 55}
                    `}
                  stroke="#FFFFFF"
                  strokeOpacity="0.13"
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>
        );
      })}

      {/* Closing lid and ribbon */}

      {closed && (
        <g className={animated ? "treat-chocolate-lid" : undefined}>
          <rect
            x="25"
            y="20"
            width="250"
            height="180"
            rx="9"
            fill="#E8D0D5"
            stroke="#D3AFB8"
          />

          <rect
            x="31"
            y="26"
            width="238"
            height="168"
            rx="6"
            fill="none"
            stroke="#F3E3E5"
          />

          <path
            d="M150 21 V199 M26 110 H274"
            stroke="#91636D"
            strokeWidth="11"
            opacity="0.88"
          />

          <path
            d="
              M150 110
              C100 70 104 125 150 110
              C200 70 196 125 150 110

              M150 110 L130 142
              M150 110 L177 138
            "
            stroke="#91636D"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          <circle cx="150" cy="110" r="6" fill="#91636D" />
        </g>
      )}
    </svg>
  );
}
