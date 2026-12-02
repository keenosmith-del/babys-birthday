import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { serializeArtwork } from "../../components/animation/serializeArtwork";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { loveReasons } from "../../content/loveReasons";

import LoveJar from "./LoveJar";

import LoveNote from "./LoveNote";

import "./love-jar.css";

interface LoveJarSceneProps {
  onComplete: () => void;
}

type JarPhase =
  | "jar"
  | "extracting"
  | "note"
  | "returning-note"
  | "returning-jar"
  | "closing"
  | "flying"
  | "collected"
  | "exiting";

interface JarFlight {
  source: DOMRect;

  image: string;
}

export default function LoveJarScene({ onComplete }: LoveJarSceneProps) {
  const [phase, setPhase] = useState<JarPhase>("jar");

  const [noteIndex, setNoteIndex] = useState(0);

  const [readCount, setReadCount] = useState(0);

  const [flight, setFlight] = useState<JarFlight | null>(null);

  const jarRef = useRef<HTMLDivElement>(null);

  const interactionLocked = useRef(false);

  const collectionCompleted = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const isJarAvailable = phase === "jar";

  const noteVisible = phase === "note" || phase === "returning-note";

  const transferring = phase === "extracting" || phase === "returning-jar";

  const jarOpen = phase === "jar" || transferring;

  const hidden =
    phase === "flying" || phase === "collected" || phase === "exiting";

  function openNote() {
    if (!isJarAvailable || interactionLocked.current) {
      return;
    }

    interactionLocked.current = true;

    playSound("paper");

    setPhase("extracting");
  }

  function returnNote() {
    if (phase !== "note") {
      return;
    }

    playSound("paper-crumple");

    setPhase("returning-note");
  }

  function keepJar() {
    if (!isJarAvailable || readCount === 0 || interactionLocked.current) {
      return;
    }

    interactionLocked.current = true;

    playSound("box-close");

    setPhase("closing");
  }

  /*
   * Paper transfer and opening.
   *
   * Returning the paper restores the
   * full contents of the jar.
   */

  useEffect(() => {
    let timer: number | undefined;

    switch (phase) {
      case "extracting":
        timer = window.setTimeout(
          () => setPhase("note"),

          reduced ? 0 : 550,
        );

        break;

      case "note":
        timer = window.setTimeout(
          () => playSound("paper-unfold"),

          reduced ? 0 : 340,
        );

        break;

      case "returning-note":
        timer = window.setTimeout(
          () => setPhase("returning-jar"),

          reduced ? 0 : 670,
        );

        break;

      case "returning-jar":
        timer = window.setTimeout(
          () => {
            setReadCount((current) => current + 1);

            setNoteIndex((current) => (current + 1) % loveReasons.length);

            interactionLocked.current = false;

            setPhase("jar");
          },
          reduced ? 0 : 900,
        );

        break;

      default:
        break;
    }

    return () => {
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }
    };
  }, [phase, reduced]);

  /*
   * Close the oak lid, then capture
   * the complete jar as an offline
   * SVG keepsake.
   */

  useEffect(() => {
    if (phase !== "closing") {
      return;
    }

    const timer = window.setTimeout(
      () => {
        const artwork = jarRef.current;

        if (!artwork) {
          interactionLocked.current = false;

          setPhase("jar");

          return;
        }

        try {
          const image = serializeArtwork(artwork);

          setFlight({
            source: artwork.getBoundingClientRect(),

            image,
          });

          setPhase("flying");
        } catch {
          /*
           * Preserve the ability to
           * collect if SVG capture fails.
           */

          interactionLocked.current = false;

          setPhase("jar");
        }
      },
      reduced ? 50 : 520,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, reduced]);

  function finishCollection() {
    if (!flight || collectionCompleted.current) {
      return;
    }

    collectionCompleted.current = true;

    collectGift({
      id: "love-jar",

      kind: "keepsake",

      title: "Reasons why I love you",

      description: `${loveReasons.length} little reminders of how much I love you.`,

      color: "#F1E6D1",

      accent: "#A18B68",

      imageDataUrl: flight.image,

      notes: [...loveReasons],
    });

    setFlight(null);

    setPhase("collected");
  }

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(
      () => setPhase("exiting"),

      700,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  useEffect(() => {
    if (phase !== "exiting") {
      return;
    }

    const timer = window.setTimeout(
      onComplete,

      reduced ? 0 : 650,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, reduced, onComplete]);

  return (
    <>
      <motion.section
        className="love-jar-scene"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: phase === "exiting" ? 0 : 1,
        }}
        transition={{
          duration: reduced ? 0 : 0.6,
        }}
      >
        <h1 className="birthday-message">Reasons why I love you.</h1>

        <AnimatePresence mode="wait">
          {noteVisible ? (
            <LoveNote
              key={`note-${noteIndex}`}
              message={loveReasons[noteIndex]}
              index={noteIndex}
              returning={phase === "returning-note"}
              onReturn={returnNote}
            />
          ) : (
            <motion.div
              key="jar"
              className="love-jar-content"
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
                duration: reduced ? 0 : 0.3,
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
                    reduced || !isJarAvailable
                      ? undefined
                      : {
                          scale: 1.025,
                        }
                  }
                  whileTap={
                    reduced || !isJarAvailable
                      ? undefined
                      : {
                          scale: 0.98,
                        }
                  }
                  onClick={openNote}
                >
                  <LoveJar
                    open={jarOpen}
                    noteCount={loveReasons.length - (transferring ? 1 : 0)}
                    transfer={
                      phase === "extracting"
                        ? "out"
                        : phase === "returning-jar"
                          ? "in"
                          : undefined
                    }
                    noteVariant={noteIndex}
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
                    ? "Pick a note."
                    : "Pick another whenever you like."}
                </p>

                {readCount > 0 && (
                  <motion.button
                    type="button"
                    className="button button--primary"
                    disabled={!isJarAvailable}
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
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

      {phase === "flying" && flight && (
        <CollectAnimation source={flight.source} onComplete={finishCollection}>
          <img
            className="love-jar-flight-image"
            src={flight.image}
            alt=""
            draggable={false}
          />
        </CollectAnimation>
      )}
    </>
  );
}
