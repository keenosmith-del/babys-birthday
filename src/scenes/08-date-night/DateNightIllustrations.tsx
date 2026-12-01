import type { ReactNode } from "react";

import {
  genreDetails,
  onesieColors,
  sockColors,
} from "../../content/dateNight";

import type {
  MovieGenre,
  OnesieType,
  SockType,
  SnackType,
} from "../../content/dateNight";

interface ArtworkProps {
  viewBox: string;
  label: string;
  children: ReactNode;
}

function Artwork({ viewBox, label, children }: ArtworkProps) {
  return (
    <svg
      className="date-artwork"
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

/* Dinner-date table setting */

export function DinnerIllustration() {
  return (
    <Artwork
      viewBox="0 0 320 250"
      label="Dinner with a plated meal, wine and candle"
    >
      {/* Linen table setting */}

      <rect x="16" y="17" width="288" height="214" rx="24" fill="#F5F0E8" />

      <rect
        x="26"
        y="27"
        width="268"
        height="194"
        rx="18"
        fill="none"
        stroke="#E5DDD0"
      />

      {/* Main plate */}

      <g transform="translate(135 128)">
        <circle cy="3" r="78" fill="#000000" opacity="0.035" />

        <circle r="77" fill="#FAFAFA" stroke="#DDDDDA" />

        <circle r="61" fill="#FFFFFF" stroke="#E8E8E5" />

        {/* Main course */}

        <path
          d="
            M-38 22
            Q-50 -4 -23 -30
            Q12 -45 36 -20
            Q48 8 20 31
            Q-10 43 -38 22
            Z
          "
          fill="#AD8874"
          stroke="#94745F"
        />

        <path
          d="
            M-31 12 Q-7 -10 13 -28
            M-23 23 Q3 2 27 -19
            M-8 30 Q15 11 37 -6
          "
          stroke="#795D4C"
          strokeWidth="3"
          strokeOpacity="0.45"
          fill="none"
        />

        {/* Seasonal vegetables */}

        {[
          [-36, -32],
          [-47, -18],
          [-29, -41],
        ].map(([x, y], index) => (
          <ellipse
            key={index}
            cx={x}
            cy={y}
            rx="13"
            ry="6"
            fill="#99AC93"
            transform={`rotate(-32 ${x} ${y})`}
          />
        ))}

        {/* Roasted potatoes */}

        {[
          [30, 23],
          [43, 11],
          [37, 34],
        ].map(([x, y], index) => (
          <rect
            key={index}
            x={x - 6}
            y={y - 7}
            width="12"
            height="14"
            rx="4"
            fill="#D9BF94"
            transform={`rotate(24 ${x} ${y})`}
          />
        ))}

        {/* Herb garnish */}

        <path
          d="
            M-4 -14 Q-18 -37 -12 -43
            M-9 -27 L3 -35
            M-12 -36 L-23 -40
          "
          stroke="#798F76"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Decorative sauce */}

        <path
          d="M-25 43 Q-5 51 15 42"
          stroke="#B39B83"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.6"
          fill="none"
        />
      </g>

      {/* Folded linen napkin */}

      <rect x="34" y="77" width="23" height="100" rx="2" fill="#D9B9BE" />

      <path d="M38 80 V174 M42 80 V174" stroke="#FFFFFF" opacity="0.2" />

      {/* Brushed metal cutlery */}

      <g stroke="#9D9C9E" fill="none" strokeLinecap="round" strokeWidth="2.5">
        <path
          d="
            M45 86 V166
            M38 86 V104
            Q45 114 52 104
            V86
            M45 86 V105
          "
        />

        <path
          d="
            M221 80
            Q207 106 216 124
            H221 V184
          "
        />
      </g>

      {/* Wine glass */}

      <g transform="translate(263 81)">
        <ellipse cy="52" rx="24" ry="6" fill="#FFFFFF" stroke="#CAC9C7" />

        <path d="M0 10 V51" stroke="#B8BBBA" strokeWidth="2" />

        <path
          d="
            M-25 -42 H25
            Q32 -10 18 4
            Q0 20 -18 4
            Q-32 -10 -25 -42
            Z
          "
          fill="#FFFFFF"
          fillOpacity="0.6"
          stroke="#C6C9C7"
        />

        <path
          d="
            M-25 -18
            Q0 -12 25 -18
            Q26 10 0 12
            Q-26 10 -25 -18
            Z
          "
          fill="#95616A"
          opacity="0.87"
        />

        <ellipse cy="-18" rx="25" ry="4" fill="#AB7B83" />

        <path
          d="M-18 -33 Q-23 -13 -14 -3"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Side salad */}

      <g transform="translate(258 181)">
        <circle r="27" fill="#FFFFFF" stroke="#DDDCD7" />

        {[
          [-11, -6],
          [10, -7],
          [-3, 9],
          [7, 12],
          [-12, 10],
        ].map(([x, y], index) => (
          <ellipse
            key={index}
            cx={x}
            cy={y}
            rx="11"
            ry="7"
            fill={index % 2 ? "#94A88D" : "#A2B39B"}
            transform={`rotate(38 ${x} ${y})`}
          />
        ))}

        <circle cx="-8" cy="-5" r="5" fill="#BA8387" />

        <circle cx="9" cy="8" r="5" fill="#BA8387" />
      </g>

      {/* Small candle */}

      <g transform="translate(63 44)">
        <ellipse cy="19" rx="15" ry="5" fill="#DCCDC0" />

        <rect x="-11" y="-2" width="22" height="20" rx="4" fill="#E4D5BD" />

        <ellipse cy="-2" rx="11" ry="4" fill="#F1E6D1" />

        <path
          d="
            M0 -3
            C-10 -10 3 -22 2 -22
            Q12 -9 0 -3
            Z
          "
          fill="#CBA56F"
        />

        <path
          d="
            M0 -5
            Q-4 -9 1 -14
            Q5 -8 0 -5
            Z
          "
          fill="#F5E4BF"
        />
      </g>
    </Artwork>
  );
}

