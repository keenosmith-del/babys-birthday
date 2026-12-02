import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import CollectAnimation from "../../components/animation/CollectAnimation";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import { serializeArtwork } from "../../components/animation/serializeArtwork";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { useResponseStore } from "../../store/responseStore";

import {
  chocolateTypes,
  chocolateColors,
  dessertReactions,
} from "../../content/sweets";

import type {
  ChocolateType,
  DessertChoice,
  DessertResponse,
} from "../../content/sweets";

import ChocolateBox from "./ChocolateBox";

import StrawberryPlate from "./StrawberryPlate";

import "../../styles/treats.css";

const previewChocolates = Array.from(
  { length: 9 },
  (_, index) => chocolateTypes[index % 3],
);

const conclusion = [
  {
    id: "sweets-drink",

    text: "Something to drink with that?",

    animation: "fade",

    fadeInMs: 550,
    holdMs: 1700,
    fadeOutMs: 550,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

type Phase =
  | "choose"
  | "reaction"
  | "prepare"
  | "finish"
  | "flying"
  | "collected"
  | "outro";

interface Flight {
  source: DOMRect;
  image: string;
  response: DessertResponse;
}

interface SweetsSceneProps {
  onComplete: () => void;
}

export default function SweetsScene({ onComplete }: SweetsSceneProps) {
  const [phase, setPhase] = useState<Phase>("choose");

  const [choice, setChoice] = useState<DessertChoice | null>(null);

  const [chocolates, setChocolates] = useState<ChocolateType[]>([]);

  const [berries, setBerries] = useState(0);

  const [cream, setCream] = useState(false);

  const [flight, setFlight] = useState<Flight | null>(null);

  const artwork = useRef<HTMLDivElement>(null);

  const finishing = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const collectGift = useExperienceStore((state) => state.collectGift);

  const saveDessert = useResponseStore((state) => state.saveDessert);

  const ready =
    choice === "chocolates" ? chocolates.length === 9 : berries > 0 && cream;

  const showBuilder = ["prepare", "finish", "flying", "collected"].includes(
    phase,
  );

  const hidden = phase === "flying" || phase === "collected";

  function choose(value: DessertChoice) {
    if (choice !== value) {
      playSound("select");
    }

    setChoice(value);
  }

  function confirmChoice() {
    if (!choice || phase !== "choose") {
      return;
    }

    playSound("select");

    setPhase("reaction");
  }

  const beginPreparation = useCallback(() => {
    setPhase("prepare");
  }, []);

  function addChocolate(type: ChocolateType) {
    if (phase !== "prepare" || chocolates.length >= 9) {
      return;
    }

    playSound("bead");

    setChocolates((current) =>
      current.length < 9 ? [...current, type] : current,
    );
  }

  function addBerry() {
    if (phase !== "prepare" || berries >= 6) {
      return;
    }

    playSound("pop");

    setBerries((current) => Math.min(current + 1, 6));
  }

  function addCream() {
    if (phase !== "prepare" || berries === 0 || cream) {
      return;
    }

    playSound("pour");

    setCream(true);
  }

  function resetDessert() {
    if (phase !== "prepare") {
      return;
    }

    setChocolates([]);

    setBerries(0);

    setCream(false);
  }

  function keep() {
    if (!ready || phase !== "prepare" || finishing.current) {
      return;
    }

    finishing.current = true;

    playSound(choice === "chocolates" ? "box-close" : "select");

    setPhase("finish");
  }

  /*
   * Wait for the completed dessert
   * before exporting and collecting it.
   */

  useEffect(() => {
    if (phase !== "finish" || !choice) {
      return;
    }

    const timer = window.setTimeout(
      () => {
        if (!artwork.current) {
          return;
        }

        const response: DessertResponse =
          choice === "chocolates"
            ? {
                choice,

                chocolates: [...chocolates],
              }
            : {
                choice,

                strawberries: berries,

                whippedCream: true,
              };

        const next: Flight = {
          source: artwork.current.getBoundingClientRect(),

          image: serializeArtwork(artwork.current),

          response,
        };

        saveDessert(response);

        setFlight(next);

        setPhase("flying");
      },
      reduced ? 0 : 650,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, choice, chocolates, berries, reduced, saveDessert]);

  function finishCollection() {
    if (!flight) {
      return;
    }

    const response = flight.response;

    const chocolate = response.choice === "chocolates";

    const description =
      response.choice === "chocolates"
        ? chocolateTypes
            .map((type) => {
              const count = response.chocolates.filter(
                (item) => item === type,
              ).length;

              return `${type}: ${count}`;
            })
            .join("\n")
        : `${response.strawberries} strawberries and whipped cream.\nEnjoy, baby.`;

    collectGift({
      id: "birthday-dessert",

      kind: "keepsake",

      title: chocolate ? "Your chocolates" : "Strawberries and whipped cream",

      description,

      color: chocolate ? "#EBD7DC" : "#F1E6D1",

      accent: chocolate ? "#806354" : "#A87684",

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
          key={showBuilder ? "builder" : phase}
          className="treat-transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduced ? 0 : 0.55,

            ease: "easeInOut",
          }}
        >
          {/* Choose a dessert */}

          {phase === "choose" && (
            <section className="treat-scene">
              <h1 className="birthday-message">What would you like?</h1>

              <div
                className="treat-options"
                role="group"
                aria-label="Choose your dessert"
              >
                {(["chocolates", "strawberries"] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    className="treat-choice"
                    aria-pressed={choice === value}
                    onClick={() => choose(value)}
                  >
                    <div className="treat-choice-art">
                      {value === "chocolates" ? (
                        <ChocolateBox chocolates={previewChocolates} />
                      ) : (
                        <StrawberryPlate berries={6} cream />
                      )}
                    </div>

                    <span>
                      {value === "chocolates"
                        ? "Chocolates 🥰"
                        : "Strawberries and whipped cream 😜"}
                    </span>

                    <span className="treat-indicator" aria-hidden="true" />
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="button button--primary"
                disabled={!choice}
                onClick={confirmChoice}
              >
                This one
              </button>
            </section>
          )}

          {/* Conditional reaction */}

          {phase === "reaction" && choice && (
            <NarrativeSequence
              messages={[
                {
                  id: "dessert-reaction",

                  text: dessertReactions[choice],

                  animation: "fade",

                  fadeInMs: 500,
                  holdMs: 1700,
                  fadeOutMs: 550,
                  gapAfterMs: 250,
                },
              ]}
              onComplete={beginPreparation}
            />
          )}

          {/* Dessert preparation */}

          {showBuilder && choice && (
            <section className="treat-scene treat-builder">
              <h1 className="birthday-message">
                {choice === "chocolates"
                  ? "Pick your favourites."
                  : "A little treat for you."}
              </h1>

              <div
                className="treat-artwork"
                ref={artwork}
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                {choice === "chocolates" ? (
                  <ChocolateBox
                    chocolates={chocolates}
                    closed={phase !== "prepare"}
                    animated={!reduced}
                  />
                ) : (
                  <StrawberryPlate
                    berries={berries}
                    cream={cream}
                    animated={!reduced}
                  />
                )}
              </div>

              <div
                className="treat-controls"
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                {choice === "chocolates" ? (
                  <>
                    <div className="treat-ingredient-options">
                      {chocolateTypes.map((type) => (
                        <button
                          type="button"
                          className="treat-ingredient"
                          key={type}
                          disabled={
                            phase !== "prepare" || chocolates.length >= 9
                          }
                          onClick={() => addChocolate(type)}
                        >
                          <span
                            className="treat-chocolate-swatch"
                            style={{
                              background: chocolateColors[type],
                            }}
                          />

                          <span>{type}</span>
                        </button>
                      ))}
                    </div>

                    <p className="scene-description" aria-live="polite">
                      {chocolates.length} of 9 chocolates
                    </p>
                  </>
                ) : (
                  <>
                    <div className="treat-action-row">
                      <button
                        type="button"
                        className="button button--secondary"
                        disabled={phase !== "prepare" || berries >= 6}
                        onClick={addBerry}
                      >
                        Add strawberry
                      </button>

                      <button
                        type="button"
                        className="button button--secondary"
                        disabled={phase !== "prepare" || berries === 0 || cream}
                        onClick={addCream}
                      >
                        Add cream
                      </button>
                    </div>

                    <p className="scene-description" aria-live="polite">
                      {ready ? "You can save some of the cream for the bedroom.." : "As many as you like."}
                    </p>
                  </>
                )}

                <div className="treat-action-row">
                  <button
                    type="button"
                    className="treat-text-button"
                    disabled={
                      phase !== "prepare" ||
                      (chocolates.length === 0 && berries === 0)
                    }
                    onClick={resetDessert}
                  >
                    Start again
                  </button>

                  <button
                    type="button"
                    className="button button--primary"
                    disabled={!ready || phase !== "prepare"}
                    onClick={keep}
                  >
                    Collect
                  </button>
                </div>
              </div>
            </section>
          )}

          {phase === "outro" && (
            <NarrativeSequence messages={conclusion} onComplete={onComplete} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Collection animation */}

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
