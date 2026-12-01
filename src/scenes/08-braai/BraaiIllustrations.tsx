import { useId } from "react";

import { motion, useReducedMotion } from "motion/react";

import { braaiPlatePositions } from "../../content/braai";

import type { BraaiFood, BraaiResponse } from "../../content/braai";

/* ---------------------------------
 * Individual food illustrations
 * --------------------------------- */

interface FoodDrawingProps {
  food: BraaiFood;
  serving?: boolean;
}

export function FoodDrawing({ food, serving = false }: FoodDrawingProps) {
  const id = useId();
  const gradientId = `${id}-food`;

  switch (food) {
    case "Boerewors":
      return (
        <g transform="scale(1 .65)">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#BA8A6F" />
              <stop offset="48%" stopColor="#92634A" />
              <stop offset="100%" stopColor="#654535" />
            </linearGradient>
          </defs>

          {/* Continuous traditional coil */}

          <path
            d="
              M-48 15
              C-72 -29 -28 -64 17 -56
              C64 -48 69 -3 42 29
              C12 61 -34 47 -40 17
              C-47 -11 -17 -36 11 -26
              C37 -17 33 15 14 21
              C-4 28 -18 12 -9 0
            "
            stroke="#543C2E"
            strokeWidth="16"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="
              M-48 15
              C-72 -29 -28 -64 17 -56
              C64 -48 69 -3 42 29
              C12 61 -34 47 -40 17
              C-47 -11 -17 -36 11 -26
              C37 -17 33 15 14 21
              C-4 28 -18 12 -9 0
            "
            stroke={`url(#${gradientId})`}
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />

          {/* Dark grill marks */}

          <path
            d="
              M-56 -6 L-45 -10
              M-33 -46 L-28 -35
              M17 -56 L15 -45
              M54 -23 L43 -18
              M45 24 L35 17
              M7 48 L6 38
              M-31 30 L-22 22
              M-30 -16 L-21 -8
              M16 -26 L12 -15
              M22 15 L12 10
            "
            stroke="#563C30"
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".7"
            fill="none"
          />

          <path
            d="M-46 -26 Q-19 -58 15 -49"
            stroke="#D6A284"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity=".55"
          />
        </g>
      );

    case "Chicken":
      return (
        <g>
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D7AB7E" />
              <stop offset="100%" stopColor="#A36D49" />
            </linearGradient>
          </defs>

          {/* Two marinated drumsticks */}

          {[
            { x: -23, y: -9, angle: -24 },
            { x: 23, y: 5, angle: 18 },
          ].map((piece, index) => (
            <g
              key={index}
              transform={`translate(${piece.x} ${piece.y})
                 rotate(${piece.angle})
                 scale(.75)`}
            >
              <path
                d="
                  M-18 -24
                  Q-32 -10 -21 6
                  Q-11 18 3 10
                  L26 27
                  Q35 31 34 23
                  L30 17
                  Q37 8 29 7
                  L10 -3
                  Q14 -19 -2 -26
                  Z
                "
                fill={`url(#${gradientId})`}
                stroke="#936247"
                strokeWidth="1.2"
              />

              <path
                d="
                  M-21 -12 L6 -14
                  M-23 -3 L8 -5
                  M-17 5 L7 3
                "
                stroke="#79513B"
                strokeWidth="2.3"
                opacity=".65"
              />

              <path
                d="M-16 -19 Q-6 -24 1 -17"
                stroke="#E4BB8A"
                strokeWidth="2"
                fill="none"
                opacity=".6"
              />

              {[
                [-13, -9],
                [-3, -16],
                [-9, 2],
                [4, -5],
              ].map(([x, y], i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="1.4"
                  fill="#76543F"
                  opacity=".45"
                />
              ))}
            </g>
          ))}
        </g>
      );

    case "Chops":
      return (
        <g>
          {/* Two bone-in lamb chops */}

          {[
            { x: -26, y: -5, angle: -18 },
            { x: 24, y: 3, angle: 13 },
          ].map((piece, index) => (
            <g
              key={index}
              transform={`translate(${piece.x} ${piece.y})
                 rotate(${piece.angle})
                 scale(.77)`}
            >
              <path
                d="
                  M-25 -22
                  Q0 -33 19 -14
                  Q28 -1 10 12
                  L30 23
                  Q35 28 30 32
                  L0 16
                  Q-24 18 -31 2
                  Z
                "
                fill="#AC826B"
                stroke="#755645"
              />

              <path
                d="
                  M-26 -17
                  Q-7 -28 9 -18
                  Q16 -9 11 1
                  Q-2 13 -20 7
                  Z
                "
                fill="#8A624D"
              />

              <path
                d="M10 8 L30 26"
                stroke="#E4D2B9"
                strokeWidth="6"
                strokeLinecap="round"
              />

              <path
                d="
                  M-21 -12 L9 -15
                  M-23 -4 L11 -7
                  M-18 4 L5 0
                "
                stroke="#543C30"
                strokeWidth="2"
                opacity=".7"
              />

              {/* Browned outer fat */}

              <path
                d="M-25 -17 Q-32 -5 -24 6"
                stroke="#DBB99B"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ))}
        </g>
      );

    case "Garlic bread":
      return (
        <g transform="rotate(-8)">
          {!serving && (
            <>
              {/* Open aluminium foil */}

              <path
                d="
                  M-50 7
                  Q-60 -15 -39 -31
                  L28 -31
                  Q55 -13 50 7
                  L36 29
                  H-34
                  Z
                "
                fill="#CBCBCD"
                stroke="#B5B5B9"
              />

              <path
                d="
                  M-46 -7
                  L-30 -27
                  L31 -24
                  L48 -5
                  L25 12
                  L-28 15
                  Z
                "
                fill="#E2E2E4"
              />

              <path
                d="
                  M-50 7 L-28 15 L-34 29
                  M50 7 L32 15 L36 29
                  M-22 20 L18 14
                "
                stroke="#A8A8AC"
                fill="none"
              />
            </>
          )}

          {/* Pre-sliced garlic baguette */}

          <path
            d="
              M-38 -5
              Q-50 -22 -20 -26
              L30 -22
              Q49 -7 29 7
              L-19 12
              Z
            "
            fill="#C4A174"
            stroke="#AE895A"
          />

          <path
            d="M-35 -10 Q-13 -24 26 -18"
            stroke="#EDD3A7"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            opacity=".6"
          />

          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <path
                d={`M${-28 + i * 14} -24
                   L${-21 + i * 14} 9`}
                stroke="#8B6F4E"
                strokeWidth="2.2"
              />

              <path
                d={`M${-26 + i * 14} -21
                   L${-19 + i * 14} 5`}
                stroke="#E7D0A3"
                strokeWidth="1.6"
              />
            </g>
          ))}

          {/* Parsley and garlic butter */}

          <path
            d="
              M-28 -8 L-21 -6
              M-5 -15 L3 -13
              M12 -4 L18 -6
              M23 -17 L29 -14
            "
            stroke="#87977A"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      );

    case "Potato salad":
      return (
        <g>
          {!serving ? (
            <>
              {/* Ceramic serving bowl */}

              <ellipse cy="30" rx="55" ry="8" fill="#000000" opacity=".045" />

              <path
                d="
                  M-57 0
                  Q-46 42 0 42
                  Q46 42 57 0
                  Z
                "
                fill="#E4E4E2"
                stroke="#D1D1CF"
              />

              <ellipse rx="57" ry="25" fill="#FAF9F6" stroke="#D1D1CF" />
            </>
          ) : (
            <ellipse rx="46" ry="28" fill="#E8DFC9" />
          )}

          <ellipse rx="48" ry="19" fill="#E6DCC2" />

          {/* Creamy potato pieces */}

          {Array.from({ length: 21 }, (_, i) => {
            const angle = i * 2.39996;
            const radius = Math.sqrt((i + 1) / 21);

            const x = Math.cos(angle) * radius * 38;

            const y = Math.sin(angle) * radius * 13;

            return (
              <rect
                key={i}
                x={x - 5}
                y={y - 4}
                width="12"
                height="9"
                rx="3"
                fill={i % 3 === 0 ? "#EEE2C7" : "#F4EBD5"}
                stroke="#D7CDB4"
                strokeWidth=".6"
                transform={`rotate(${(i * 37) % 90} ${x} ${y})`}
              />
            );
          })}

          {/* Small herb garnish */}

          {Array.from({ length: 13 }, (_, i) => (
            <path
              key={i}
              d={`M${-38 + ((i * 23) % 76)}
                   ${-12 + ((i * 7) % 24)}
                   l3 -2`}
              stroke="#8A9A7D"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          ))}
        </g>
      );
  }
}