/* Movie genre symbols */

interface GenreDrawingProps {
  genre: MovieGenre;
}

export function GenreSymbol({ genre }: GenreDrawingProps) {
  const { accent } = genreDetails[genre];

  switch (genre) {
    case "Romance":
      return (
        <path
          d="
            M37.5 40
            C15 19 5 45 37.5 70
            C70 45 60 19 37.5 40
            Z
          "
          fill={accent}
        />
      );

    case "Comedy":
      return (
        <g fill={accent}>
          <circle cx="26" cy="33" r="3" />

          <circle cx="49" cy="33" r="3" />

          <path
            d="
              M17 44
              Q37.5 63 58 44
              Q55 75 37.5 75
              Q20 75 17 44
              Z
            "
          />
        </g>
      );

    case "Horror":
      return (
        <>
          <path
            d="
              M38 20
              Q12 20 12 52
              V75
              L25 66
              L38 75
              L51 66
              L63 75
              V52
              Q63 20 38 20
              Z
            "
            fill={accent}
          />

          <ellipse cx="28" cy="43" rx="4" ry="6" fill="#49484C" />

          <ellipse cx="47" cy="43" rx="4" ry="6" fill="#49484C" />
        </>
      );

    case "Animation":
      return (
        <>
          {[0, 72, 144, 216, 288].map((angle) => (
            <ellipse
              key={angle}
              cx="37.5"
              cy="35"
              rx="10"
              ry="17"
              transform={`rotate(${angle} 37.5 51)`}
              fill={accent}
            />
          ))}

          <circle cx="37.5" cy="51" r="9" fill="#EEE3CC" />
        </>
      );

    case "Thriller":
      return (
        <>
          <path
            d="
              M8 52
              Q37.5 18 67 52
              Q37.5 86 8 52
              Z
            "
            fill="#E9EDF0"
          />

          <circle cx="37.5" cy="52" r="13" fill={accent} />

          <circle cx="37.5" cy="52" r="5" fill="#303032" />
        </>
      );

    case "Adventure":
      return (
        <>
          <path
            d="
              M3 75
              L28 28
              L44 53
              L55 39
              L72 75
              Z
            "
            fill={accent}
          />

          <path
            d="
              M19 45
              L28 28
              L38 45
              L28 40
              Z
            "
            fill="#F5EFE5"
          />
        </>
      );
  }
}

