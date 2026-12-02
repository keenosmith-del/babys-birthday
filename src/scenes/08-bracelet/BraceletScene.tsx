import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { serializeArtwork } from "../../components/animation/serializeArtwork";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { useResponseStore } from "../../store/responseStore";

import {
  createEmptyBracelet,
  isCompleteBracelet,
  crystalTypes,
  crystalDetails,
} from "../../content/bracelet";

import type {
  BeadSlot,
  CrystalType,
  BraceletResponse,
} from "../../content/bracelet";

import BraceletBuilder from "./BraceletBuilder";

import BraceletIllustration from "./BraceletIllustration";

import "./bracelet.css";

const braceletIntroduction = [
  {
    id: "bracelet-make",

    text: "Let's make you a bracelet ♥️",

    animation: "stream",

    initialDelayMs: 150,
    characterDelayMs: 55,
    holdMs: 1600,
    fadeOutMs: 550,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

const braceletConclusion = [
  {
    id: "bracelet-moonlight",

    text: "Remember to charge that under the moonlight tonight, okay?",

    animation: "fade",

    fadeInMs: 650,
    holdMs: 3000,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
] as const satisfies readonly NarrativeMessage[];

interface BraceletSceneProps {
  onComplete: () => void;
}

type BraceletPhase =
  | "introduction"
  | "building"
  | "finished"
  | "flying"
  | "collected"
  | "outro";

interface BraceletFlight {
  source: DOMRect;

  image: string;

  response: BraceletResponse;
}

export default function BraceletScene({ onComplete }: BraceletSceneProps) {
  const [phase, setPhase] = useState<BraceletPhase>("introduction");

  const [slots, setSlots] = useState<BeadSlot[]>(createEmptyBracelet);

  const [history, setHistory] = useState<BeadSlot[][]>([]);

  const [flight, setFlight] = useState<BraceletFlight | null>(null);

  const artworkRef = useRef<HTMLDivElement>(null);

  const collectionStarted = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const saveBracelet = useResponseStore((state) => state.saveBracelet);

  const beginBuilding = useCallback(() => {
    setPhase("building");
  }, []);

  /*
   * Keep the full editing history
   * outside the builder so it survives
   * navigation to the charm scene.
   */

  function updateBracelet(next: BeadSlot[]) {
    if (phase !== "building") {
      return;
    }

    const changed = next.some((slot, index) => slot !== slots[index]);

    if (!changed) {
      return;
    }

    setHistory((current) => [...current.slice(-99), [...slots]]);

    setSlots([...next]);
  }

  function undoBracelet() {
    if (phase !== "building" || history.length === 0) {
      return;
    }

    const previous = history[history.length - 1];

    setSlots([...previous]);

    setHistory((current) => current.slice(0, -1));
  }

  function resetBracelet() {
    updateBracelet(createEmptyBracelet());
  }

  function confirmBracelet() {
    if (phase !== "building" || !isCompleteBracelet(slots)) {
      return;
    }

    playSound("reveal");

    setPhase("finished");
  }

  function returnToBuilder() {
    if (phase !== "finished") {
      return;
    }

    playSound("select");

    setPhase("building");
  }

  /*
   * Save the completed bracelet
   * and begin its collection flight.
   */

  function keepBracelet() {
    if (
      phase !== "finished" ||
      !artworkRef.current ||
      !isCompleteBracelet(slots) ||
      collectionStarted.current
    ) {
      return;
    }

    const beads = slots.filter((slot): slot is CrystalType => slot !== null);

    const response: BraceletResponse = {
      beads,
    };

    const image = serializeArtwork(artworkRef.current);

    const source = artworkRef.current.getBoundingClientRect();

    collectionStarted.current = true;

    saveBracelet(response);

    setFlight({
      source,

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

    const { response } = flight;

    /*
     * Show a concise crystal summary
     * in the collection.
     *
     * The exact arrangement remains
     * available in the saved response.
     */

    const crystalSummary = crystalTypes
      .map((crystal) => ({
        crystal,

        count: response.beads.filter((bead) => bead === crystal).length,
      }))
      .filter((item) => item.count > 0)
      .map((item) => `${item.crystal} × ${item.count}`);

    const description = [
      "Your own combination of crystals.",

      "",

      ...crystalSummary,
    ].join("\n");

    collectGift({
      id: "birthday-bracelet",

      kind: "keepsake",

      title: "Your crystal bracelet",

      description,

      color: "#F1E6D1",

      accent: "#A18B68",

      imageDataUrl: flight.image,
    });

    setFlight(null);

    setPhase("collected");
  }

  /*
   * Allow the gift collection to settle
   * before continuing to the moonlight
   * messages.
   */

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(() => {
      playSound("star");

      setPhase("outro");
    }, 750);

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
          className="bracelet-scene-transition"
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
          {phase === "introduction" && (
            <NarrativeSequence
              messages={braceletIntroduction}
              onComplete={beginBuilding}
            />
          )}

          {phase === "building" && (
            <BraceletBuilder
              slots={slots}
              canUndo={history.length > 0}
              onChange={updateBracelet}
              onUndo={undoBracelet}
              onReset={resetBracelet}
              onContinue={confirmBracelet}
            />
          )}

          {finishedPhase && (
            <section className="bracelet-finished-scene">
              <motion.h1
                className="birthday-message"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  duration: reduced ? 0 : 0.55,
                }}
              >
                Check out your new arm candy 😎
              </motion.h1>

              {/* Finished design */}

              <motion.div
                ref={artworkRef}
                className="bracelet-finished-artwork"
                initial={{
                  opacity: 0,

                  scale: reduced ? 1 : 0.92,

                  y: reduced ? 0 : 12,
                }}
                animate={{
                  opacity: 1,

                  scale: 1,

                  y: 0,
                }}
                transition={{
                  duration: reduced ? 0 : 0.65,

                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <BraceletIllustration slots={slots} />
              </motion.div>

              <div
                className="bracelet-finished-details"
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <p className="bracelet-finished-crystals">
                  {crystalTypes
                    .filter((crystal) => slots.includes(crystal))
                    .map((crystal) => (
                      <span key={crystal} className="bracelet-finished-crystal">
                        <span
                          className="bracelet-finished-crystal-dot"
                          style={{
                            background: crystalDetails[crystal].color,
                          }}
                        />

                        {crystal}
                      </span>
                    ))}
                </p>

                <div className="bracelet-navigation">
                  <button
                    type="button"
                    className="bracelet-text-action"
                    disabled={phase !== "finished"}
                    onClick={returnToBuilder}
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    className="button button--primary"
                    disabled={phase !== "finished"}
                    onClick={keepBracelet}
                  >
                    Keep this
                  </button>
                </div>
              </div>
            </section>
          )}

          {phase === "outro" && (
            <NarrativeSequence
              messages={braceletConclusion}
              onComplete={onComplete}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Collect the finished bracelet */}

      {phase === "flying" && flight && (
        <CollectAnimation source={flight.source} onComplete={finishCollection}>
          <img
            className="bracelet-flight-image"
            src={flight.image}
            alt=""
            draggable={false}
          />
        </CollectAnimation>
      )}
    </>
  );
}