/* ---------------------------------
 * Traditional charcoal braai
 * --------------------------------- */

interface BraaiGrillProps {
  active: boolean;
}

export function BraaiGrill({ active }: BraaiGrillProps) {
  const id = useId();
  const steelId = `${id}-steel`;

  return (
    <g>
      <defs>
        <linearGradient id={steelId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#555457" />
          <stop offset="100%" stopColor="#29292B" />
        </linearGradient>
      </defs>

      <ellipse
        cx="231"
        cy="393"
        rx="181"
        ry="8"
        fill="#000000"
        opacity=".045"
      />

      {/* Freestanding steel legs */}

      <g stroke="#414144" strokeWidth="9" strokeLinecap="round">
        <path d="M90 247 L76 383" />
        <path d="M350 247 L365 383" />
        <path d="M133 227 L123 332" />
        <path d="M396 227 L405 332" />
      </g>

      <path d="M81 344 H359" stroke="#414144" strokeWidth="5" />

      {/* Rectangular charcoal firebox */}

      <path d="M55 116 H383 L423 232 H89Z" fill="#222224" />

      <path d="M55 116 L89 232 V270 L55 154Z" fill="#3C3C3F" />

      {/* Charcoal bed */}

      {Array.from({ length: 72 }, (_, i) => {
        const x = 72 + ((i * 37) % 300);
        const y = 126 + ((i * 23) % 91);
        const radius = 4 + (i % 8);

        return (
          <g key={i}>
            <path
              d={`M${x - radius} ${y - 3}
                   l${radius} -5
                   ${radius} 4
                   -3 8
                   -${radius + 3} 2Z`}
              fill={["#686364", "#494749", "#89827A", "#64534C"][i % 4]}
              stroke="#29292B"
              strokeWidth=".7"
            />

            {i % 3 === 0 && (
              <path
                className={active ? "braai-ember" : undefined}
                style={{
                  animationDelay: `${(i * 0.13) % 2}s`,
                }}
                d={`M${x - 4} ${y + 2} l8 -4`}
                stroke="#BC7858"
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity=".85"
              />
            )}
          </g>
        );
      })}

      {/* Steel front and side panels */}

      <path d="M89 232 H423 V270 H89Z" fill={`url(#${steelId})`} />

      <path d="M93 238 H419" stroke="#6D6C6F" strokeWidth="1" opacity=".55" />

      {/* Cooking grid */}

      <g stroke="#909094" strokeWidth="1.65" strokeLinecap="round">
        {Array.from({ length: 25 }, (_, i) => (
          <line
            key={`vertical-${i}`}
            x1={55 + (i * 328) / 24}
            y1="107"
            x2={89 + (i * 334) / 24}
            y2="225"
          />
        ))}

        {Array.from({ length: 8 }, (_, i) => (
          <line
            key={`horizontal-${i}`}
            x1={55 + (i * 34) / 7}
            y1={107 + (i * 118) / 7}
            x2={383 + (i * 40) / 7}
            y2={107 + (i * 118) / 7}
          />
        ))}
      </g>

      <path
        d="M55 107 H383 L423 225 H89Z"
        fill="none"
        stroke="#626265"
        strokeWidth="3"
      />

      {/* Braai-grid handle */}

      <path
        d="
          M230 225
          L254 255
          H275
          L253 225
        "
        stroke="#77777B"
        strokeWidth="3"
        fill="none"
      />

      <rect
        x="246"
        y="249"
        width="33"
        height="11"
        rx="4"
        fill="#A18A70"
        transform="rotate(5 246 249)"
      />
    </g>
  );
}

/* ---------------------------------
 * Warmth and sizzling meat
 * --------------------------------- */

export function BraaiSteam() {
  return (
    <g fill="none" stroke="#A9A6A3" strokeWidth="2.2" strokeLinecap="round">
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          className="braai-steam"
          style={{
            animationDelay: `${i * 0.8}s`,
          }}
          d={`M${130 + i * 88} 117
             C${105 + i * 88} 99
             ${151 + i * 88} 78
             ${127 + i * 88} 59
             C${114 + i * 88} 44
             ${142 + i * 88} 28
             ${137 + i * 88} 17`}
          opacity=".2"
        />
      ))}
    </g>
  );
}