export function GenrePoster({ genre }: GenreDrawingProps) {
  return (
    <Artwork viewBox="0 0 75 100" label={`${genre} movie poster`}>
      <rect
        width="75"
        height="100"
        rx="5"
        fill={genreDetails[genre].background}
      />

      <GenreSymbol genre={genre} />

      <path
        d="M18 86 H57"
        stroke="#FFFFFF"
        strokeOpacity="0.4"
        strokeLinecap="round"
      />
    </Artwork>
  );
}

/*
 * Television drawing.
 *
 * Native coordinate system: 220 × 160.
 */

interface TelevisionProps {
  genre?: MovieGenre;
}

export function TelevisionDrawing({ genre }: TelevisionProps) {
  return (
    <g>
      <rect x="9" y="13" width="202" height="120" rx="7" fill="#303032" />

      <rect
        x="16"
        y="20"
        width="188"
        height="106"
        rx="3"
        fill={genre ? genreDetails[genre].background : "#E8E5E0"}
      />

      {genre ? (
        <g transform="translate(72.5 23) scale(1)">
          <GenreSymbol genre={genre} />
        </g>
      ) : (
        <>
          <circle cx="158" cy="47" r="16" fill="#D5C0A1" />

          <path
            d="
              M16 110
              L66 51
              L115 105
              L151 76
              L204 112
              V126 H16
              Z
            "
            fill="#B4BDB1"
          />

          <path
            d="
              M16 118
              L53 95
              L87 114
              L118 90
              L172 126
              H16
              Z
            "
            fill="#8F9C8D"
          />
        </>
      )}

      <rect x="103" y="133" width="14" height="17" rx="2" fill="#555557" />

      <rect x="72" y="149" width="76" height="6" rx="3" fill="#555557" />
    </g>
  );
}

/*
 * Snack drawings.
 *
 * Native coordinate system: 100 × 100.
 */

interface SnackDrawingProps {
  snack: SnackType;
}

