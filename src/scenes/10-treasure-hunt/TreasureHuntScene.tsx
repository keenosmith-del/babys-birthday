import { useCallback, useEffect, useRef, useState } from "react";

import type { FormEvent } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { KeyRound, Hash, LockKeyhole, Check, Sun } from "lucide-react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { scratchCardSecrets } from "../../content/scratchCard";

import { constellationKeyId } from "../../content/constellation";

import KeyIllustration from "../09-constellation/KeyIllustration";

import CombinationLock from "./CombinationLock";

import SealedEnvelope from "./SealedEnvelope";

import "./treasure-hunt.css";

const introduction = [
  {
    id: "private-letter-introduction",

    text: "I've been keeping something for you.",

    animation: "fade",

    fadeInMs: 650,
    holdMs: 2200,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
] as const satisfies readonly NarrativeMessage[];

type Phase =
  | "introduction"
  | "sealed"
  | "key"
  | "turning-key"
  | "combination"
  | "passphrase"
  | "unlocked"
  | "light";

interface TreasureHuntSceneProps {
  onComplete: () => void;
}

const locks = [
  {
    label: "Key",
    Icon: KeyRound,
  },
  {
    label: "Combination",
    Icon: Hash,
  },
  {
    label: "Passphrase",
    Icon: LockKeyhole,
  },
] as const;

/*
 * Ignore case, punctuation and
 * unnecessary whitespace.
 */

function normalisePassphrase(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .trim()
    .replace(/\s+/g, " ");
}

interface LockProgressProps {
  completed: number;
}

function LockProgress({ completed }: LockProgressProps) {
  return (
    <div
      className="private-lock-progress"
      aria-label={`${completed} of 3 locks released`}
    >
      {locks.map(({ label, Icon }, index) => {
        const done = index < completed;

        const active = index === completed;

        const StatusIcon = done ? Check : Icon;

        return (
          <div
            key={label}
            className={[
              "private-lock-status",

              done ? "private-lock-status--complete" : "",

              active ? "private-lock-status--active" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-label={done ? `${label}: unlocked` : `${label}: locked`}
          >
            <StatusIcon size={19} strokeWidth={1.6} />

            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function TreasureHuntScene({
  onComplete,
}: TreasureHuntSceneProps) {
  const [phase, setPhase] = useState<Phase>("introduction");

  const [digits, setDigits] = useState<number[]>([0, 0, 0, 0]);

  const [phrase, setPhrase] = useState("");

  const [error, setError] = useState("");

  const turningRef = useRef(false);

  const lightActivated = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const hasKey = useExperienceStore((state) =>
    state.gifts.some((gift) => gift.id === constellationKeyId),
  );

  const setCollectionOpen = useExperienceStore(
    (state) => state.setCollectionOpen,
  );

  const showEnvelope = useCallback(() => {
    setPhase("sealed");
  }, []);

  const completedLocks =
    phase === "combination"
      ? 1
      : phase === "passphrase"
        ? 2
        : phase === "unlocked" || phase === "light"
          ? 3
          : 0;

  const unlocked = phase === "unlocked" || phase === "light";

  const envelopePhase = phase === "sealed" || unlocked;

  const heading =
    phase === "sealed"
      ? "For your eyes only."
      : phase === "key" || phase === "turning-key"
        ? "You have something for this."
        : phase === "combination"
          ? "The combination?"
          : phase === "passphrase"
            ? "And the magic words?"
            : phase === "unlocked"
              ? "This one's a little more personal."
              : "You'll need a little light for this.";

  function beginUnlocking() {
    playSound("select");

    setError("");

    setPhase("key");
  }

  function useKey() {
    if (phase !== "key" || !hasKey || turningRef.current) {
      return;
    }

    turningRef.current = true;

    playSound("select");

    setError("");

    setPhase("turning-key");
  }

  /*
   * Animate inserting and turning
   * the previously collected key.
   */

  useEffect(() => {
    if (phase !== "turning-key") {
      return;
    }

    const timer = window.setTimeout(
      () => {
        playSound("unlock");

        turningRef.current = false;

        setPhase("combination");
      },
      reduced ? 0 : 1150,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, reduced]);

  function changeCombination(next: number[]) {
    setDigits(next);

    setError("");
  }

  function unlockCombination() {
    if (phase !== "combination") {
      return;
    }

    if (digits.join("") !== scratchCardSecrets.combination) {
      setError("Check your scratch card, baby.");

      playSound("select");

      return;
    }

    playSound("unlock");

    setError("");

    setPhase("passphrase");
  }

  function unlockPassphrase(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (phase !== "passphrase") {
      return;
    }

    const supplied = normalisePassphrase(phrase);

    const expected = normalisePassphrase(scratchCardSecrets.passphrase);

    if (supplied !== expected) {
      setError("It's in your collection, baby.");

      playSound("select");

      return;
    }

    playSound("unlock");

    setError("");

    setPhase("unlocked");
  }

  /*
   * Reveal the new heart seal.
   *
   * Do not switch back to the
   * light theme automatically.
   */

  useEffect(() => {
    if (phase !== "unlocked") {
      return;
    }

    const timer = window.setTimeout(() => {
      setPhase("light");
    }, 2400);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase]);

  function openCollection() {
    playSound("select");

    setCollectionOpen(true);
  }

  /*
   * This deliberate interaction
   * is the only route into the
   * illuminated love-letter scene.
   */

  function turnOnLight() {
    if (phase !== "light" || lightActivated.current) {
      return;
    }

    lightActivated.current = true;

    playSound("pop");

    onComplete();
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={phase === "introduction" ? "introduction" : "unlocking"}
        className="private-letter-transition"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: reduced ? 0 : 0.6,

          ease: "easeInOut",
        }}
      >
        {phase === "introduction" ? (
          <NarrativeSequence
            messages={introduction}
            onComplete={showEnvelope}
          />
        ) : (
          <section className="private-letter-scene">
            {/* Sequential narrative headings */}

            <div className="private-letter-heading">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={heading}
                  className="birthday-message"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reduced ? 0 : 0.4,
                  }}
                >
                  {heading}
                </motion.h1>
              </AnimatePresence>
            </div>

            {/* Envelope or active lock */}

            <div className="private-letter-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={
                    envelopePhase
                      ? "envelope"
                      : phase === "turning-key"
                        ? "key"
                        : phase
                  }
                  className="private-letter-stage-content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reduced ? 0 : 0.4,
                  }}
                >
                  {/* Original and released envelope */}

                  {envelopePhase && (
                    <div className="private-envelope-artwork">
                      <SealedEnvelope unlocked={unlocked} reveal={unlocked} />
                    </div>
                  )}

                  {/* Silver key interaction */}

                  {(phase === "key" || phase === "turning-key") && (
                    <div className="private-key-mechanism">
                      <LockKeyhole
                        size={68}
                        strokeWidth={1.25}
                        className="private-key-lock"
                      />

                      <motion.div
                        className="private-key-artwork"
                        initial={false}
                        animate={
                          phase === "turning-key"
                            ? reduced
                              ? {
                                  opacity: 0,
                                }
                              : {
                                  x: [0, 42, 42, 42],

                                  rotate: [0, 35, 95, 95],

                                  opacity: [1, 1, 1, 0],
                                }
                            : {
                                x: 0,
                                rotate: 0,
                                opacity: 1,
                              }
                        }
                        transition={{
                          duration: reduced ? 0 : 1.05,

                          ease: "easeInOut",
                        }}
                      >
                        <KeyIllustration />
                      </motion.div>
                    </div>
                  )}

                  {/* Combination wheels */}

                  {phase === "combination" && (
                    <CombinationLock
                      value={digits}
                      onChange={changeCombination}
                    />
                  )}

                  {/* Passphrase */}

                  {phase === "passphrase" && (
                    <form
                      id="private-passphrase-form"
                      className="private-passphrase-form"
                      onSubmit={unlockPassphrase}
                    >
                      <LockKeyhole size={31} strokeWidth={1.4} />

                      <input
                        type="text"
                        className="private-passphrase-input"
                        aria-label="Secret passphrase"
                        placeholder="Our little secret..."
                        value={phrase}
                        maxLength={120}
                        autoComplete="off"
                        spellCheck={false}
                        onChange={(event) => {
                          setPhrase(event.target.value);

                          setError("");
                        }}
                      />
                    </form>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Lock progress */}

            <div className="private-progress-space">
              <AnimatePresence>
                {phase !== "light" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.4,
                    }}
                  >
                    <LockProgress completed={completedLocks} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Actions and gentle guidance */}

            <div className="private-letter-actions">
              <AnimatePresence mode="wait">
                <motion.div
                  key={phase}
                  className="private-action-content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reduced ? 0 : 0.35,
                  }}
                >
                  {phase === "sealed" && (
                    <button
                      type="button"
                      className="button button--primary"
                      onClick={beginUnlocking}
                    >
                      Unlock
                    </button>
                  )}

                  {phase === "key" && (
                    <>
                      <button
                        type="button"
                        className="button button--primary"
                        disabled={!hasKey}
                        onClick={useKey}
                      >
                        Use your key
                      </button>

                      {!hasKey && (
                        <p className="private-feedback">
                          You need the little silver key first.
                        </p>
                      )}
                    </>
                  )}

                  {phase === "turning-key" && (
                    <p className="private-feedback">Just a little turn...</p>
                  )}

                  {phase === "combination" && (
                    <>
                      <button
                        type="button"
                        className="button button--primary"
                        onClick={unlockCombination}
                      >
                        Unlock
                      </button>

                      <button
                        type="button"
                        className="private-collection-link"
                        onClick={openCollection}
                      >
                        Check your scratch card
                      </button>
                    </>
                  )}

                  {phase === "passphrase" && (
                    <>
                      <button
                        type="submit"
                        form="private-passphrase-form"
                        className="button button--primary"
                        disabled={!phrase.trim()}
                      >
                        Unlock
                      </button>

                      <button
                        type="button"
                        className="private-collection-link"
                        onClick={openCollection}
                      >
                        Check your scratch card
                      </button>
                    </>
                  )}

                  {phase === "unlocked" && (
                    <p className="private-feedback">Just for you.</p>
                  )}

                  {phase === "light" && (
                    <button
                      type="button"
                      className="button button--primary private-light-button"
                      onClick={turnOnLight}
                    >
                      <Sun size={18} strokeWidth={1.6} />
                      Turn on the light
                    </button>
                  )}

                  <p className="private-feedback private-error" role="status">
                    {error}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
