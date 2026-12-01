import type { GiftItem } from "../store/experienceStore";

export const scratchCardSecrets = {
  passphrase: "Under the same sky.",

  combination: "0212",

  keyClue: "Find the little key. You'll know it when you see it.",

  reminder: "Remember these. You'll need them later.",
} as const;

export const scratchCardGift: GiftItem = {
  id: "secret-scratch-card",

  kind: "keepsake",

  title: "Secret scratch card",

  description: [
    `Secret passphrase:`,
    scratchCardSecrets.passphrase,
    "",
    `Secret combination:`,
    scratchCardSecrets.combination,
    "",
    scratchCardSecrets.keyClue,
  ].join("\n"),

  color: "#E7DCC8",
  accent: "#8D7B5C",
};
