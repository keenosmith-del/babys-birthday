import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { loveReasons } from "../../content/loveReasons";

import LoveJar from "./LoveJar";
import LoveNote from "./LoveNote";

import "./love-jar.css";

interface LoveJarSceneProps {
  onComplete: () => void;
}

type JarPhase = "jar" | "note" | "closing" | "flying" | "collected" | "exiting";

export default function LoveJarScene({ onComplete }: LoveJarSceneProps) {
  const [phase, setPhase] = useState<JarPhase>("jar");

  const [noteIndex, setNoteIndex] = useState(0);

  const [readCount, setReadCount] = useState(0);

  const [source, setSource] = useState<DOMRect | null>(null);

  const jarRef = useRef<HTMLDivElement>(null);

  const reduced = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const isJarAvailable = phase === "jar";

  const hidden =
    phase === "flying" || phase === "collected" || phase === "exiting";

  function openNote() {
    if (!isJarAvailable) {
      return;
    }

    playSound("paper");

    setPhase("note");
  }

  function returnNote() {
    playSound("paper");

    setReadCount((current) => current + 1);

    setNoteIndex((current) => (current + 1) % loveReasons.length);

    setPhase("jar");
  }

  function keepJar() {
    if (!isJarAvailable || readCount === 0) {
      return;
    }

    playSound("box-close");

    setPhase("closing");
  }

  /*
   * Close the lid before the jar flies
   * into the collection.
   */

  useEffect(() => {
    if (phase !== "closing") {
      return;
    }

    const timer = window.setTimeout(
      () => {
        const rect = jarRef.current?.getBoundingClientRect();

        if (!rect) {
          return;
        }

        setSource(rect);

        setPhase("flying");
      },
      reduced ? 0 : 480,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, reduced]);

  function finishCollection() {
    collectGift({
      id: "love-jar",

      kind: "keepsake",

      title: "Reasons why I love you",

      description: "Twenty little reminders of how much I love you.",

      color: "#EBD7DC",

      accent: "#91636D",

      notes: [...loveReasons],
    });

    setSource(null);

    setPhase("collected");
  }

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(() => {
      setPhase("exiting");
    }, 700);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  useEffect(() => {
    if (phase !== "exiting") {
      return;
    }

    const timer = window.setTimeout(onComplete, reduced ? 0 : 650);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, reduced, onComplete]);

  return (
    <>
      <motion.section
        className="love-jar-scene"
        initial={{ opacity: 0 }}
        animate={{
          opacity: phase === "exiting" ? 0 : 1,
        }}
        transition={{
          duration: reduced ? 0 : 0.6,
        }}
      >
        <h1 className="birthday-message">Reasons why I love you.</h1>

        <AnimatePresence mode="wait">
          {phase === "note" ? (
            <LoveNote
              key={`note-${noteIndex}`}
              message={loveReasons[noteIndex]}
              index={noteIndex}
              onReturn={returnNote}
            />
          ) : (
            <motion.div
              key="jar"
              className="love-jar-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduced ? 0 : 0.35,
              }}
            >
              <div
                ref={jarRef}
                className="love-jar-stage"
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <motion.button
                  type="button"
                  className="love-jar-button"
                  aria-label="Open a love note"
                  disabled={!isJarAvailable}
                  whileHover={
                    reduced || !isJarAvailable ? undefined : { scale: 1.025 }
                  }
                  whileTap={
                    reduced || !isJarAvailable ? undefined : { scale: 0.98 }
                  }
                  onClick={openNote}
                >
                  <LoveJar
                    open={phase === "jar"}
                    noteCount={loveReasons.length}
                  />
                </motion.button>
              </div>

              <div
                className="love-jar-actions"
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <p className="scene-description">
                  {readCount === 0
                    ? "Pick a little note."
                    : "Pick another whenever you like."}
                </p>

                {readCount > 0 && (
                  <motion.button
                    type="button"
                    className="button button--primary"
                    disabled={!isJarAvailable}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: reduced ? 0 : 0.3,
                    }}
                    onClick={keepJar}
                  >
                    Keep the jar
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {phase === "flying" && source && (
        <CollectAnimation source={source} onComplete={finishCollection}>
          <LoveJar open={false} noteCount={loveReasons.length} />
        </CollectAnimation>
      )}
    </>
  );
}
