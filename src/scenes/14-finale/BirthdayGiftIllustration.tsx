interface BirthdayGiftIllustrationProps {
  walking?: boolean;
}

export default function BirthdayGiftIllustration({
  walking = false,
}: BirthdayGiftIllustrationProps) {
  return (
    <svg
      className="birthday-final-gift-svg"
      viewBox="0 0 220 260"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="A smiling stick figure wrapped in a dusty rose gift ribbon"
    >
      {/* Quiet ground shadow */}

      <ellipse cx="110" cy="235" rx="35" ry="3" fill="#1D1D1F" opacity=".045" />

      {/* Established stick-figure artwork */}

      <g transform="translate(-50 18)">
        <g className={walking ? "finale-character-walking" : undefined}>
          <g
            stroke="#1D1D1F"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            {/* Original head and hair */}

            <circle cx="160" cy="66" r="27" />

            <path d="M142 45 Q158 28 178 45" />

            {/* Original eyes */}

            <circle cx="151" cy="62" r="1.7" fill="#1D1D1F" stroke="none" />

            <circle cx="169" cy="62" r="1.7" fill="#1D1D1F" stroke="none" />

            {/* Happy expression */}

            <path d="M151 73 Q160 83 169 73" />

            {/* Body and arms */}

            <path
              d="
                M160 93 V152

                M160 109 L134 142
                M160 109 L186 142
              "
            />

            {/* Walking legs */}

            <g transform="translate(160 152)">
              <path
                className={
                  walking
                    ? "finale-walking-leg finale-walking-leg--left"
                    : undefined
                }
                d="M0 0 L-21 49"
              />

              <path
                className={
                  walking
                    ? "finale-walking-leg finale-walking-leg--right"
                    : undefined
                }
                d="M0 0 L21 49"
              />
            </g>
          </g>

          {/* Ribbon wrapping around the body */}

          <g transform="translate(50 -18)">
            <path
              d="
                M88 125
                Q124 136 134 146
                Q110 155 91 165
              "
              stroke="#B98E98"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
            />

            <path
              d="
                M88 125
                Q124 136 134 146
                Q110 155 91 165
              "
              stroke="#DAB6C0"
              strokeWidth="8.5"
              strokeLinecap="round"
              fill="none"
            />

            <path
              d="
                M89 123
                Q122 135 132 145
              "
              stroke="#F1DDE2"
              strokeWidth="1.2"
              opacity=".7"
              fill="none"
            />

            {/* The bow tied around his body */}

            <g transform="translate(111 143)">
              <g className={walking ? "finale-ribbon-bounce" : undefined}>
                {/* Ribbon tails */}

                <path
                  d="
                    M-3 3
                    L-14 29
                    L-5 22
                    L0 28
                    L3 4
                    Z
                  "
                  fill="#DAB6C0"
                  stroke="#B98E98"
                  strokeWidth=".9"
                />

                <path
                  d="
                    M3 3
                    L15 27
                    L15 18
                    L23 22
                    L4 3
                    Z
                  "
                  fill="#DAB6C0"
                  stroke="#B98E98"
                  strokeWidth=".9"
                />

                {/* Left bow loop */}

                <path
                  d="
                    M-3 0
                    C-16 -16
                    -29 -13
                    -25 -2

                    C-20 8
                    -11 5
                    -3 3
                    Z
                  "
                  fill="#DAB6C0"
                  stroke="#B98E98"
                  strokeWidth=".9"
                />

                {/* Right bow loop */}

                <path
                  d="
                    M3 0
                    C16 -16
                    29 -13
                    25 -2

                    C20 8
                    11 5
                    3 3
                    Z
                  "
                  fill="#DAB6C0"
                  stroke="#B98E98"
                  strokeWidth=".9"
                />

                {/* Small ribbon creases */}

                <path
                  d="
                    M-5 1 Q-13 -4 -19 -5
                    M5 1 Q13 -4 19 -5
                  "
                  stroke="#B98E98"
                  strokeWidth="1"
                  strokeLinecap="round"
                  fill="none"
                  opacity=".65"
                />

                {/* Central ribbon knot */}

                <rect
                  x="-4.5"
                  y="-4"
                  width="9"
                  height="11"
                  rx="3"
                  fill="#C997A0"
                  stroke="#B98E98"
                  strokeWidth=".7"
                />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
