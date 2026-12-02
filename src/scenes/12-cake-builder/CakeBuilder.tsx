import { useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  cakeFlavours,
  cakeFrostings,
  cakeDecorations,
  spongePalettes,
  frostingPalettes,
  MAX_CAKE_LAYERS,
  MAX_CANDLES,
  isCakeComplete,
} from "../../content/cake";

import type { CakeConfiguration, CakeDecoration } from "../../content/cake";

import { playSound } from "../../components/audio/audioEngine";

import CakeIllustration from "./CakeIllustration";

interface CakeBuilderProps {
  cake: CakeConfiguration;

  onChange: (cake: CakeConfiguration) => void;

  onComplete: () => void;
}

const headings = [
  "What flavour?",
  "How many layers?",
  "Frosting?",
  "Decorate it.",
  "How many candles?",
] as const;

const FINAL_STEP = headings.length - 1;

export default function CakeBuilder({
  cake,
  onChange,
  onComplete,
}: CakeBuilderProps) {
  const [step, setStep] = useState(0);

  const reduced = Boolean(useReducedMotion());

  const canContinue = [
    true,

    cake.layers >= 1 && cake.layers <= MAX_CAKE_LAYERS,

    cake.frosting !== null,

    true,

    isCakeComplete(cake),
  ][step];

  /*
   * Display only the configuration
   * relevant to the current step.
   *
   * Later selections are preserved
   * when navigating backwards.
   */

  const preview: CakeConfiguration = {
    ...cake,

    layers: step === 0 ? 1 : cake.layers,

    frosting: step >= 2 ? cake.frosting : null,

    decorations: step >= 3 ? cake.decorations : [],

    candles: step >= 4 ? cake.candles : 0,
  };

  function update(
    next: CakeConfiguration,

    sound: "select" | "pop" | "bead" = "select",
  ) {
    playSound(sound);

    onChange(next);
  }

  function next() {
    if (!canContinue) {
      return;
    }

    playSound("select");

    if (step === FINAL_STEP) {
      onComplete();

      return;
    }

    setStep((current) => Math.min(FINAL_STEP, current + 1));
  }

  function back() {
    if (step === 0) {
      return;
    }

    playSound("select");

    setStep((current) => Math.max(0, current - 1));
  }

  function toggleDecoration(decoration: CakeDecoration) {
    const selected = cake.decorations.includes(decoration);

    update(
      {
        ...cake,

        decorations: selected
          ? cake.decorations.filter((item) => item !== decoration)
          : [...cake.decorations, decoration],
      },

      "bead",
    );
  }

  return (
    <section className="cake-builder-scene">
      {/* Discreet step indicator */}

      <div
        className="cake-step-progress"
        aria-label={`Step ${step + 1} of ${headings.length}`}
      >
        {headings.map((_, index) => (
          <span
            key={index}
            className={[
              "cake-step-dot",

              index === step ? "cake-step-dot--active" : "",

              index < step ? "cake-step-dot--complete" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          />
        ))}
      </div>

      {/* Changing heading */}

      <div className="cake-step-heading">
        <AnimatePresence mode="wait">
          <motion.h1
            key={step}
            className="birthday-message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduced ? 0 : 0.22,
            }}
          >
            {headings[step]}
          </motion.h1>
        </AnimatePresence>
      </div>

      {/* Persistent, centred cake */}

      <div className="cake-builder-artwork">
        <CakeIllustration cake={preview} animated={!reduced} />
      </div>

      {/* One configuration step at a time */}

      <div className="cake-step-controls">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            className="cake-step-options"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduced ? 0 : 0.22,
            }}
          >
            {/* Flavour */}

            {step === 0 && (
              <div
                className="cake-option-row"
                role="group"
                aria-label="Choose sponge flavour"
              >
                {cakeFlavours.map((flavour) => (
                  <button
                    key={flavour}
                    type="button"
                    className="cake-option"
                    aria-pressed={cake.flavour === flavour}
                    onClick={() => {
                      if (cake.flavour !== flavour) {
                        update({
                          ...cake,
                          flavour,
                        });
                      }
                    }}
                  >
                    <span
                      className="cake-option-swatch"
                      style={{
                        background: spongePalettes[flavour].base,
                      }}
                      aria-hidden="true"
                    />

                    {flavour}
                  </button>
                ))}
              </div>
            )}

            {/* Number of sponge layers */}

            {step === 1 && (
              <div
                className="cake-option-row"
                role="group"
                aria-label="Choose number of sponge layers"
              >
                {Array.from(
                  {
                    length: MAX_CAKE_LAYERS,
                  },

                  (_, index) => index + 1,
                ).map((layers) => (
                  <button
                    key={layers}
                    type="button"
                    className="cake-option"
                    aria-pressed={cake.layers === layers}
                    onClick={() => {
                      if (cake.layers !== layers) {
                        update(
                          {
                            ...cake,
                            layers,
                          },

                          layers > cake.layers ? "pop" : "select",
                        );
                      }
                    }}
                  >
                    {layers} {layers === 1 ? "layer" : "layers"}
                  </button>
                ))}
              </div>
            )}

            {/* Frosting */}

            {step === 2 && (
              <div
                className="cake-option-row"
                role="group"
                aria-label="Choose frosting"
              >
                {cakeFrostings.map((frosting) => (
                  <button
                    key={frosting}
                    type="button"
                    className="cake-option"
                    aria-pressed={cake.frosting === frosting}
                    onClick={() => {
                      if (cake.frosting !== frosting) {
                        update({
                          ...cake,
                          frosting,
                        });
                      }
                    }}
                  >
                    <span
                      className="cake-option-swatch"
                      style={{
                        background: frostingPalettes[frosting].base,
                      }}
                      aria-hidden="true"
                    />

                    {frosting}
                  </button>
                ))}
              </div>
            )}

            {/* Optional decorations */}

            {step === 3 && (
              <>
                <div
                  className="cake-option-row"
                  role="group"
                  aria-label="Choose cake decorations"
                >
                  {cakeDecorations.map((decoration) => (
                    <button
                      key={decoration}
                      type="button"
                      className="cake-option"
                      aria-pressed={cake.decorations.includes(decoration)}
                      onClick={() => toggleDecoration(decoration)}
                    >
                      {decoration}
                    </button>
                  ))}
                </div>

                <p className="cake-step-hint">As many or as few as you like.</p>
              </>
            )}

            {/* Birthday candles */}

            {step === 4 && (
              <div
                className="cake-option-row"
                role="group"
                aria-label="Choose number of candles"
              >
                {Array.from(
                  {
                    length: MAX_CANDLES,
                  },

                  (_, index) => index + 1,
                ).map((candles) => (
                  <button
                    key={candles}
                    type="button"
                    className="cake-option cake-number-option"
                    aria-label={`${candles} ${
                      candles === 1 ? "candle" : "candles"
                    }`}
                    aria-pressed={cake.candles === candles}
                    onClick={() => {
                      if (cake.candles !== candles) {
                        update(
                          {
                            ...cake,
                            candles,
                          },

                          candles > cake.candles ? "bead" : "select",
                        );
                      }
                    }}
                  >
                    {candles}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Stable navigation */}

      <div className="cake-builder-actions">
        <button
          type="button"
          className="cake-text-button"
          disabled={step === 0}
          style={{
            visibility: step === 0 ? "hidden" : "visible",
          }}
          onClick={back}
        >
          Back
        </button>

        <button
          type="button"
          className="button button--primary"
          disabled={!canContinue}
          onClick={next}
        >
          {step === FINAL_STEP ? "That's my cake" : "Continue"}
        </button>

        <span className="cake-navigation-spacer" aria-hidden="true" />
      </div>
    </section>
  );
}
