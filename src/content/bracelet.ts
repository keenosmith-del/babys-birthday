export const BRACELET_CAPACITY = 20;

export const crystalTypes = [
  "Rose quartz",
  "Amethyst",
  "Jade",
  "Clear quartz",
  "Moonstone",
  "Obsidian",
  "Aquamarine",
  "Citrine",
  "Tiger's eye",
] as const;

export type CrystalType = (typeof crystalTypes)[number];

export interface CrystalDefinition {
  color: string;
  highlight: string;
  shadow: string;
  meaning: string;
  description: string;
}

export const crystalDetails: Record<CrystalType, CrystalDefinition> = {
  "Rose quartz": {
    color: "#D9B4BF",
    highlight: "#F0DCE2",
    shadow: "#B68F9D",

    meaning: "Love and compassion",

    description:
      "A little reminder to love yourself as much as you love others.",
  },

  Amethyst: {
    color: "#B4A5C5",
    highlight: "#DCD0E5",
    shadow: "#9483A7",

    meaning: "Peace and clarity",

    description: "For quiet moments, a peaceful mind and a little balance.",
  },

  Jade: {
    color: "#9DAF98",
    highlight: "#CCD8BF",
    shadow: "#7D9479",

    meaning: "Harmony and good fortune",

    description: "A symbol of balance, happiness and good things to come.",
  },

  "Clear quartz": {
    color: "#D9DFE1",
    highlight: "#F8FAFA",
    shadow: "#B9C5C9",

    meaning: "Clarity and positive energy",

    description: "For fresh perspectives, clear intentions and good vibes.",
  },

  Moonstone: {
    color: "#E1DBD0",
    highlight: "#F7F4EE",
    shadow: "#BCB7B0",

    meaning: "Intuition and new beginnings",

    description:
      "A little reminder to trust yourself and embrace new beginnings.",
  },

  Obsidian: {
    color: "#525155",
    highlight: "#8C898E",
    shadow: "#303034",

    meaning: "Protection and grounding",

    description:
      "Traditionally associated with protection and staying grounded.",
  },

  Aquamarine: {
    color: "#A8C2C7",
    highlight: "#D6E6E8",
    shadow: "#81A3AC",

    meaning: "Calm and courage",

    description: "A symbol of peaceful energy and quiet courage.",
  },

  Citrine: {
    color: "#D9C199",
    highlight: "#F2E4C9",
    shadow: "#B9A076",

    meaning: "Joy and abundance",

    description: "For optimism, happiness and welcoming good things.",
  },

  "Tiger's eye": {
    color: "#AA9178",
    highlight: "#D8C2A6",
    shadow: "#806B55",

    meaning: "Confidence and strength",

    description:
      "A reminder of your strength and everything you're capable of.",
  },
};

export type BeadSlot = CrystalType | null;

export const charmOptions = [
  "Heart",
  "Moon",
  "Star",
  "Initial",
  "None",
] as const;

export type CharmType = (typeof charmOptions)[number];

export type BraceletCharm =
  | {
      type: "Heart" | "Moon" | "Star" | "None";
    }
  | {
      type: "Initial";
      initial: string;
    };

export interface BraceletResponse {
  beads: CrystalType[];
  charm: BraceletCharm;
}

export function createEmptyBracelet(): BeadSlot[] {
  return Array.from({ length: BRACELET_CAPACITY }, () => null);
}

export function isCompleteBracelet(
  slots: readonly BeadSlot[],
): slots is readonly CrystalType[] {
  return (
    slots.length === BRACELET_CAPACITY && slots.every((slot) => slot !== null)
  );
}

export function describeCharm(charm: BraceletCharm): string {
  if (charm.type === "Initial") {
    return `Initial (${charm.initial})`;
  }

  return charm.type === "None" ? "No charm" : charm.type;
}