export function SnackDrawing({ snack }: SnackDrawingProps) {
  switch (snack) {
    case "Popcorn":
      return (
        <>
          {[
            [25, 28],
            [43, 20],
            [60, 25],
            [77, 28],
            [35, 11],
            [65, 12],
            [50, 35],
          ].map(([x, y], index) => (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="12"
              fill="#F1E4CB"
              stroke="#E0CFAC"
              strokeWidth="0.7"
            />
          ))}

          <path d="M16 31 H84 L74 94 H26Z" fill="#CFA5AC" />

          <path
            d="
              M34 32 L39 92
              M66 32 L61 92
            "
            stroke="#F0DBDF"
            strokeWidth="10"
          />

          <path d="M16 31 H84" stroke="#B98D96" strokeWidth="2" />
        </>
      );

    case "Chips":
      return (
        <>
          <path
            d="
              M23 14
              Q50 19 77 14
              L83 87
              Q50 83 17 87
              Z
            "
            fill="#D4BD99"
            stroke="#BDA68B"
          />

          <path
            d="
              M23 21 H77
              M19 80 H81
            "
            stroke="#BDA68B"
            strokeWidth="2"
          />

          <ellipse cx="50" cy="50" rx="23" ry="16" fill="#EEE0C5" />

          <path
            d="
              M34 49 Q46 36 57 47
              Q68 59 53 62
              Q36 62 34 49
              Z
            "
            fill="#CEAE79"
          />

          <path
            d="M39 49 Q50 43 58 52"
            stroke="#F5E3BC"
            strokeWidth="2"
            fill="none"
          />
        </>
      );

    case "Chocolates":
      return (
        <>
          <rect
            x="16"
            y="27"
            width="68"
            height="58"
            rx="5"
            fill="#98735E"
            stroke="#806354"
          />

          {[0, 1, 2].map((column) =>
            [0, 1].map((row) => (
              <rect
                key={`${column}-${row}`}
                x={20 + column * 21}
                y={31 + row * 26}
                width="19"
                height="24"
                rx="3"
                fill="#A9826A"
                stroke="#806354"
                strokeWidth="0.6"
              />
            )),
          )}

          <path
            d="
              M16 27
              L38 14
              L85 19
              L84 39
              L66 28
              Z
            "
            fill="#D5C0C4"
          />
        </>
      );

    case "Sweets":
      return (
        <>
          {[
            [28, 39, -30, "#C99BA8"],
            [68, 32, 20, "#B4C3B1"],
            [48, 72, -10, "#D8C4A0"],
          ].map(([x, y, angle, color], index) => (
            <g key={index} transform={`translate(${x} ${y}) rotate(${angle})`}>
              <path
                d="
                  M-13 -6
                  L-27 -15
                  L-24 0
                  L-27 15
                  L-13 6
                  Z
                  M13 -6
                  L27 -15
                  L24 0
                  L27 15
                  L13 6
                  Z
                "
                fill={String(color)}
                opacity="0.7"
              />

              <rect
                x="-15"
                y="-11"
                width="30"
                height="22"
                rx="10"
                fill={String(color)}
              />

              <path
                d="M-9 -4 H7"
                stroke="#FFFFFF"
                opacity="0.3"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          ))}
        </>
      );

    case "Ice cream":
      return (
        <>
          <path d="M28 43 H72 L50 97Z" fill="#D8BF98" stroke="#C2A57E" />

          <path
            d="
              M33 49 L60 73
              M42 45 L65 62
              M68 48 L43 78
              M58 46 L37 62
              M55 86 L44 76
            "
            stroke="#BBA17E"
            strokeOpacity="0.55"
            fill="none"
          />

          <path
            d="
              M24 45
              Q14 36 26 28
              Q19 8 47 9
              Q74 3 79 29
              Q91 40 76 48
              Z
            "
            fill="#DCC4CD"
          />

          <path
            d="M30 25 Q41 12 55 19"
            stroke="#FFFFFF"
            strokeOpacity="0.4"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </>
      );

    case "Fruit":
      return (
        <>
          <ellipse
            cx="50"
            cy="62"
            rx="43"
            ry="32"
            fill="#F3F1ED"
            stroke="#E2DED7"
          />

          <circle cx="30" cy="57" r="16" fill="#C8A0A6" />

          <circle cx="67" cy="52" r="17" fill="#D8BE92" />

          <circle cx="50" cy="75" r="17" fill="#A5B69E" />

          <path
            d="
              M30 41 Q29 31 38 29
              M67 35 Q68 25 76 24
              M50 58 Q49 48 57 46
            "
            stroke="#879A80"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          <path d="M28 39 Q10 30 16 25 Q27 25 28 39Z" fill="#A3B29C" />
        </>
      );
  }
}

export function SnackIllustration({ snack }: SnackDrawingProps) {
  return (
    <Artwork viewBox="0 0 100 100" label={snack}>
      <SnackDrawing snack={snack} />
    </Artwork>
  );
}

/* Movie-night selection illustration */

export function MovieIllustration() {
  return (
    <Artwork
      viewBox="0 0 320 250"
      label="A television with popcorn and a cosy blanket"
    >
      <ellipse
        cx="160"
        cy="223"
        rx="130"
        ry="7"
        fill="#000000"
        opacity="0.035"
      />

      {/* Television */}

      <g transform="translate(21 19) scale(1.16)">
        <TelevisionDrawing />
      </g>

      {/* Folded blanket */}

      <g transform="translate(27 181)">
        <rect width="156" height="33" rx="8" fill="#D6DCD2" stroke="#BBC6B6" />

        <path
          d="M12 10 H143 M12 20 H143"
          stroke="#FFFFFF"
          strokeOpacity="0.38"
        />

        <path d="M18 1 V32 M27 1 V32" stroke="#B6C0B0" strokeOpacity="0.6" />
      </g>

      {/* Popcorn */}

      <g transform="translate(220 129) scale(.94)">
        <SnackDrawing snack="Popcorn" />
      </g>

      {/* Small chocolate bar */}

      <g transform="translate(177 182) scale(.44)">
        <SnackDrawing snack="Chocolates" />
      </g>
    </Artwork>
  );
}

