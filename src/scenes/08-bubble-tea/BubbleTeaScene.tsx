import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import CollectAnimation from "../../components/animation/CollectAnimation";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import { serializeArtwork } from "../../components/animation/serializeArtwork";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { useResponseStore } from "../../store/responseStore";

import {
  teaFlavours,
  teaToppings,
  iceLevels,
  sugarLevels,
  teaColors,
} from "../../content/bubbleTea";

import type {
  TeaFlavour,
  TeaTopping,
  IceLevel,
  SugarLevel,
  BubbleTeaResponse,
} from "../../content/bubbleTea";

import BubbleTeaCup from "./BubbleTeaCup";

import "../../styles/treats.css";

const conclusion = [
  {
    id: "tea-bracelet",

    text: "Now, something you can wear.",

    animation: "fade",

    fadeInMs: 550,
    holdMs: 1800,
    fadeOutMs: 600,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

const headings = [
  "I know you love bubble tea 🧋",
  "Something extra?",
  "How much ice?",
  "How sweet?",
  "Made just for you.",
] as const;

type Phase = "building" | "flying" | "collected" | "outro";

interface Flight {
  source: DOMRect;
  image: string;
  response: BubbleTeaResponse;
}

interface OptionsProps<T extends string> {
  values: readonly T[];
  selected: T | null;
  label: string;
  onSelect: (value: T) => void;
}

function Options<T extends string>({
  values,
  selected,
  label,
  onSelect,
}: OptionsProps<T>) {
  return (
    <div className="tea-options" role="group" aria-label={label}>
      {values.map((value) => (
        <button
          type="button"
          className="button button--secondary tea-option"
          aria-pressed={selected === value}
          key={value}
          onClick={() => onSelect(value)}
        >
          {value}
        </button>
      ))}
    </div>
  );
}

interface BubbleTeaSceneProps {
  onComplete: () => void;
}

export default function BubbleTeaScene({ onComplete }: BubbleTeaSceneProps) {
  const [phase, setPhase] = useState<Phase>("building");

  const [step, setStep] = useState(0);

  const [flavour, setFlavour] = useState<TeaFlavour | null>(null);

  const [topping, setTopping] = useState<TeaTopping | null>(null);

  const [ice, setIce] = useState<IceLevel | null>(null);

  const [sugar, setSugar] = useState<SugarLevel | null>(null);

  const [sealed, setSealed] = useState(false);

  const [flight, setFlight] = useState<Flight | null>(null);

  const artwork = useRef<HTMLDivElement>(null);

  const collected = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const saveBubbleTea = useResponseStore((state) => state.saveBubbleTea);

  const canContinue = [
    flavour !== null,
    topping !== null,
    ice !== null,
    sugar !== null,
    sealed,
  ][step];

  const hidden = phase === "flying" || phase === "collected";

  /*
   * Allow the lid and straw animation
   * to finish before collection.
   */

  useEffect(() => {
    if (step !== 4) {
      return;
    }

    const timer = window.setTimeout(() => setSealed(true), reduced ? 0 : 850);

    return () => {
      window.clearTimeout(timer);
    };
  }, [step, reduced]);

  function next() {
    if (!canContinue || phase !== "building" || step >= 4) {
      return;
    }

    playSound(step === 3 ? "box-close" : "select");

    if (step === 3) {
      setSealed(false);
    }

    setStep((current) => Math.min(4, current + 1));
  }

  function back() {
    if (phase !== "building" || step === 0) {
      return;
    }

    playSound("select");

    setSealed(false);

    setStep((current) => Math.max(0, current - 1));
  }

  function keep() {
    if (
      !flavour ||
      !topping ||
      !ice ||
      !sugar ||
      !sealed ||
      !artwork.current ||
      collected.current
    ) {
      return;
    }

    const response: BubbleTeaResponse = {
      flavour,
      topping,
      ice,
      sugar,
    };

    const image = serializeArtwork(artwork.current);

    collected.current = true;

    saveBubbleTea(response);

    setFlight({
      source: artwork.current.getBoundingClientRect(),

      image,

      response,
    });

    playSound("select");

    setPhase("flying");
  }

  function finishCollection() {
    if (!flight) {
      return;
    }

    const response = flight.response;

    collectGift({
      id: "birthday-bubble-tea",

      kind: "keepsake",

      title: "Your bubble tea",

      description: [
        response.flavour,
        response.topping,
        response.ice,
        `${response.sugar} sugar`,
      ].join("\n"),

      color: teaColors[response.flavour],

      accent: "#806C59",

      imageDataUrl: flight.image,
    });

    setFlight(null);

    setPhase("collected");
  }

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(() => setPhase("outro"), 700);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={phase === "outro" ? "outro" : "tea"}
          className="treat-transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduced ? 0 : 0.55,

            ease: "easeInOut",
          }}
        >
          {phase === "outro" ? (
            <NarrativeSequence messages={conclusion} onComplete={onComplete} />
          ) : (
            <section className="treat-scene tea-scene">
              {/* Changing narrative heading */}

              <div className="tea-heading">
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={step}
                    className="birthday-message"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.25,
                    }}
                  >
                    {headings[step]}
                  </motion.h1>
                </AnimatePresence>
              </div>

              {/* Persistent drink illustration */}

              <div
                className="tea-artwork"
                ref={artwork}
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <BubbleTeaCup
                  flavour={flavour}
                  topping={step >= 1 ? topping : null}
                  ice={step >= 2 ? ice : null}
                  finished={step === 4}
                  animated={!reduced}
                />
              </div>

              <div
                className="tea-controls"
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    className="tea-step"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.25,
                    }}
                  >
                    {/* Flavour selection */}

                    {step === 0 && (
                      <div
                        className="tea-flavours"
                        role="group"
                        aria-label="Choose tea flavour"
                      >
                        {teaFlavours.map((value) => (
                          <button
                            type="button"
                            key={value}
                            className="treat-choice tea-flavour"
                            aria-pressed={flavour === value}
                            onClick={() => {
                              if (flavour !== value) {
                                playSound("pour");
                              }

                              setFlavour(value);
                            }}
                          >
                            <span
                              className="tea-swatch"
                              style={{
                                background: teaColors[value],
                              }}
                            />

                            <span>{value}</span>

                            <span
                              className="treat-indicator"
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Topping selection */}

                    {step === 1 && (
                      <Options
                        values={teaToppings}
                        selected={topping}
                        label="Choose topping"
                        onSelect={(value) => {
                          if (topping !== value) {
                            playSound("pop");
                          }

                          setTopping(value);
                        }}
                      />
                    )}

                    {/* Ice preference */}

                    {step === 2 && (
                      <Options
                        values={iceLevels}
                        selected={ice}
                        label="Choose ice level"
                        onSelect={(value) => {
                          if (ice !== value) {
                            playSound(value === "No ice" ? "select" : "bead");
                          }

                          setIce(value);
                        }}
                      />
                    )}

                    {/* Sweetness preference */}

                    {step === 3 && (
                      <Options
                        values={sugarLevels}
                        selected={sugar}
                        label="Choose sweetness"
                        onSelect={(value) => {
                          if (sugar !== value) {
                            playSound("select");
                          }

                          setSugar(value);
                        }}
                      />
                    )}

                    {/* Completed drink */}

                    {step === 4 && (
                      <div className="tea-summary">
                        <p>{flavour}</p>

                        <p className="scene-description">
                          {topping}
                          {" · "}
                          {ice}
                          {" · "}
                          {sugar} sugar
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="treat-action-row">
                  <button
                    type="button"
                    className="treat-text-button"
                    onClick={back}
                    disabled={step === 0 || phase !== "building"}
                    style={{
                      visibility: step === 0 ? "hidden" : "visible",
                    }}
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    className="button button--primary"
                    disabled={!canContinue || phase !== "building"}
                    onClick={step === 4 ? keep : next}
                  >
                    {step === 4 ? "Collect" : "Continue"}
                  </button>
                </div>
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Collect the completed drink */}

      {phase === "flying" && flight && (
        <CollectAnimation source={flight.source} onComplete={finishCollection}>
          <img
            className="treat-flight"
            src={flight.image}
            alt=""
            draggable={false}
          />
        </CollectAnimation>
      )}
    </>
  );
}