/* ---------------------------------
 * Ceramic serving plate
 * --------------------------------- */

export function BraaiPlateDrawing() {
  return (
    <g>
      <ellipse cy="6" rx="128" ry="116" fill="#000000" opacity=".035" />

      <ellipse
        rx="128"
        ry="116"
        fill="#F8F8F7"
        stroke="#DDDDDA"
        strokeWidth="1.2"
      />

      <ellipse rx="108" ry="97" fill="#FFFFFF" stroke="#E7E7E4" />

      <ellipse rx="121" ry="109" fill="none" stroke="#FFFFFF" strokeWidth="2" />
    </g>
  );
}

/* ---------------------------------
 * Stainless-steel braai tongs
 * --------------------------------- */

export function BraaiTongs() {
  return (
    <g transform="rotate(-35)">
      <path
        d="
          M-7 -98
          Q-14 -90 -10 -78
          L-3 -12
          Q-14 -4 -10 6
          Q-5 10 0 2
        "
        stroke="#8C8E92"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />

      <path
        d="
          M-7 -98
          Q6 -96 7 -80
          L6 -12
          Q17 -4 12 6
          Q7 10 2 2
        "
        stroke="#B0B2B6"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />

      <path
        d="M-10 -83 L-6 -48 M7 -83 L6 -48"
        stroke="#555457"
        strokeWidth="7"
        strokeLinecap="round"
      />

      <path
        d="M-5 -96 Q0 -100 4 -94"
        stroke="#D5D5D8"
        strokeWidth="2"
        fill="none"
      />
    </g>
  );
}