/*
 * Snack tray.
 *
 * Native coordinate system: 320 × 190.
 */

interface SnackTrayProps {
  snacks: readonly SnackType[];
  animated?: boolean;
}

export function SnackTrayDrawing({ snacks, animated = false }: SnackTrayProps) {
  return (
    <g>
      <ellipse
        cx="160"
        cy="179"
        rx="140"
        ry="5"
        fill="#000000"
        opacity="0.035"
      />

      <rect
        x="12"
        y="8"
        width="296"
        height="162"
        rx="20"
        fill="#E8DED0"
        stroke="#D9CFC0"
      />

      <rect x="22" y="18" width="276" height="142" rx="13" fill="#F5F1EB" />

      <path
        d="M8 65 V112 M312 65 V112"
        stroke="#CABCA9"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {snacks.map((snack, index) => {
        const count = snacks.length;

        const columns = Math.min(count, 3);

        const rows = count > 3 ? 2 : 1;

        const row = Math.floor(index / 3);

        const column = index % 3;

        const rowCount = Math.min(3, count - row * 3);

        const scale = rows === 1 ? 0.92 : 0.66;

        const spacing = columns === 1 ? 0 : 91;

        const x =
          160 -
          ((rowCount - 1) * spacing) / 2 +
          column * spacing -
          (100 * scale) / 2;

        const y = rows === 1 ? 38 : 17 + row * 73;

        return (
          <g key={snack} transform={`translate(${x} ${y}) scale(${scale})`}>
            <g className={animated ? "date-snack-enter" : undefined}>
              <SnackDrawing snack={snack} />
            </g>
          </g>
        );
      })}
    </g>
  );
}

export function SnackTray({ snacks, animated }: SnackTrayProps) {
  return (
    <Artwork viewBox="0 0 320 190" label="Your selected movie snacks">
      <SnackTrayDrawing snacks={snacks} animated={animated} />
    </Artwork>
  );
}

/*
 * Soft animal onesies.
 *
 * Native coordinate system: 160 × 230.
 */

interface OnesieDrawingProps {
  onesie: OnesieType;
}

