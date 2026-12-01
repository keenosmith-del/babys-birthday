import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { defaultRingDesign, metalColors } from "../../content/ringOptions";

import type { RingDesign, RingMeasurement } from "../../content/ringOptions";

import { useExperienceStore } from "../../store/experienceStore";

import { useResponseStore } from "../../store/responseStore";

import RingSizer from "./RingSizer";

import RingConfigurator from "./RingConfigurator";

import RingBox from "./RingBox";

import "./ring-designer.css";

import { playSound } from "../../components/audio/audioEngine";

const ringIntroduction = [
  {
    id: "ring-help",

    text: "Now I need your help.",

    animation: "stream",

    initialDelayMs: 150,

    characterDelayMs: 60,

    holdMs: 1500,

    fadeOutMs: 550,

    gapAfterMs: 200,
  },
  {
    id: "ring-instruction",

    text: "Go find one of your rings.",

    animation: "stream",

    initialDelayMs: 150,

    characterDelayMs: 60,

    holdMs: 1800,

    fadeOutMs: 550,

    gapAfterMs: 200,
  },
  {
    id: "ring-finger",

    text: "Ring finger, specifically 😉",

    animation: "fade",

    fadeInMs: 500,

    holdMs: 1800,

    fadeOutMs: 550,

    gapAfterMs: 200,
  },
] as const satisfies readonly NarrativeMessage[];

const ringConclusion = [
  {
    id: "ring-interesting-choice",

    text: "Interesting choice..",

    animation: "stream",

    initialDelayMs: 150,

    characterDelayMs: 65,

    holdMs: 1500,

    fadeOutMs: 550,

    gapAfterMs: 300,
  },
  {
    id: "ring-personal-reference",

    text: "Okay that was more for my\nown personal reference 😏",

    animation: "fade",

    fadeInMs: 650,

    holdMs: 3000,

    fadeOutMs: 650,

    gapAfterMs: 400,
  },
  {
    id: "ring-transition",

    text: "Anyway...",

    animation: "fade",

    fadeInMs: 500,

    holdMs: 1300,

    fadeOutMs: 600,

    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

type RingPhase =
  | "introduction"
  | "waiting"
  | "sizing"
  | "designing"
  | "box"
  | "closing"
  | "flying"
  | "collected"
  | "outro";

interface RingDesignerSceneProps {
  onComplete: () => void;
}

export default function RingDesignerScene({
  onComplete,
}: RingDesignerSceneProps) {
  const [phase, setPhase] = useState<RingPhase>("introduction");

  const [measurement, setMeasurement] = useState<RingMeasurement | null>(null);

  const [design, setDesign] = useState<RingDesign>({
    ...defaultRingDesign,
  });

  const [source, setSource] = useState<DOMRect | null>(null);

  const boxRef = useRef<HTMLDivElement>(null);

  const reducedMotion = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const saveRing = useResponseStore((state) => state.saveRing);

  const finishIntroduction = useCallback(() => {
    setPhase("waiting");
  }, []);

  function confirmMeasurement(value: RingMeasurement) {
    setMeasurement(value);

    setPhase("designing");
  }

  function confirmDesign() {
    if (!measurement) {
      return;
    }

    saveRing({
      ...measurement,
      ...design,
    });

    setPhase("box");
  }

  /*
   * Wait until the jewellery box has
   * closed before beginning its flight.
   */

  useEffect(() => {
    if (phase !== "closing") {
      return;
    }

    const timeoutId = window.setTimeout(
      () => {
        const rect = boxRef.current?.getBoundingClientRect();

        if (!rect) {
          return;
        }

        setSource(rect);

        setPhase("flying");
      },
      reducedMotion ? 0 : 520,
    );

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [phase, reducedMotion]);

  function completeCollection() {
    if (!measurement) {
      return;
    }

    const description = [
      `Metal: ${design.metal}`,

      `Stone: ${design.stone}`,

      `Shape: ${design.shape}`,

      "",

      `Inner diameter: ${measurement.innerDiameterMm.toFixed(1)} mm`,

      `Inner circumference: ${measurement.innerCircumferenceMm.toFixed(1)} mm`,

      measurement.measurementCalibrated
        ? "Screen calibrated"
        : "Estimated measurement",
    ].join("\n");

    collectGift({
      id: "custom-ring",

      kind: "keepsake",

      title: "Your ring",

      description,

      color: design.metal === "Gold" ? "#F1E6D1" : "#E8EBEE",

      accent: metalColors[design.metal],
    });

    setSource(null);

    setPhase("collected");
  }

  /*
   * Allow the collection animation
   * and bounce to complete.
   */

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setPhase("outro");
    }, 650);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [phase, collectionOpen]);

  if (phase === "introduction") {
    return (
      <NarrativeSequence
        messages={ringIntroduction}
        onComplete={finishIntroduction}
      />
    );
  }

  const isBoxPhase =
    phase === "box" ||
    phase === "closing" ||
    phase === "flying" ||
    phase === "collected";

  const viewKey = isBoxPhase ? "box" : phase;

  const boxHidden = phase === "flying" || phase === "collected";

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={viewKey}
          className="ring-scene-transition"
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
            duration: reducedMotion ? 0 : 0.55,

            ease: "easeInOut",
          }}
        >
          {phase === "waiting" && (
            <div className="ring-waiting">
              <h1 className="birthday-message">I'll wait.</h1>

              <motion.button
                type="button"
                className="button button--primary"
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: reducedMotion ? 0 : 0.6,
                }}
                onClick={() => setPhase("sizing")}
              >
                I've got it
              </motion.button>
            </div>
          )}

          {phase === "sizing" && (
            <RingSizer
              initialMeasurement={measurement}
              onConfirm={confirmMeasurement}
            />
          )}

          {phase === "designing" && measurement && (
            <RingConfigurator
              design={design}
              measurement={measurement}
              onChange={setDesign}
              onBack={() => setPhase("sizing")}
              onConfirm={confirmDesign}
            />
          )}

          {isBoxPhase && (
            <section className="ring-confirmation">
              <h1 className="birthday-message">Noted.</h1>

              <div
                ref={boxRef}
                className="ring-box-stage"
                style={{
                  visibility: boxHidden ? "hidden" : "visible",
                }}
              >
                <RingBox design={design} closed={phase !== "box"} />
              </div>

              <div className="ring-confirmation-details">
                <p className="ring-confirmation-summary">
                  {design.metal}
                  {" · "}
                  {design.stone}
                  {" · "}
                  {design.shape}
                </p>
              </div>

              <button
                type="button"
                className="button button--primary"
                disabled={phase !== "box"}
                style={{
                  visibility: boxHidden ? "hidden" : "visible",
                }}
                onClick={() => {
                  playSound("box-close");

                  setPhase("closing");
                }}
              >
                Collect
              </button>
            </section>
          )}

          {phase === "outro" && (
            <NarrativeSequence
              messages={ringConclusion}
              onComplete={onComplete}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {phase === "flying" && source && (
        <CollectAnimation source={source} onComplete={completeCollection}>
          <RingBox design={design} closed />
        </CollectAnimation>
      )}
    </>
  );
}
