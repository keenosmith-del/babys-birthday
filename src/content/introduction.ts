import type { NarrativeMessage } from "../components/animation/NarrativeSequence";

export const introductionMessages = [
  {
    id: "birthday-greeting",
    text: "Happy Birthday baby ♥️",
    animation: "stream",
    variant: "narrative",
    initialDelayMs: 600,
    characterDelayMs: 85,
    holdMs: 2000,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
  {
    id: "birthday-teasing",

    text: "Yooooooo, you're getting old 😭",

    animation: "fade",

    variant: "narrative",

    fadeInMs: 500,
    holdMs: 2000,
    fadeOutMs: 500,
    gapAfterMs: 250,
  },
  {
    id: "birthday-kidding",

    text: "Kidding 🥰",

    animation: "fade",

    variant: "narrative",

    fadeInMs: 500,
    holdMs: 1500,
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
    holdMs: 1600,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
  {
    id: "birthday-anticipation",
    text: "I've put together some of your favourite things ♥️",
    animation: "fade",
    variant: "narrative",
    fadeInMs: 650,
    holdMs: 2000,
    fadeOutMs: 650,
    gapAfterMs: 400,
  },
] as const satisfies readonly NarrativeMessage[];
