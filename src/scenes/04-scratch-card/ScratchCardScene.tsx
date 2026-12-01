import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

const scratchCardIntroduction = [
  {
    id: "coupon-completion",

    text: "You can use those later 🤭",

    animation: "fade",

    variant: "narrative",

    fadeInMs: 500,

    holdMs: 2000,

    fadeOutMs: 600,

    gapAfterMs: 250,
  },
  {
    id: "scratch-card-introduction",

    text: "Here's your next gift.",

    animation: "stream",

    variant: "narrative",

    initialDelayMs: 150,

    characterDelayMs: 65,

    holdMs: null,
  },
] as const satisfies readonly NarrativeMessage[];

export default function ScratchCardScene() {
  return <NarrativeSequence messages={scratchCardIntroduction} />;
}
