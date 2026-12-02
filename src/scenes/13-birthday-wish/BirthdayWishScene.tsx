import { useCallback, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import { serializeArtwork } from "../../components/animation/serializeArtwork";

import { useExperienceStore } from "../../store/experienceStore";

import { useResponseStore } from "../../store/responseStore";

import { cakeGiftId, describeCake, isCakeComplete } from "../../content/cake";

import type { CakeConfiguration } from "../../content/cake";

import CakeIllustration from "../12-cake-builder/CakeIllustration";

import CandleSequence from "./CandleSequence";

import "../12-cake-builder/cake.css";

import "./birthday-wish.css";

const finalMessage = [
  {
    id: "birthday-wish-known",

    text: "I already know what you wished for 🙄",

    animation: "stream",

    initialDelayMs: 150,

    characterDelayMs: 55,

    holdMs: 1800,

    fadeOutMs: 500,

    gapAfterMs: 150,
  },
] as const satisfies readonly NarrativeMessage[];

interface BirthdayWishSceneProps {
  onComplete: () => void;
}

interface CompletedWishProps {
  cake: CakeConfiguration;

  onComplete: () => void;
}

function CompletedWish({ cake, onComplete }: CompletedWishProps) {
  const [showMessage, setShowMessage] = useState(false);

  const artworkRef = useRef<HTMLDivElement>(null);

  const cakeCollected = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const setWishDark = useExperienceStore((state) => state.setWishDark);

  const collectGift = useExperienceStore((state) => state.collectGift);

  const setCollectionOpen = useExperienceStore(
    (state) => state.setCollectionOpen,
  );

  const saveCake = useResponseStore((state) => state.saveCake);

  /*
   * All candles have been blown out.
   *
   * Fade the application to charcoal
   * and preserve the completed cake.
   */

  const extinguishLights = useCallback(() => {
    setCollectionOpen(false);

    setWishDark(true);

    if (cakeCollected.current) {
      return;
    }

    cakeCollected.current = true;

    saveCake({
      ...cake,

      decorations: [...cake.decorations],

      candlesBlownOut: true,

      savedAt: new Date().toISOString(),
    });

    /*
     * Serialize a separate static
     * illustration without flames,
     * smoke or darkening effects.
     */

    const imageDataUrl = artworkRef.current
      ? serializeArtwork(artworkRef.current)
      : undefined;

    collectGift({
      id: cakeGiftId,

      kind: "keepsake",

      title: "Your birthday cake",

      description: [
        "Made by you, for your birthday.",

        "",

        describeCake(cake),

        "",

        "One very special wish.",
      ].join("\n"),

      color: "#F1E6D1",

      accent: "#A18B68",

      imageDataUrl,
    });
  }, [cake, collectGift, saveCake, setCollectionOpen, setWishDark]);

  const revealMessage = useCallback(() => {
    setShowMessage(true);
  }, []);

  return (
    <>
      {/* Clean static keepsake source */}

      <div
        ref={artworkRef}
        className="birthday-wish-keepsake-source"
        aria-hidden="true"
      >
        <CakeIllustration cake={cake} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={showMessage ? "wish-message" : "candle-sequence"}
          className="birthday-wish-transition"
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

            ease: "easeInOut",
          }}
        >
          {showMessage ? (
            <NarrativeSequence
              messages={finalMessage}
              onComplete={onComplete}
            />
          ) : (
            <CandleSequence
              cake={cake}
              onDark={extinguishLights}
              onComplete={revealMessage}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default function BirthdayWishScene({
  onComplete,
}: BirthdayWishSceneProps) {
  const cake = useExperienceStore((state) => state.activeCake);

  const advanceScene = useExperienceStore((state) => state.advanceScene);

  /*
   * Normally the scene controller
   * only reaches this scene after
   * a complete cake has been made.
   *
   * This guard also supports local
   * development and manual testing.
   */

  if (!cake || !isCakeComplete(cake)) {
    return (
      <section className="birthday-wish-scene">
        <h1 className="birthday-message">First, we need your cake.</h1>

        <button
          type="button"
          className="button button--primary"
          onClick={() => advanceScene("birthday-wish", "cake-builder")}
        >
          Make your cake
        </button>
      </section>
    );
  }

  return <CompletedWish cake={cake} onComplete={onComplete} />;
}
