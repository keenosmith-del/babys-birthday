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
  onComplete?: () => void;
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
  onComplete,
}: NarrativeSequenceProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  const advanceMessage = useCallback(() => {
    const isFinalMessage = messageIndex === messages.length - 1;

    if (isFinalMessage) {
      setMessageIndex(messages.length);
      onComplete?.();
      return;
    }

    setMessageIndex(messageIndex + 1);
  }, [messageIndex, messages.length, onComplete]);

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
