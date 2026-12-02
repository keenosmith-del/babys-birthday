import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

interface BirthdayRequestsSceneProps {
  onComplete: () => void;
}

const messages = [
  {
    id: "birthday-anything-else",

    text: "Anything else you want for your birthday that I forgot?",

    animation: "stream",

    initialDelayMs: 150,
    characterDelayMs: 55,
    holdMs: 3000,
    fadeOutMs: 650,
    gapAfterMs: 350,
  },
  {
    id: "birthday-actually",

    text: "Actually...",

    animation: "fade",

    fadeInMs: 600,
    holdMs: 1400,
    fadeOutMs: 600,
    gapAfterMs: 300,
  },
  {
    id: "birthday-wish-soon",

    text: "You'll get to make a wish soon.",

    animation: "fade",

    fadeInMs: 650,
    holdMs: 2400,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
  {
    id: "birthday-need-cake",

    text: "But first, we need a birthday cake.",

    animation: "stream",

    initialDelayMs: 100,
    characterDelayMs: 55,
    holdMs: 2200,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
] as const satisfies readonly NarrativeMessage[];

export default function BirthdayRequestsScene({
  onComplete,
}: BirthdayRequestsSceneProps) {
  return <NarrativeSequence messages={messages} onComplete={onComplete} />;
}
