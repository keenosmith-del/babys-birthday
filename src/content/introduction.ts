import type { NarrativeMessage } from "../components/animation/NarrativeSequence";

export const introductionMessages = [
  {
    id: "birthday-greeting",
    text: "Happy Birthday baby ♥️",
    animation: "stream",
    variant: "narrative",
    initialDelayMs: 600,
    characterDelayMs: 85,
    holdMs: 2800,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
  {
    id: "birthday-explanation",
    text: "I know I can't be there,\nso I built you this instead.",
    animation: "stream",
    variant: "narrative",
    initialDelayMs: 200,
    characterDelayMs: 85,
    holdMs: 3500,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
  {
    id: "birthday-anticipation",
    text: "Ready?",
    animation: "fade",
    variant: "narrative",
    fadeInMs: 650,
    holdMs: 1600,
    fadeOutMs: 650,
    gapAfterMs: 400,
  },
  {
    id: "first-gift-prompt",
    text: "Go on.. open it.",
    animation: "fade",
    variant: "scene",
    fadeInMs: 650,
    holdMs: null,
  },
] as const satisfies readonly NarrativeMessage[];
