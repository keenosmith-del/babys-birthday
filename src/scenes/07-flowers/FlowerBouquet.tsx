import { flowerPalettes } from "../../content/flowers";

import type { FlowerType } from "../../content/flowers";

interface FlowerBouquetProps {
  flower: FlowerType;
}

const bloomPositions = [
  { x: 52, y: 70, rotation: -12 },
  { x: 85, y: 39, rotation: 5 },
  { x: 119, y: 63, rotation: 14 },
  { x: 68, y: 104, rotation: -7 },
  { x: 108, y: 101, rotation: 9 },
];

interface BloomProps {
  flower: FlowerType;
  color: string;
}

function Bloom({ flower, color }: BloomProps) {
  switch (flower) {
    case "Roses":
      return (
        <>
          <path
            d="
              M0 16
              C-23 11 -30 -9 -15 -15
              Q-3 -29 11 -17
              Q29 -18 28 -1
              Q24 13 0 16
              Z
            "
            fill={color}
          />

          <path
            d="
              M-18 -6
              Q-11 -21 3 -15
              Q19 -18 20 -3
              Q17 12 0 11
              Q-17 7 -18 -6
              Z
            "
            fill="#FFFFFF"
            fillOpacity="0.16"
          />

          <path
            d="
              M-12 -5
              Q1 -18 10 -6
              Q17 5 1 8
              Q-10 4 -4 -4
              Q1 -8 5 -3
            "
            fill="none"
            stroke="#91636D"
            strokeOpacity="0.65"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          <path
            d="M-21 0 Q-10 15 1 14"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.35"
          />
        </>
      );

    case "Tulips":
      return (
        <>
          <path
            d="
              M0 20
              C-19 19 -24 0 -18 -20
              L-7 -10
              L1 -25
              L15 -18
              Q25 5 13 16
              Q8 20 0 20
              Z
            "
            fill={color}
          />

          <path
            d="
              M-7 -10
              Q-13 8 0 20
              Q12 8 1 -25
              Q-4 -18 -7 -10
              Z
            "
            fill="#FFFFFF"
            fillOpacity="0.24"
          />

          <path
            d="M1 -25 Q13 -5 6 12"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1"
            fill="none"
          />
        </>
      );

    case "Carnations":
      return (
        <>
          {/* Ruffled outer petals */}

          <path
            d="
              M-5 17
              Q-14 22 -16 14
              Q-25 18 -25 8
              Q-34 4 -27 -4
              Q-34 -13 -23 -15
              Q-25 -25 -14 -24
              Q-9 -33 -1 -25
              Q7 -34 15 -24
              Q27 -28 26 -17
              Q36 -13 28 -5
              Q35 3 25 8
              Q27 19 16 17
              Q8 25 -5 17
              Z
            "
            fill={color}
          />

          {/* Layered inner petals */}

          <path
            d="
              M-4 12
              Q-12 17 -15 7
              Q-25 7 -19 -3
              Q-26 -12 -14 -13
              Q-12 -23 -3 -16
              Q4 -24 11 -15
              Q24 -19 20 -7
              Q29 1 18 6
              Q19 17 8 12
              Q2 19 -4 12
              Z
            "
            fill="#FFFFFF"
            fillOpacity="0.19"
          />

          <path
            d="
              M-11 2
              Q-16 -5 -6 -8
              Q-3 -16 4 -8
              Q16 -11 12 -1
              Q19 6 7 8
              Q0 15 -5 7
              Q-15 10 -11 2
              Z
            "
            fill="#FFFFFF"
            fillOpacity="0.21"
          />

          <path
            d="
              M-20 -9 Q-10 -4 -13 5
              M-2 -19 Q5 -13 1 -5
              M15 -11 Q8 -4 13 4
              M-7 13 Q-2 6 5 10
            "
            stroke="#A87684"
            strokeOpacity="0.47"
            strokeWidth="0.9"
            strokeLinecap="round"
            fill="none"
          />
        </>
      );
  }
}

export default function FlowerBouquet({ flower }: FlowerBouquetProps) {
  const palette = flowerPalettes[flower];

  return (
    <svg
      className="flower-bouquet-svg"
      viewBox="0 0 180 240"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`A bouquet of ${flower.toLowerCase()}`}
    >
      {/* Ground shadow */}

      <ellipse cx="90" cy="231" rx="36" ry="4" fill="#000000" opacity="0.035" />

      {/* Stems */}

      {bloomPositions.map((position, index) => (
        <path
          key={`stem-${index}`}
          d={`M${position.x} ${position.y}
             Q${position.x} 150 90 216`}
          stroke="#8B9D85"
          strokeWidth="2"
          fill="none"
        />
      ))}

      {/* Leaves */}

      <path
        d="
          M89 171
          Q39 126 50 117
          Q75 131 89 171

          M92 160
          Q139 116 143 127
          Q125 154 92 160

          M76 132
          Q39 89 31 104
          Q45 132 76 132

          M104 128
          Q135 84 147 97
          Q132 123 104 128
        "
        fill="#A3B39D"
      />

      {/* Individual flower heads */}

      {bloomPositions.map((position, index) => (
        <g
          key={`bloom-${index}`}
          transform={`translate(${position.x} ${position.y})
             rotate(${position.rotation})
             scale(${flower === "Carnations" ? 0.88 : 0.92})`}
        >
          <Bloom flower={flower} color={palette[index % palette.length]} />
        </g>
      ))}

      {/* Cream wrapping */}

      <path
        d="
          M31 118
          L90 149
          L149 118
          L110 216
          Q90 225 70 216
          Z
        "
        fill="#EBE1D2"
      />

      <path
        d="
          M31 118
          L110 216
          L90 221
          L70 216
          Z
        "
        fill="#DCCFBD"
      />

      <path
        d="M42 127 L88 175"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        fill="none"
      />

      {/* Dusty rose ribbon */}

      <path
        d="M70 190 Q90 196 110 190"
        stroke="#91636D"
        strokeWidth="4"
        fill="none"
      />

      <path
        d="
          M90 193
          C56 169 62 210 90 193
          C123 169 119 210 90 193

          M90 193 L75 216
          M90 193 L107 215
        "
        stroke="#91636D"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
