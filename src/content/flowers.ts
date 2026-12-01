export const flowerOptions = ["Roses", "Tulips", "Carnations"] as const;

export type FlowerType = (typeof flowerOptions)[number];

export const flowerPalettes: Record<
  FlowerType,
  readonly [string, string, string]
> = {
  Roses: ["#B9828D", "#D2A3AA", "#DDB9BF"],

  Tulips: ["#D4A5AE", "#E0BAA6", "#EBDDD1"],

  Carnations: ["#C78F9E", "#DAB0B9", "#E7CCD0"],
};

export const flowerReactions: Record<FlowerType, string> = {
  Roses: "I thought you'd choose carnations 😔",

  Tulips: "I thought you'd choose carnations 😔",

  Carnations: "I knew you'd choose carnations 🤭",
};