export function OnesieDrawing({ onesie }: OnesieDrawingProps) {
  const color = onesieColors[onesie];

  const panda = onesie === "Panda";

  const bunny = onesie === "Bunny";

  return (
    <g>
      {/* Hood ears */}

      {bunny ? (
        <>
          <ellipse
            cx="60"
            cy="30"
            rx="9"
            ry="25"
            fill={color}
            transform="rotate(-12 60 30)"
          />

          <ellipse
            cx="99"
            cy="30"
            rx="9"
            ry="25"
            fill={color}
            transform="rotate(12 99 30)"
          />

          <ellipse
            cx="60"
            cy="29"
            rx="4"
            ry="17"
            fill="#CEA9B4"
            transform="rotate(-12 60 29)"
          />

          <ellipse
            cx="99"
            cy="29"
            rx="4"
            ry="17"
            fill="#CEA9B4"
            transform="rotate(12 99 29)"
          />
        </>
      ) : (
        <>
          <circle cx="48" cy="43" r="14" fill={panda ? "#555458" : color} />

          <circle cx="112" cy="43" r="14" fill={panda ? "#555458" : color} />

          <circle cx="48" cy="43" r="7" fill="#FFFFFF" opacity="0.18" />

          <circle cx="112" cy="43" r="7" fill="#FFFFFF" opacity="0.18" />
        </>
      )}

      {/* Ground shadow */}

      <ellipse cx="80" cy="224" rx="39" ry="3" fill="#000000" opacity="0.035" />

      {/* Main garment */}

      <path
        d="
          M51 81
          Q42 88 22 131
          L38 142
          L54 115
          L49 208
          Q61 216 74 209
          L80 160
          L86 209
          Q99 216 111 208
          L106 115
          L122 142
          L138 131
          Q118 88 109 81
          Z
        "
        fill={color}
        stroke="#000000"
        strokeOpacity="0.06"
      />

      {/* Panda sleeves and legs */}

      {panda && (
        <g fill="#555458">
          <path
            d="
              M51 81
              Q42 88 22 131
              L38 142
              L55 115
              L59 92
              Z
            "
          />

          <path
            d="
              M109 81
              Q118 88 138 131
              L122 142
              L105 115
              L101 92
              Z
            "
          />

          <path
            d="
              M51 176 H75
              L74 209
              Q61 216 49 208
              Z
              M85 176 H109
              L111 208
              Q99 216 86 209
              Z
            "
          />
        </g>
      )}

      {/* Soft hood */}

      <ellipse
        cx="80"
        cy="64"
        rx="37"
        ry="35"
        fill={color}
        stroke="#000000"
        strokeOpacity="0.05"
      />

      <ellipse cx="80" cy="67" rx="25" ry="25" fill="#FFFFFF" opacity="0.55" />

      <path
        d="M58 75 Q80 96 102 75"
        stroke="#000000"
        strokeOpacity="0.05"
        strokeWidth="2"
        fill="none"
      />

      {/* Soft belly panel */}

      <ellipse cx="80" cy="135" rx="25" ry="36" fill="#FFFFFF" opacity="0.27" />

      {/* Zipper */}

      <path
        d="M80 89 V171"
        stroke="#000000"
        strokeOpacity="0.14"
        strokeWidth="1.3"
      />

      <circle cx="80" cy="99" r="2" fill="#8D8988" />

      {/* Sleeve and ankle cuffs */}

      <path
        d="
          M25 127 L40 138
          M120 138 L135 127
          M51 199 Q61 204 75 201
          M85 201 Q99 204 109 199
        "
        stroke="#000000"
        strokeOpacity="0.08"
        strokeWidth="2"
        fill="none"
      />
    </g>
  );
}

export function OnesieIllustration({ onesie }: OnesieDrawingProps) {
  return (
    <Artwork viewBox="0 0 160 230" label={`${onesie} onesie`}>
      <OnesieDrawing onesie={onesie} />
    </Artwork>
  );
}

/*
 * Cosy knitted socks.
 *
 * Native coordinate system: 150 × 160.
 */

interface SocksDrawingProps {
  socks: SockType;
}

export function SocksDrawing({ socks }: SocksDrawingProps) {
  const color = sockColors[socks];

  return (
    <g>
      {[0, 1].map((index) => (
        <g
          key={index}
          transform={`translate(${index * 39} ${index * 13})
             rotate(${index === 0 ? -10 : 7} 55 70)`}
        >
          {/* Knitted sock body */}

          <path
            d="
              M30 14 H68
              V86
              Q68 95 81 102
              Q94 114 83 125
              Q76 132 61 126
              L30 111
              Q20 106 22 91
              L30 71
              Z
            "
            fill={color}
            stroke="#000000"
            strokeOpacity="0.07"
          />

          {/* Ribbed cuff */}

          <rect
            x="28"
            y="14"
            width="42"
            height="23"
            rx="4"
            fill={color}
            stroke="#000000"
            strokeOpacity="0.08"
          />

          {[33, 39, 45, 51, 57, 63].map((x) => (
            <path
              key={x}
              d={`M${x} 17 V34`}
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeOpacity="0.3"
            />
          ))}

          {/* Soft heel and toe seams */}

          <path
            d="
              M25 88
              Q48 87 50 121
              M65 102
              Q63 117 76 129
            "
            stroke="#000000"
            strokeOpacity="0.075"
            fill="none"
          />

          {/* Fine knit markings */}

          <path
            d="
              M37 45 V78
              M45 45 V81
              M53 45 V85
              M61 45 V88
            "
            stroke="#FFFFFF"
            strokeOpacity="0.12"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

export function SocksIllustration({ socks }: SocksDrawingProps) {
  return (
    <Artwork viewBox="0 0 150 160" label={`${socks} cosy socks`}>
      <SocksDrawing socks={socks} />
    </Artwork>
  );
}