export function ServingSpoon() {
  return (
    <g transform="rotate(-30)">
      <path
        d="M0 -88 V-8"
        stroke="#A4A5A7"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <ellipse cy="0" rx="10" ry="15" fill="#D5D5D7" stroke="#9C9DA0" />
    </g>
  );
}

/* ---------------------------------
 * Hunter's Gold bottle
 * --------------------------------- */

interface CiderBottleProps {
  opened?: boolean;
  animated?: boolean;
}

export function CiderBottle({
  opened = false,
  animated = false,
}: CiderBottleProps) {
  const id = useId();
  const glassId = `${id}-cider`;

  const reduced = Boolean(useReducedMotion());

  return (
    <svg
      className="braai-cider-svg"
      viewBox="0 0 160 280"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={
        opened
          ? "An opened Hunter's Gold cider bottle"
          : "A sealed Hunter's Gold cider bottle"
      }
    >
      <defs>
        <linearGradient id={glassId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#AD9158" />
          <stop offset="35%" stopColor="#D7BD82" />
          <stop offset="70%" stopColor="#E1CC97" />
          <stop offset="100%" stopColor="#B39A60" />
        </linearGradient>
      </defs>

      {/* Glass bottle */}

      <ellipse cx="80" cy="266" rx="34" ry="5" fill="#000000" opacity=".05" />

      <path
        d="
          M66 30 H94 V82
          Q94 95 111 111
          V251
          Q111 259 100 259
          H60
          Q49 259 49 251
          V111
          Q66 95 66 82
          Z
        "
        fill={`url(#${glassId})`}
        stroke="#A58D5C"
      />

      <path
        d="M57 116 V242"
        stroke="#F4E9C9"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".45"
      />

      <path
        d="M103 116 V242"
        stroke="#A58D5C"
        strokeWidth="1.6"
        opacity=".45"
      />

      {/* Neck label */}

      <rect x="65" y="47" width="30" height="34" rx="2" fill="#EFE2BA" />

      <text
        x="80"
        y="67"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="600"
        fontSize="6"
        fill="#78663E"
      >
        GOLD
      </text>

      {/* Main cream-and-gold label */}

      <rect x="49" y="142" width="62" height="76" rx="2" fill="#F1E5BF" />

      <path d="M53 148 H107 M53 211 H107" stroke="#B19A61" strokeWidth="1.2" />

      <text
        x="80"
        y="171"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="700"
        fontSize="11"
        fill="#5F563E"
      >
        HUNTER'S
      </text>

      <text
        x="80"
        y="190"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontSize="16"
        fill="#8C7845"
      >
        GOLD
      </text>

      <text
        x="80"
        y="202"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontSize="6"
        letterSpacing="2"
        fill="#8C7845"
      >
        CIDER
      </text>

      {/* Cold condensation */}

      {[
        [62, 115],
        [96, 124],
        [63, 228],
        [98, 235],
        [87, 101],
      ].map(([x, y], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx="1.7"
          ry="2.8"
          fill="#FFFFFF"
          opacity=".28"
        />
      ))}

      {/* Open bottle rim */}

      {opened && (
        <ellipse
          cx="80"
          cy="30"
          rx="14"
          ry="3"
          fill="#EEE2C3"
          stroke="#A58D5C"
        />
      )}

      {/* Metallic crown cap */}

      <motion.g
        initial={false}
        animate={
          opened && animated && !reduced
            ? {
                x: [0, 14, 42, 53],

                y: [0, -16, -22, 40],

                rotate: [0, 30, 100, 160],

                opacity: [1, 1, 1, 0],
              }
            : {
                x: 0,
                y: 0,
                rotate: 0,
                opacity: opened ? 0 : 1,
              }
        }
        transition={{
          duration: animated && !reduced ? 0.8 : 0,

          ease: "easeOut",
        }}
      >
        <rect
          x="64"
          y="23"
          width="32"
          height="10"
          rx="2"
          fill="#B9AE95"
          stroke="#979080"
        />

        {[68, 74, 80, 86, 92].map((x) => (
          <path key={x} d={`M${x} 24 V32`} stroke="#8E887A" strokeWidth="1" />
        ))}
      </motion.g>

      {/* Brief carbonation after opening */}

      {opened && animated && !reduced && (
        <g>
          {[
            [75, 19, 2.5],
            [87, 8, 2],
            [66, 5, 1.5],
            [97, 19, 2],
            [80, 1, 1.3],
            [91, 24, 1.8],
          ].map(([x, y, radius], i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r={radius}
              fill="none"
              stroke="#BCA77B"
              strokeWidth=".9"
              initial={{
                opacity: 0,
                y: 18,
              }}
              animate={{
                opacity: [0, 0.85, 0],
                y: [18, 0, -20],
              }}
              transition={{
                duration: 0.85,

                delay: i * 0.07,
              }}
            />
          ))}
        </g>
      )}
    </svg>
  );
}

/* ---------------------------------
 * Finished meal keepsake
 * --------------------------------- */

interface BraaiPackageProps {
  response: BraaiResponse;
}

export function BraaiPackage({ response }: BraaiPackageProps) {
  return (
    <svg
      className="braai-package-svg"
      viewBox="0 0 400 300"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Your South African braai plate and Hunter's Gold"
    >
      <g transform="translate(142 151)">
        <BraaiPlateDrawing />

        {response.foods.map((food) => {
          const position = braaiPlatePositions[food];

          return (
            <g
              key={food}
              transform={`translate(${position.x} ${position.y})
                 scale(${position.scale})`}
            >
              <FoodDrawing food={food} serving />
            </g>
          );
        })}
      </g>

      {/* Cider beside the plate */}

      <svg x="270" y="19" width="123" height="260" viewBox="0 0 160 280">
        <CiderBottle opened={response.drinkOpened} />
      </svg>
    </svg>
  );
}
