import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { serializeArtwork } from "../../components/animation/serializeArtwork";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { useResponseStore } from "../../store/responseStore";

import { braaiGiftId } from "../../content/braai";

import type { BraaiFood, BraaiResponse } from "../../content/braai";

import BraaiBuilder from "./BraaiBuilder";

import { CiderBottle, BraaiPackage } from "./BraaiIllustrations";

import "./braai.css";

type Phase =
  | "introduction"
  | "building"
  | "drink-introduction"
  | "drink"
  | "finished"
  | "flying"
  | "collected"
  | "outro";

interface BraaiSceneProps {
  onComplete: () => void;
}

interface BraaiFlight {
  source: DOMRect;
  image: string;
  response: BraaiResponse;
}

const introduction = [
  {
    id: "braai-after-call",

    text: "Wait.. I just thought of this after our call this morning.",

    animation: "stream",

    initialDelayMs: 150,
    characterDelayMs: 48,
    holdMs: 2300,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
  {
    id: "braai-home",

    text: "You need something from home too.",

    animation: "fade",

    fadeInMs: 650,
    holdMs: 2100,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
] as const satisfies readonly NarrativeMessage[];

const drinkIntroduction = [
  {
    id: "braai-obviously",

    text: "And obviously...",

    animation: "fade",

    fadeInMs: 600,
    holdMs: 1500,
    fadeOutMs: 600,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

/*
 * These messages were previously
 * at the end of the movie-night scene.
 *
 * Moving them here preserves the
 * transition into the constellation.
 */

const conclusion = [
  {
    id: "braai-look-outside",

    text: "For now, look outside.",

    animation: "fade",

    fadeInMs: 600,
    holdMs: 2000,
    fadeOutMs: 600,
    gapAfterMs: 250,
  },
  {
    id: "braai-same-sky",

    text: "We're still under the same sky.",

    animation: "stream",

    initialDelayMs: 150,
    characterDelayMs: 65,
    holdMs: 2500,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
] as const satisfies readonly NarrativeMessage[];

export default function BraaiScene({ onComplete }: BraaiSceneProps) {
  const [phase, setPhase] = useState<Phase>("introduction");

  const [foods, setFoods] = useState<BraaiFood[]>([]);

  const [drinkOpened, setDrinkOpened] = useState(false);

  const [drinkReady, setDrinkReady] = useState(false);

  const [flight, setFlight] = useState<BraaiFlight | null>(null);

  const bottleOpened = useRef(false);

  const artworkRef = useRef<HTMLDivElement>(null);

  const collectionStarted = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const saveBraai = useResponseStore((state) => state.saveBraai);

  const beginBuilding = useCallback(() => {
    setPhase("building");
  }, []);

  const revealDrink = useCallback(() => {
    setPhase("drink");
  }, []);

  function confirmPlate() {
    if (phase !== "building" || foods.length === 0) {
      return;
    }

    /*
     * If she returns to edit the
     * plate after opening her drink,
     * preserve the opened bottle.
     */

    setPhase(drinkOpened ? "drink" : "drink-introduction");
  }

  /*
   * Opening the bottle is deliberate.
   * The effect cannot play twice.
   */

  function openBottle() {
    if (phase !== "drink" || bottleOpened.current) {
      return;
    }

    bottleOpened.current = true;

    playSound("bottle-open");

    setDrinkOpened(true);
  }

  /*
   * Allow the metallic cap and fizz
   * animation to finish before
   * enabling the next action.
   */

  useEffect(() => {
    if (phase !== "drink" || !drinkOpened || drinkReady) {
      return;
    }

    const timer = window.setTimeout(
      () => setDrinkReady(true),

      reduced ? 0 : 1150,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, drinkOpened, drinkReady, reduced]);

  function finishMeal() {
    if (phase !== "drink" || !drinkReady || foods.length === 0) {
      return;
    }

    playSound("select");

    setPhase("finished");
  }

  const response: BraaiResponse = {
    foods: [...foods],

    drink: "Hunter's Gold",

    drinkOpened,
  };

  function keepMeal() {
    if (
      phase !== "finished" ||
      !drinkOpened ||
      foods.length === 0 ||
      !artworkRef.current ||
      collectionStarted.current
    ) {
      return;
    }

    const image = serializeArtwork(artworkRef.current);

    const source = artworkRef.current.getBoundingClientRect();

    collectionStarted.current = true;

    saveBraai(response);

    setFlight({
      image,
      source,
      response,
    });

    playSound("select");

    setPhase("flying");
  }

  function finishCollection() {
    if (!flight) {
      return;
    }

    const description = [
      "A birthday braai plate, made just for you.",

      "",

      ...flight.response.foods,

      "",

      flight.response.drink,
    ].join("\n");

    collectGift({
      id: braaiGiftId,

      kind: "keepsake",

      title: "A little taste of home",

      description,

      color: "#E8DED0",

      accent: "#927760",

      imageDataUrl: flight.image,
    });

    setFlight(null);

    setPhase("collected");
  }

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(() => setPhase("outro"), 900);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  const finishedPhase =
    phase === "finished" || phase === "flying" || phase === "collected";

  const hidden = phase === "flying" || phase === "collected";

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={finishedPhase ? "finished" : phase}
          className="braai-transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduced ? 0 : 0.55,

            ease: "easeInOut",
          }}
        >
          {/* Surprise introduction */}

          {phase === "introduction" && (
            <NarrativeSequence
              messages={introduction}
              onComplete={beginBuilding}
            />
          )}

          {/* Interactive South African braai */}

          {phase === "building" && (
            <BraaiBuilder
              foods={foods}
              onChange={setFoods}
              onContinue={confirmPlate}
            />
          )}

          {/* Don't forget the drink */}

          {phase === "drink-introduction" && (
            <NarrativeSequence
              messages={drinkIntroduction}
              onComplete={revealDrink}
            />
          )}

          {/* Open the Hunter's Gold */}

          {phase === "drink" && (
            <section className="braai-drink-scene">
              <h1 className="birthday-message">
                Don't forget the Hunter's Gold.
              </h1>

              <button
                type="button"
                className="braai-bottle-button"
                aria-label={
                  drinkOpened
                    ? "Hunter's Gold opened"
                    : "Open your Hunter's Gold"
                }
                disabled={drinkOpened}
                onClick={openBottle}
              >
                <CiderBottle opened={drinkOpened} animated={!drinkReady} />
              </button>

              <div className="braai-drink-message">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={drinkOpened ? "cheers" : "instruction"}
                    className="scene-description"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.35,
                    }}
                  >
                    {drinkOpened ? "Cheers, baby." : "Go on.. open it."}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="braai-navigation">
                <button
                  type="button"
                  className="braai-text-button"
                  disabled={drinkOpened && !drinkReady}
                  onClick={() => {
                    playSound("select");

                    setPhase("building");
                  }}
                >
                  Back
                </button>

                <button
                  type="button"
                  className="button button--primary"
                  disabled={!drinkReady}
                  onClick={finishMeal}
                >
                  Lovely
                </button>
              </div>
            </section>
          )}

          {/* Completed meal and cider */}

          {finishedPhase && (
            <section className="braai-finished-scene">
              <h1 className="birthday-message">
                Now that feels a little more like home.
              </h1>

              <motion.div
                ref={artworkRef}
                className="braai-package-artwork"
                initial={{
                  opacity: 0,

                  y: reduced ? 0 : 10,
                }}
                animate={{
                  opacity: 1,

                  y: 0,
                }}
                transition={{
                  duration: reduced ? 0 : 0.65,
                }}
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <BraaiPackage response={response} />
              </motion.div>

              <div
                className="braai-package-details"
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <p className="braai-meal-summary">{foods.join(" · ")}</p>

                <p className="scene-description">
                  And a Hunter's Gold, of course.
                </p>

                <div className="braai-navigation">
                  <button
                    type="button"
                    className="braai-text-button"
                    disabled={phase !== "finished"}
                    onClick={() => {
                      playSound("select");

                      setPhase("building");
                    }}
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    className="button button--primary"
                    disabled={phase !== "finished"}
                    onClick={keepMeal}
                  >
                    Keep this
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Transition into the night sky */}

          {phase === "outro" && (
            <NarrativeSequence messages={conclusion} onComplete={onComplete} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Send her braai plate to the collection */}

      {phase === "flying" && flight && (
        <CollectAnimation source={flight.source} onComplete={finishCollection}>
          <img
            className="braai-flight-image"
            src={flight.image}
            alt=""
            draggable={false}
          />
        </CollectAnimation>
      )}
    </>
  );
}
