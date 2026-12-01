import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import CollectAnimation from "../../components/animation/CollectAnimation";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { useResponseStore } from "../../store/responseStore";

import {
  flowerOptions,
  flowerReactions,
  flowerPalettes,
} from "../../content/flowers";

import type { FlowerType } from "../../content/flowers";

import FlowerBouquet from "./FlowerBouquet";

import "./flowers.css";

interface FlowersSceneProps {
  onComplete: () => void;
}

type FlowerPhase = "choosing" | "chosen" | "flying" | "collected" | "outro";

const flowerConclusion = [
  {
    id: "flowers-cheesy",

    text: "Okay, enough of me being cheesy.",

    animation: "fade",

    fadeInMs: 600,
    holdMs: 2000,
    fadeOutMs: 600,
    gapAfterMs: 250,
  },
  {
    id: "flowers-sweet",

    text: "Let's get you something sweet.",

    animation: "stream",

    initialDelayMs: 100,
    characterDelayMs: 55,
    holdMs: 1500,
    fadeOutMs: 600,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

export default function FlowersScene({ onComplete }: FlowersSceneProps) {
  const [phase, setPhase] = useState<FlowerPhase>("choosing");

  const [selected, setSelected] = useState<FlowerType | null>(null);

  const [source, setSource] = useState<DOMRect | null>(null);

  const [imageDataUrl, setImageDataUrl] = useState<string | undefined>();

  const bouquetRef = useRef<HTMLDivElement>(null);

  const collectionStarted = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const saveFlower = useResponseStore((state) => state.saveFlower);

  function selectFlower(flower: FlowerType) {
    if (selected !== flower) {
      playSound("select");
    }

    setSelected(flower);
  }

  function confirmFlower() {
    if (!selected) {
      return;
    }

    playSound("select");

    saveFlower(selected);

    setPhase("chosen");
  }

  function keepFlowers() {
    if (!selected || !bouquetRef.current || collectionStarted.current) {
      return;
    }

    collectionStarted.current = true;

    /*
     * Retain the actual selected bouquet
     * as an image inside the collection.
     */

    const svg = bouquetRef.current.querySelector("svg");

    if (svg) {
      const clone = svg.cloneNode(true) as SVGSVGElement;

      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");

      clone.setAttribute("width", "360");
      clone.setAttribute("height", "480");

      clone.removeAttribute("class");

      const markup = new XMLSerializer().serializeToString(clone);

      setImageDataUrl(
        `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`,
      );
    }

    setSource(bouquetRef.current.getBoundingClientRect());

    setPhase("flying");
  }

  function finishCollection() {
    if (!selected) {
      return;
    }

    collectGift({
      id: "birthday-flowers",

      kind: "keepsake",

      title: `A bouquet of ${selected.toLowerCase()}`,

      description: "Flowers for my baby. ♥",

      color: "#EBD7DC",

      accent: flowerPalettes[selected][0],

      imageDataUrl,
    });

    setSource(null);

    setPhase("collected");
  }

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(() => {
      setPhase("outro");
    }, 700);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  const chosenPhase =
    phase === "chosen" || phase === "flying" || phase === "collected";

  const viewKey = chosenPhase ? "chosen" : phase;

  const hidden = phase === "flying" || phase === "collected";

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={viewKey}
          className="flower-scene-transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduced ? 0 : 0.55,
            ease: "easeInOut",
          }}
        >
          {phase === "choosing" && (
            <section className="flower-selection">
              <h1 className="birthday-message">Flowers for my baby.</h1>

              <div
                className="flower-options"
                role="group"
                aria-label="Choose your flowers"
              >
                {flowerOptions.map((flower, index) => (
                  <motion.button
                    key={flower}
                    type="button"
                    className={[
                      "flower-option",
                      selected === flower ? "flower-option--selected" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-pressed={selected === flower}
                    initial={{
                      opacity: 0,
                      y: reduced ? 0 : 12,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: reduced ? 0 : 0.4,
                      delay: reduced ? 0 : index * 0.12,
                    }}
                    onClick={() => selectFlower(flower)}
                  >
                    <motion.div
                      className="flower-option-artwork"
                      whileHover={reduced ? undefined : { scale: 1.045 }}
                      whileTap={reduced ? undefined : { scale: 0.98 }}
                    >
                      <FlowerBouquet flower={flower} />
                    </motion.div>

                    <span className="flower-option-name">{flower}</span>

                    <span
                      className="flower-selection-indicator"
                      aria-hidden="true"
                    >
                      {selected === flower && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            duration: reduced ? 0 : 0.2,
                          }}
                        />
                      )}
                    </span>
                  </motion.button>
                ))}
              </div>

              <button
                type="button"
                className="button button--primary"
                disabled={!selected}
                onClick={confirmFlower}
              >
                These ones
              </button>
            </section>
          )}

          {chosenPhase && selected && (
            <section className="flower-confirmation">
              <motion.h1
                className="birthday-message"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: reduced ? 0 : 0.65,
                }}
              >
                {flowerReactions[selected]}
              </motion.h1>

              <motion.div
                ref={bouquetRef}
                className="flower-bouquet-stage"
                initial={{
                  opacity: 0,
                  y: reduced ? 0 : 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: reduced ? 0 : 0.25,
                  duration: reduced ? 0 : 0.6,
                }}
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <FlowerBouquet flower={selected} />
              </motion.div>

              <div
                className="flower-confirmation-actions"
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <motion.p
                  className="scene-description"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: reduced ? 0 : 0.6,
                    duration: reduced ? 0 : 0.4,
                  }}
                >
                  For you, baby.
                </motion.p>

                <motion.button
                  type="button"
                  className="button button--primary"
                  disabled={phase !== "chosen"}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: reduced ? 0 : 0.85,
                    duration: reduced ? 0 : 0.4,
                  }}
                  onClick={keepFlowers}
                >
                  Collect
                </motion.button>
              </div>
            </section>
          )}

          {phase === "outro" && (
            <NarrativeSequence
              messages={flowerConclusion}
              onComplete={onComplete}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {phase === "flying" && source && selected && (
        <CollectAnimation source={source} onComplete={finishCollection}>
          <FlowerBouquet flower={selected} />
        </CollectAnimation>
      )}
    </>
  );
}
