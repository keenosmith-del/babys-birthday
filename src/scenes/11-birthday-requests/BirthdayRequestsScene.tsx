import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

interface BirthdayRequestsSceneProps {
  onComplete: () => void;
}

const messages = [
  {
    id: "birthday-cake-surprise",

    text: "You thought I forgot about your cake huh?",

    animation: "fade",

    fadeInMs: 550,

    holdMs: 2200,

    fadeOutMs: 550,

    gapAfterMs: 150,
  },
] as const satisfies readonly NarrativeMessage[];

export default function BirthdayRequestsScene({
  onComplete,
}: BirthdayRequestsSceneProps) {
  return <NarrativeSequence messages={messages} onComplete={onComplete} />;
}
