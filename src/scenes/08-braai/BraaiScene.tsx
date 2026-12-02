import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { serializeArtwork } from "../../components/animation/serializeArtwork";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { useResponseStore } from "../../store/responseStore";

import { ciderGiftId } from "../../content/braai";

import type { CiderResponse } from "../../content/braai";

import { CiderBottle } from "./BraaiIllustrations";

import "./braai.css";

type Phase = "drink" | "flying" | "collected" | "outro";

interface BraaiSceneProps {
  onComplete: () => void;
}

interface CiderFlight {
  source: DOMRect;

  image: string;

  response: CiderResponse;
}

/*
 * Return from the playful moment
 * to the more intimate narrative
 * leading into the constellation.
 */

const conclusion = [
  {
    id: "cider-hold-you",

    text: "Wish I could hold you.",

    animation: "fade",

    fadeInMs: 650,

    holdMs: 2400,

    fadeOutMs: 650,

    gapAfterMs: 300,
  },
  {
    id: "cider-look-outside",

    text: "For now, look outside.",

    animation: "fade",

    fadeInMs: 650,

    holdMs: 2000,

    fadeOutMs: 650,

    gapAfterMs: 350,
  },
] as const satisfies readonly NarrativeMessage[];

export default function BraaiScene({ onComplete }: BraaiSceneProps) {
  const [phase, setPhase] = useState<Phase>("drink");

  const [drinkOpened, setDrinkOpened] = useState(false);

  const [drinkReady, setDrinkReady] = useState(false);

  const [flight, setFlight] = useState<CiderFlight | null>(null);

  const artworkRef = useRef<HTMLDivElement>(null);

  const bottleOpened = useRef(false);

  const collectionStarted = useRef(false);

  const collectionCompleted = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const saveCider = useResponseStore((state) => state.saveCider);

  const hidden = phase === "flying" || phase === "collected";

  /*
   * Opening the bottle is a
   * deliberate, one-time action.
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
   * Let the cap and carbonation
   * animations finish before the
   * collection action appears.
   */

  useEffect(() => {
    if (phase !== "drink" || !drinkOpened || drinkReady) {
      return;
    }

    const timer = window.setTimeout(
      () => setDrinkReady(true),

      reduced ? 0 : 1200,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, drinkOpened, drinkReady, reduced]);

  /*
   * Collect the bottle directly.
   *
   * No additional review screen.
   */

  function keepDrink() {
    if (
      phase !== "drink" ||
      !drinkOpened ||
      !drinkReady ||
      !artworkRef.current ||
      collectionStarted.current
    ) {
      return;
    }

    const artwork = artworkRef.current;

    const image = serializeArtwork(artwork);

    const source = artwork.getBoundingClientRect();

    const response: CiderResponse = {
      drink: "Hunter's Gold",

      drinkOpened: true,
    };

    collectionStarted.current = true;

    saveCider(response);

    setFlight({
      image,

      source,

      response,
    });

    playSound("select");

    setPhase("flying");
  }

  function finishCollection() {
    if (!flight || collectionCompleted.current) {
      return;
    }

    collectionCompleted.current = true;

    collectGift({
      id: ciderGiftId,

      kind: "keepsake",

      title: "A little taste of home",

      description: flight.response.drink,

      color: "#E8DED0",

      accent: "#927760",

      imageDataUrl: flight.image,
    });

    setFlight(null);

    setPhase("collected");
  }

  /*
   * Let her inspect the collected
   * gift before continuing.
   */

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(
      () => setPhase("outro"),

      750,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={phase === "outro" ? "cider-outro" : "cider"}
          className="braai-transition"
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
            duration: reduced ? 0 : 0.55,

            ease: "easeInOut",
          }}
        >
          {phase === "outro" ? (
            <NarrativeSequence messages={conclusion} onComplete={onComplete} />
          ) : (
            <section className="braai-drink-scene">
              {/* Main heading and subtitle */}

              <div className="cider-heading">
                <h1 className="birthday-message">Obviously</h1>

                <p className="cider-subtitle">Can't forget the Hunter's.</p>
              </div>

              {/* Interactive bottle */}

              <div
                ref={artworkRef}
                className="cider-artwork"
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <button
                  type="button"
                  className="braai-bottle-button"
                  aria-label={
                    drinkOpened
                      ? "Hunter's Gold opened"
                      : "Open your Hunter's Gold"
                  }
                  disabled={drinkOpened || phase !== "drink"}
                  onClick={openBottle}
                >
                  <CiderBottle
                    opened={drinkOpened}
                    animated={drinkOpened && !drinkReady}
                  />
                </button>
              </div>

              {/* Opening prompt or direct collection */}

              <div
                className="cider-actions"
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <AnimatePresence mode="wait">
                  {!drinkOpened ? (
                    <motion.p
                      key="cider-instruction"
                      className="cider-instruction"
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
                        duration: reduced ? 0 : 0.25,
                      }}
                    >
                      Crack it open.
                    </motion.p>
                  ) : drinkReady ? (
                    <motion.button
                      key="cider-collect"
                      type="button"
                      className="button button--primary"
                      disabled={phase !== "drink"}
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
                        duration: reduced ? 0 : 0.35,
                      }}
                      onClick={keepDrink}
                    >
                      Cheers!
                    </motion.button>
                  ) : null}
                </AnimatePresence>
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Fly the collected bottle into her gifts */}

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
