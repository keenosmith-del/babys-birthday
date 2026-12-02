import { useEffect, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

interface InterruptedMessageProps {
  onComplete: () => void;
}

const firstMessage = "Maybe after the movie we can cuddle and fuc";

const secondMessage = "Wait.. I almost forgot something";

const homeMessage = [
  {
    id: "date-something-from-home",

    text: "You need something from home too",

    animation: "fade",

    fadeInMs: 650,

    holdMs: 2100,

    fadeOutMs: 650,

    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

const timings = {
  initialDelay: 250,

  firstCharacter: 60,

  hesitation: 850,

  backspace: 23,

  emptyPause: 350,

  secondCharacter: 70,

  secondHold: 1700,

  fadeOut: 600,

  finalGap: 150,
};

type Phase =
  | "typing-first"
  | "hesitating"
  | "backspacing"
  | "empty"
  | "typing-second"
  | "holding"
  | "fading"
  | "home";

export default function InterruptedMessage({
  onComplete,
}: InterruptedMessageProps) {
  const reduced = Boolean(useReducedMotion());

  const [phase, setPhase] = useState<Phase>("typing-first");

  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let timer: number | undefined;

    switch (phase) {
      /*
       * Type the first message
       * character by character.
       */

      case "typing-first": {
        if (reduced || visibleCount >= firstMessage.length) {
          setVisibleCount(firstMessage.length);

          setPhase("hesitating");

          break;
        }

        timer = window.setTimeout(
          () => {
            setVisibleCount((count) => count + 1);
          },

          visibleCount === 0 ? timings.initialDelay : timings.firstCharacter,
        );

        break;
      }

      /*
       * Briefly hesitate before
       * deleting the message.
       */

      case "hesitating": {
        timer = window.setTimeout(
          () => setPhase("backspacing"),

          timings.hesitation,
        );

        break;
      }

      /*
       * Backspace the entire line.
       *
       * No fade or scene transition
       * occurs during deletion.
       */

      case "backspacing": {
        if (reduced || visibleCount === 0) {
          setVisibleCount(0);

          setPhase("empty");

          break;
        }

        timer = window.setTimeout(
          () => {
            setVisibleCount((count) => Math.max(0, count - 1));
          },

          timings.backspace,
        );

        break;
      }

      /*
       * A short moment of silence
       * before changing the subject.
       */

      case "empty": {
        timer = window.setTimeout(
          () => setPhase("typing-second"),

          timings.emptyPause,
        );

        break;
      }

      /*
       * Begin typing the replacement
       * in the same position.
       */

      case "typing-second": {
        if (reduced || visibleCount >= secondMessage.length) {
          setVisibleCount(secondMessage.length);

          setPhase("holding");

          break;
        }

        timer = window.setTimeout(
          () => {
            setVisibleCount((count) => count + 1);
          },

          timings.secondCharacter,
        );

        break;
      }

      case "holding": {
        timer = window.setTimeout(
          () => setPhase("fading"),

          timings.secondHold,
        );

        break;
      }

      /*
       * Fully fade the replacement
       * before introducing the next
       * narrative message.
       */

      case "fading": {
        timer = window.setTimeout(
          () => setPhase("home"),

          reduced ? timings.finalGap : timings.fadeOut + timings.finalGap,
        );

        break;
      }

      case "home":
        break;
    }

    return () => {
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }
    };
  }, [phase, visibleCount, reduced]);

  if (phase === "home") {
    return <NarrativeSequence messages={homeMessage} onComplete={onComplete} />;
  }

  const showingFirst =
    phase === "typing-first" ||
    phase === "hesitating" ||
    phase === "backspacing";

  const message = showingFirst ? firstMessage : secondMessage;

  const visibleText = phase === "empty" ? "" : message.slice(0, visibleCount);

  return (
    <motion.div
      className="narrative-transition"
      initial={false}
      animate={{
        opacity: phase === "fading" ? 0 : 1,
      }}
      transition={{
        duration: reduced ? 0 : timings.fadeOut / 1000,

        ease: "easeInOut",
      }}
    >
      <h1
        className="birthday-message"
        aria-label={phase === "empty" ? undefined : message}
      >
        <span aria-hidden="true">{visibleText}</span>
      </h1>
    </motion.div>
  );
}
