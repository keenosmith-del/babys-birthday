import type { NarrativeMessage } from "../components/animation/NarrativeSequence";

export const finalGiftId = "birthday-wish-baby";

export const finalGift = {
  id: finalGiftId,

  kind: "keepsake",

  title: "Your baby",

  description: "Yours. No expiry ♥️",

  color: "#EBD7DC",

  accent: "#91636D",
} as const;

export const finaleSurprise = [
  {
    id: "finale-surprise",

    text: "Surprise, baby.",

    animation: "fade",

    fadeInMs: 450,

    holdMs: 1400,

    fadeOutMs: 450,

    gapAfterMs: 100,
  },
] as const satisfies readonly NarrativeMessage[];

export const finaleConclusion = [
  {
    id: "finale-happy-birthday",

    text: "Happy Birthday, baby.",

    animation: "fade",

    fadeInMs: 600,

    holdMs: 2000,

    fadeOutMs: 600,

    gapAfterMs: 150,
  },
] as const satisfies readonly NarrativeMessage[];

export const finaleClosingMessage = "I love you ♥️";
