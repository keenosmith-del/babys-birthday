import type { NarrativeMessage } from "../components/animation/NarrativeSequence";

export const finalGiftId = "birthday-wish-baby";

export const finalGift = {
  id: finalGiftId,

  kind: "keepsake",

  title: "Your baby",

  description: "Yours. No expiry. ♥️",

  color: "#EBD7DC",

  accent: "#91636D",
} as const;

export const finaleIntroduction = [
  {
    id: "finale-fine",
    text: "Fine...",
    animation: "fade",
    fadeInMs: 650,
    holdMs: 1600,
    fadeOutMs: 650,
    gapAfterMs: 350,
  },
  {
    id: "finale-birthday",
    text: "Since it's your birthday.",
    animation: "stream",
    initialDelayMs: 150,
    characterDelayMs: 70,
    holdMs: 2200,
    fadeOutMs: 700,
    gapAfterMs: 500,
  },
] as const satisfies readonly NarrativeMessage[];

export const finaleConclusion = [
  {
    id: "finale-not-quite-there",
    text: "I know it's not quite the same as having me there.",
    animation: "fade",
    fadeInMs: 650,
    holdMs: 2800,
    fadeOutMs: 650,
    gapAfterMs: 350,
  },
  {
    id: "finale-special-day",
    text: "But I hope I made your day a little more special.",
    animation: "stream",
    initialDelayMs: 100,
    characterDelayMs: 65,
    holdMs: 2800,
    fadeOutMs: 650,
    gapAfterMs: 350,
  },
  {
    id: "finale-happy-birthday",
    text: "Happy Birthday, baby.",
    animation: "fade",
    fadeInMs: 800,
    holdMs: 2700,
    fadeOutMs: 750,
    gapAfterMs: 500,
  },
] as const satisfies readonly NarrativeMessage[];

export const finaleClosingMessage = "I love you. ♥️";
