import { useState } from "react";

import type { ReactNode } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { metals, stones, shapes } from "../../content/ringOptions";

import type { RingDesign, RingMeasurement } from "../../content/ringOptions";

import { playSound } from "../../components/audio/audioEngine";

import {
  MetalSwatch,
  GemstoneIllustration,
  StoneShapeIcon,
} from "./RingIllustration";

interface RingConfiguratorProps {
  design: RingDesign;

  measurement: RingMeasurement;

  onChange: (design: RingDesign) => void;

  onBack: () => void;

  onConfirm: () => void;
}

type SelectionStep = "metal" | "stone" | "shape";

interface ChoiceGroupProps<T extends string> {
  options: readonly T[];

  value: T | null;

  onChange: (value: T) => void;

  renderVisual: (value: T) => ReactNode;

  label: string;
}

function ChoiceGroup<T extends string>({
  options,
  value,
  onChange,
  renderVisual,
  label,
}: ChoiceGroupProps<T>) {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div className="ring-choice-group" role="group" aria-label={label}>
      {options.map((option, index) => {
        const selected = value === option;

        return (
          <motion.button
            key={option}
            type="button"
            className={[
              "ring-choice-button",

              selected ? "ring-choice-button--selected" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-pressed={selected}
            initial={{
              opacity: 0,
              y: reducedMotion ? 0 : 8,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.35,

              delay: reducedMotion ? 0 : 0.12 + index * 0.08,
            }}
            onClick={() => onChange(option)}
          >
            <motion.span
              className="ring-choice-visual"
              whileHover={
                reducedMotion
                  ? undefined
                  : {
                      scale: 1.045,
                    }
              }
              whileTap={
                reducedMotion
                  ? undefined
                  : {
                      scale: 0.97,
                    }
              }
              transition={{
                type: "spring",

                stiffness: 300,

                damping: 23,
              }}
            >
              {renderVisual(option)}
            </motion.span>

            <span className="ring-choice-name">{option}</span>

            <span className="ring-choice-indicator" aria-hidden="true">
              {selected && (
                <motion.span
                  className="ring-choice-indicator-fill"
                  initial={{
                    scale: 0,
                  }}
                  animate={{
                    scale: 1,
                  }}
                  transition={
                    reducedMotion
                      ? {
                          duration: 0,
                        }
                      : {
                          type: "spring",

                          stiffness: 350,

                          damping: 22,
                        }
                  }
                />
              )}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

const selectionHeadings: Record<SelectionStep, string> = {
  metal: "Gold or silver?",

  stone: "What catches your eye?",

  shape: "And the shape?",
};

export default function RingConfigurator({
  design,
  onChange,
  onBack,
  onConfirm,
}: RingConfiguratorProps) {
  const [step, setStep] = useState<SelectionStep>("metal");

  const [chosen, setChosen] = useState<Record<SelectionStep, boolean>>({
    metal: false,
    stone: false,
    shape: false,
  });

  const reducedMotion = Boolean(useReducedMotion());

  function selectOption<K extends SelectionStep>(key: K, value: RingDesign[K]) {
    if (!chosen[key] || design[key] !== value) {
      playSound("select");
    }

    onChange({
      ...design,
      [key]: value,
    });

    setChosen((current) => ({
      ...current,
      [key]: true,
    }));
  }

  function handleContinue() {
    if (!chosen[step]) {
      return;
    }

    switch (step) {
      case "metal":
        setStep("stone");
        break;

      case "stone":
        setStep("shape");
        break;

      case "shape":
        onConfirm();
        break;
    }
  }

  function handleBack() {
    switch (step) {
      case "metal":
        onBack();
        break;

      case "stone":
        setStep("metal");
        break;

      case "shape":
        setStep("stone");
        break;
    }
  }

  return (
    <AnimatePresence mode="wait">
      <motion.section
        key={step}
        className={[
          "ring-selection-scene",

          `ring-selection-scene--${step}`,
        ].join(" ")}
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.45,

          ease: "easeInOut",
        }}
      >
        <h1 className="birthday-message">{selectionHeadings[step]}</h1>

        {step === "metal" && (
          <ChoiceGroup
            label="Choose a metal"
            options={metals}
            value={chosen.metal ? design.metal : null}
            onChange={(value) => selectOption("metal", value)}
            renderVisual={(value) => <MetalSwatch metal={value} />}
          />
        )}

        {step === "stone" && (
          <ChoiceGroup
            label="Choose a gemstone"
            options={stones}
            value={chosen.stone ? design.stone : null}
            onChange={(value) => selectOption("stone", value)}
            renderVisual={(value) => <GemstoneIllustration stone={value} />}
          />
        )}

        {step === "shape" && (
          <ChoiceGroup
            label="Choose a gemstone shape"
            options={shapes}
            value={chosen.shape ? design.shape : null}
            onChange={(value) => selectOption("shape", value)}
            renderVisual={(value) => <StoneShapeIcon shape={value} />}
          />
        )}

        <motion.div
          className="ring-selection-actions"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.35,

            delay: reducedMotion ? 0 : 0.4,
          }}
        >
          <button
            type="button"
            className="button button--primary"
            disabled={!chosen[step]}
            onClick={handleContinue}
          >
            {step === "shape" ? "That's the one" : "Continue"}
          </button>

          <button
            type="button"
            className="ring-text-button"
            onClick={handleBack}
          >
            {step === "metal" ? "Change size" : "Go back"}
          </button>
        </motion.div>
      </motion.section>
    </AnimatePresence>
  );
}
