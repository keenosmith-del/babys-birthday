import { useCallback, useEffect, useState } from "react";

import { useReducedMotion } from "motion/react";

import StreamedText from "./StreamedText";
import FadeTransition from "./FadeTransition";

export interface NarrativeMessage {
  id: string;
  text: string;
  animation: "stream" | "fade";
  variant?: "narrative" | "scene";
  initialDelayMs?: number;
  characterDelayMs?: number;
  fadeInMs?: number;
  holdMs: number | null;
  fadeOutMs?: number;
  gapAfterMs?: number;
}

interface NarrativeSequenceProps {
  messages: readonly NarrativeMessage[];
}

interface NarrativeStepProps {
  message: NarrativeMessage;
  onAdvance: () => void;
}

type NarrativePhase = "enter" | "read" | "exit" | "gap";

function NarrativeStep({ message, onAdvance }: NarrativeStepProps) {
  const [phase, setPhase] = useState<NarrativePhase>("enter");

  const reducedMotion = Boolean(useReducedMotion());

  const {
    text,
    animation,
    variant = "narrative",
    initialDelayMs = 300,
    characterDelayMs = 85,
    fadeInMs = 650,
    holdMs,
    fadeOutMs = 650,
    gapAfterMs = 300,
  } = message;

  const beginReading = useCallback(() => {
    setPhase((currentPhase) =>
      currentPhase === "enter" ? "read" : currentPhase,
    );
  }, []);

  const handleAnimationComplete = useCallback(() => {
    if (phase === "enter" && animation === "fade") {
      setPhase("read");
    }

    if (phase === "exit") {
      setPhase("gap");
    }
  }, [phase, animation]);

  /*
   * Preserve progression when the operating system
   * requests reduced motion.
   */

  useEffect(() => {
    if (!reducedMotion) {
      return;
    }

    if (phase === "enter" && animation === "fade") {
      setPhase("read");
    }

    if (phase === "exit") {
      setPhase("gap");
    }
  }, [reducedMotion, phase, animation]);

  /*
   * Start the reading period only after the text
   * has finished streaming or fading in.
   *
   * A null hold duration keeps the current message
   * visible indefinitely.
   */

  useEffect(() => {
    if (phase !== "read" || holdMs === null) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setPhase("exit");
    }, holdMs);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [phase, holdMs]);

  /*
   * Introduce a brief blank interval only after
   * the outgoing fade has completed.
   */

  useEffect(() => {
    if (phase !== "gap") {
      return;
    }

    const timeoutId = window.setTimeout(onAdvance, gapAfterMs);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [phase, gapAfterMs, onAdvance]);

  if (phase === "gap") {
    return null;
  }

  const className =
    variant === "scene"
      ? "birthday-message birthday-message--scene"
      : "birthday-message";

  return (
    <FadeTransition
      visible={phase !== "exit"}
      fadeIn={animation === "fade" && !reducedMotion}
      enterDurationMs={reducedMotion ? 0 : fadeInMs}
      exitDurationMs={reducedMotion ? 0 : fadeOutMs}
      onAnimationComplete={handleAnimationComplete}
    >
      <h1 className={className} aria-label={text}>
        {animation === "stream" ? (
          <StreamedText
            text={text}
            initialDelayMs={initialDelayMs}
            characterDelayMs={characterDelayMs}
            instant={reducedMotion}
            onComplete={beginReading}
          />
        ) : (
          <span aria-hidden="true">{text}</span>
        )}
      </h1>
    </FadeTransition>
  );
}

export default function NarrativeSequence({
  messages,
}: NarrativeSequenceProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  const advanceMessage = useCallback(() => {
    setMessageIndex((currentIndex) => currentIndex + 1);
  }, []);

  const currentMessage = messages[messageIndex];

  if (!currentMessage) {
    return null;
  }

  return (
    <NarrativeStep
      key={currentMessage.id}
      message={currentMessage}
      onAdvance={advanceMessage}
    />
  );
}
