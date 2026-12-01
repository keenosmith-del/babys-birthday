interface CoupleIllustrationProps {
  together?: boolean;
}

export function CoupleDrawing({ together = false }: CoupleIllustrationProps) {
  return (
    <g
      stroke="#1D1D1F"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {!together ? (
        <>
          {/* Quiet ground shadow */}

          <ellipse
            cx="160"
            cy="213"
            rx="35"
            ry="3"
            fill="#1D1D1F"
            opacity="0.045"
            stroke="none"
          />

          {/* Head */}

          <circle cx="160" cy="66" r="27" />

          {/* Hair */}

          <path d="M142 45 Q158 28 178 45" />

          {/* Eyes */}

          <circle cx="151" cy="62" r="1.7" fill="#1D1D1F" stroke="none" />

          <circle cx="169" cy="62" r="1.7" fill="#1D1D1F" stroke="none" />

          {/* Sad expression */}

          <path d="M151 76 Q160 64 169 76" />

          {/* Body */}

          <path
            d="
              M160 93 V152

              M160 109 L134 142
              M160 109 L186 142

              M160 152 L139 201
              M160 152 L181 201
            "
          />
        </>
      ) : (
        <>
          {/* Shared ground shadow */}

          <ellipse
            cx="160"
            cy="213"
            rx="82"
            ry="4"
            fill="#1D1D1F"
            opacity="0.045"
            stroke="none"
          />

          {/* Him */}

          <g transform="translate(-47 0)">
            <circle cx="160" cy="66" r="27" />

            <path d="M142 45 Q158 28 178 45" />

            <circle cx="151" cy="62" r="1.7" fill="#1D1D1F" stroke="none" />

            <circle cx="169" cy="62" r="1.7" fill="#1D1D1F" stroke="none" />

            <path d="M151 73 Q160 83 169 73" />

            <path
              d="
                M160 93 V152

                M160 109 L136 142

                M160 152 L139 201
                M160 152 L181 201
              "
            />
          </g>

          {/* Her */}

          <g transform="translate(47 0)">
            <circle cx="160" cy="66" r="27" />

            <path
              d="
                M134 89
                Q121 58 133 39
                Q148 17 169 31
                Q190 35 187 89
              "
            />

            <circle cx="151" cy="62" r="1.7" fill="#1D1D1F" stroke="none" />

            <circle cx="169" cy="62" r="1.7" fill="#1D1D1F" stroke="none" />

            <path d="M151 73 Q160 83 169 73" />

            <path
              d="
                M160 93 V152

                M160 109 L184 142

                M160 152 L139 201
                M160 152 L181 201
              "
            />
          </g>

          {/* Holding hands */}

          <path d="M113 109 L160 131 L207 109" />

          {/* A single dusty rose heart */}

          <path
            d="
              M160 26

              C147 12
               136 28
               160 43

              C184 28
               173 12
               160 26
              Z
            "
            fill="#C997A0"
            stroke="none"
          />
        </>
      )}
    </g>
  );
}

export default function CoupleIllustration({
  together = false,
}: CoupleIllustrationProps) {
  return (
    <svg
      className="couple-illustration"
      viewBox="0 0 320 240"
      role="img"
      aria-label={
        together
          ? "Two smiling stick figures holding hands"
          : "A lonely stick figure missing you"
      }
      xmlns="http://www.w3.org/2000/svg"
    >
      <CoupleDrawing together={together} />
    </svg>
  );
}
