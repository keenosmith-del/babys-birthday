interface StrawberryPlateProps {
  berries: number;
  cream: boolean;
  animated?: boolean;
}

const positions = [
  [82, 92, -22],
  [130, 76, 12],
  [107, 144, -8],
  [174, 132, 24],
  [197, 78, -12],
  [69, 137, 12],
] as const;

const seeds = [
  [-10, -5],
  [0, -3],
  [10, -5],
  [-6, 6],
  [6, 6],
  [0, 16],
] as const;

export default function StrawberryPlate({
  berries,
  cream,
  animated = false,
}: StrawberryPlateProps) {
  return (
    <svg
      className="treat-svg"
      viewBox="0 0 300 220"
      role="img"
      aria-label="A plate of strawberries and whipped cream"
    >
      <ellipse
        cx="150"
        cy="205"
        rx="112"
        ry="5"
        fill="#000000"
        opacity="0.035"
      />

      {/* Ceramic plate */}

      <ellipse
        cx="150"
        cy="130"
        rx="125"
        ry="72"
        fill="#F5F5F7"
        stroke="#E8E8ED"
      />

      <ellipse
        cx="150"
        cy="127"
        rx="110"
        ry="56"
        fill="#FFFFFF"
        stroke="#E8E8ED"
        strokeWidth="0.7"
      />

      {/* Strawberries */}

      {positions.slice(0, berries).map(([x, y, rotation], index) => (
        <g
          key={index}
          transform={`translate(${x} ${y})
               rotate(${rotation})`}
        >
          <g className={animated ? "treat-ingredient-drop" : undefined}>
            <path
              d="
                  M0 26
                  C-9 18 -24 0 -22 -10
                  Q-19 -23 0 -15
                  Q19 -23 22 -10
                  C24 0 9 18 0 26
                  Z
                "
              fill={index % 2 ? "#C48B94" : "#BC7F88"}
            />

            <path
              d="
                  M0 -13
                  L-15 -22
                  L-5 -22
                  L0 -29
                  L5 -22
                  L15 -22
                  Z
                "
              fill="#8EA08A"
            />

            {seeds.map(([sx, sy], seedIndex) => (
              <ellipse
                key={seedIndex}
                cx={sx}
                cy={sy}
                rx="1"
                ry="2"
                fill="#E8C5A5"
              />
            ))}

            <path
              d="M-15 -5 Q-19 4 -10 13"
              stroke="#FFFFFF"
              strokeOpacity="0.18"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </g>
      ))}

      {/* Layered whipped cream */}

      {cream && (
        <g
          transform="translate(221 139)"
          fill="#FAF6ED"
          stroke="#E6DED0"
          strokeWidth="0.8"
        >
          <ellipse
            className={animated ? "treat-cream-layer" : undefined}
            cy="18"
            rx="29"
            ry="12"
          />

          <ellipse
            className={
              animated ? "treat-cream-layer treat-cream-layer--2" : undefined
            }
            cy="10"
            rx="24"
            ry="12"
          />

          <ellipse
            className={
              animated ? "treat-cream-layer treat-cream-layer--3" : undefined
            }
            cy="0"
            rx="19"
            ry="11"
          />

          <path
            className={
              animated ? "treat-cream-layer treat-cream-layer--4" : undefined
            }
            d="
              M-11 -5
              Q-8 -15 6 -15
              Q15 -23 7 -28
              Q5 -18 -4 -16
              Q-13 -12 -11 -5
              Z
            "
          />
        </g>
      )}
    </svg>
  );
}
