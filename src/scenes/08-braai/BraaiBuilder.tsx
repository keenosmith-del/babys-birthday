import { useEffect, useRef, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import {
  braaiFoods,
  braaiFoodDetails,
  braaiSourcePositions,
  braaiPlatePositions,
  braaiPlateCentre,
} from "../../content/braai";

import type { BraaiFood, ArtworkPosition } from "../../content/braai";

import {
  playSound,
  startBraaiSizzle,
  useAudioStore,
} from "../../components/audio/audioEngine";

import {
  FoodDrawing,
  BraaiGrill,
  BraaiPlateDrawing,
  BraaiSteam,
  BraaiTongs,
  ServingSpoon,
} from "./BraaiIllustrations";

interface BraaiBuilderProps {
  foods: readonly BraaiFood[];

  onChange: (foods: BraaiFood[]) => void;

  onContinue: () => void;
}

interface FoodTransfer {
  food: BraaiFood;

  from: ArtworkPosition;

  to: ArtworkPosition;
}

const TRANSFER_DURATION = 0.62;

function getPlatePosition(food: BraaiFood): ArtworkPosition {
  const position = braaiPlatePositions[food];

  return {
    x: braaiPlateCentre.x + position.x,

    y: braaiPlateCentre.y + position.y,

    scale: position.scale,
  };
}

export default function BraaiBuilder({
  foods,
  onChange,
  onContinue,
}: BraaiBuilderProps) {
  const [transfer, setTransfer] = useState<FoodTransfer | null>(null);

  const [inspected, setInspected] = useState<BraaiFood | null>(null);

  const transferLocked = useRef(false);

  const timerRef = useRef<number | null>(null);

  const reduced = Boolean(useReducedMotion());

  const audioReady = useAudioStore((state) => state.ready);

  const meatRemaining = braaiFoods.some(
    (food) => braaiFoodDetails[food].onGrill && !foods.includes(food),
  );

  /*
   * Start sizzling when the grill
   * contains meat. Stop on unmount
   * or when all meat has been served.
   */

  useEffect(() => {
    if (!audioReady || !meatRemaining) {
      return;
    }

    return startBraaiSizzle();
  }, [audioReady, meatRemaining]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  /*
   * Transfer food from the grill
   * to the plate, or return it.
   */

  function toggleFood(food: BraaiFood) {
    if (transferLocked.current) {
      return;
    }

    const selected = foods.includes(food);

    const source = braaiSourcePositions[food];

    const destination = getPlatePosition(food);

    const from = selected ? destination : source;

    const to = selected ? source : destination;

    transferLocked.current = true;

    setInspected(food);

    setTransfer({
      food,
      from,
      to,
    });

    if (food === "Potato salad") {
      playSound("select");
    } else {
      playSound("braai-tongs");
    }

    onChange(
      selected ? foods.filter((item) => item !== food) : [...foods, food],
    );

    timerRef.current = window.setTimeout(
      () => {
        setTransfer(null);

        transferLocked.current = false;

        timerRef.current = null;
      },
      reduced ? 0 : TRANSFER_DURATION * 1000 + 80,
    );
  }

  return (
    <section className="braai-builder">
      <h1 className="birthday-message">
        Let's make you a proper little braai plate.
      </h1>

      <p className="braai-instruction">Pick whatever you feel like having.</p>

      {/* Full illustrated braai board */}

      <div className="braai-board">
        <svg
          className="braai-board-svg"
          viewBox="0 0 840 420"
          role="img"
          aria-label="Traditional South African charcoal braai with serving dishes and an empty plate"
        >
          {/* The braai itself */}

          <BraaiGrill active />

          {/* Side table */}

          <ellipse
            cx="484"
            cy="395"
            rx="65"
            ry="5"
            fill="#000000"
            opacity=".035"
          />

          <path
            d="
              M430 217 H538
              V229 H430
              Z
            "
            fill="#D3C6B5"
          />

          <path
            d="
              M442 229 L436 386
              M526 229 L532 386
            "
            stroke="#AFA293"
            strokeWidth="6"
            strokeLinecap="round"
          />

          <path d="M434 344 H534" stroke="#C0B3A3" strokeWidth="5" />

          {/* Lower shelf for potato salad */}

          <rect x="434" y="334" width="100" height="10" rx="3" fill="#D3C6B5" />

          {/* The clean serving plate */}

          <g
            transform={`translate(${braaiPlateCentre.x}
                         ${braaiPlateCentre.y})`}
          >
            <BraaiPlateDrawing />

            {foods.length === 0 && (
              <text
                y="4"
                textAnchor="middle"
                fontSize="12"
                fontFamily="Helvetica, Arial, sans-serif"
                fill="#A1A19D"
              >
                Your plate
              </text>
            )}
          </g>

          {/* Food still available */}

          {braaiFoods.map((food) => {
            const selected = foods.includes(food);

            if (selected || transfer?.food === food) {
              return null;
            }

            const position = braaiSourcePositions[food];

            return (
              <g
                key={food}
                transform={`translate(${position.x} ${position.y})
                   scale(${position.scale})`}
              >
                <FoodDrawing food={food} />
              </g>
            );
          })}

          {/* Steam above the cooking grid */}

          {meatRemaining && !reduced && <BraaiSteam />}

          {/* Food already served */}

          {foods.map((food) => {
            if (transfer?.food === food) {
              return null;
            }

            const position = getPlatePosition(food);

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

          {/* Animated utensil and food transfer */}

          {transfer && (
            <motion.g
              key={`transfer-${transfer.food}`}
              initial={{
                x: transfer.from.x,
                y: transfer.from.y,
              }}
              animate={{
                x: [
                  transfer.from.x,
                  (transfer.from.x + transfer.to.x) / 2,
                  transfer.to.x,
                ],

                y: [
                  transfer.from.y,

                  Math.min(transfer.from.y, transfer.to.y) - 38,

                  transfer.to.y,
                ],
              }}
              transition={{
                duration: reduced ? 0 : TRANSFER_DURATION,

                times: [0, 0.48, 1],

                ease: "easeInOut",
              }}
            >
              <g transform={`scale(${transfer.to.scale})`}>
                <FoodDrawing
                  food={transfer.food}
                  serving={foods.includes(transfer.food)}
                />

                {!reduced &&
                  (transfer.food === "Potato salad" ? (
                    <ServingSpoon />
                  ) : (
                    <BraaiTongs />
                  ))}
              </g>
            </motion.g>
          )}

          {/* Minimal labels below the artwork */}

          <g
            fontFamily="Helvetica, Arial, sans-serif"
            fontSize="11"
            fill="#86868B"
            textAnchor="middle"
          >
            <text x="238" y="410">
              The braai
            </text>

            <text x="693" y="373">
              Your plate
            </text>
          </g>
        </svg>

        {/* Direct interactive food targets */}

        {braaiFoods.map((food) => {
          const selected = foods.includes(food);

          const position = selected
            ? getPlatePosition(food)
            : braaiSourcePositions[food];

          return (
            <button
              key={food}
              type="button"
              className="braai-food-target"
              style={{
                left: `${(position.x / 840) * 100}%`,

                top: `${(position.y / 420) * 100}%`,

                width: selected ? "9%" : "12%",
              }}
              disabled={transfer !== null}
              aria-label={
                selected
                  ? `Remove ${food} from your plate`
                  : `Add ${food} to your plate`
              }
              aria-pressed={selected}
              title={selected ? `Remove ${food}` : `Serve ${food}`}
              onMouseEnter={() => setInspected(food)}
              onFocus={() => setInspected(food)}
              onClick={() => toggleFood(food)}
            />
          );
        })}
      </div>

      {/* Accessible alternative selection controls */}

      <div
        className="braai-food-options"
        role="group"
        aria-label="Choose your braai food"
      >
        {braaiFoods.map((food) => (
          <button
            key={food}
            type="button"
            className="braai-food-option"
            aria-pressed={foods.includes(food)}
            disabled={transfer !== null}
            onClick={() => toggleFood(food)}
            onMouseEnter={() => setInspected(food)}
          >
            <span
              className="braai-food-dot"
              style={{
                background: braaiFoodDetails[food].color,
              }}
              aria-hidden="true"
            />

            {food}

            <span className="braai-food-indicator" aria-hidden="true" />
          </button>
        ))}
      </div>

      <p className="braai-food-description" aria-live="polite">
        {inspected
          ? braaiFoodDetails[inspected].description
          : "A little taste of South Africa."}
      </p>

      <button
        type="button"
        className="button button--primary"
        disabled={foods.length === 0 || transfer !== null}
        onClick={() => {
          playSound("select");

          onContinue();
        }}
      >
        {foods.length === 5 ? "That's a proper plate" : "That's my plate"}
      </button>
    </section>
  );
}
