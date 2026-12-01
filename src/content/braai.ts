export const braaiFoods = [
  "Boerewors",
  "Chicken",
  "Chops",
  "Garlic bread",
  "Potato salad",
] as const;

export type BraaiFood = (typeof braaiFoods)[number];

export const braaiGiftId = "birthday-braai";

export interface BraaiFoodDefinition {
  description: string;
  onGrill: boolean;
  color: string;
}

export const braaiFoodDetails: Record<BraaiFood, BraaiFoodDefinition> = {
  Boerewors: {
    description: "A proper coil of boerewors",
    onGrill: true,
    color: "#92634A",
  },

  Chicken: {
    description: "Marinated braai chicken",
    onGrill: true,
    color: "#C49A72",
  },

  Chops: {
    description: "Grilled lamb chops",
    onGrill: true,
    color: "#AC826B",
  },

  "Garlic bread": {
    description: "Toasted garlic butter bread",
    onGrill: false,
    color: "#D6B78A",
  },

  "Potato salad": {
    description: "Creamy potato salad",
    onGrill: false,
    color: "#E6DCC2",
  },
};

export interface BraaiResponse {
  foods: BraaiFood[];
  drink: "Hunter's Gold";
  drinkOpened: boolean;
}

export interface ArtworkPosition {
  x: number;
  y: number;
  scale: number;
}

/*
 * Positions use the native coordinate
 * system of the 840 × 420 braai board.
 */

export const braaiSourcePositions: Record<BraaiFood, ArtworkPosition> = {
  Boerewors: {
    x: 145,
    y: 164,
    scale: 1.12,
  },

  Chicken: {
    x: 269,
    y: 142,
    scale: 0.96,
  },

  Chops: {
    x: 333,
    y: 198,
    scale: 0.96,
  },

  "Garlic bread": {
    x: 485,
    y: 167,
    scale: 0.95,
  },

  "Potato salad": {
    x: 485,
    y: 302,
    scale: 0.98,
  },
};

/*
 * Independent plate positions allow
 * her to select food in any order.
 */

export const braaiPlatePositions: Record<BraaiFood, ArtworkPosition> = {
  Boerewors: {
    x: -42,
    y: -35,
    scale: 0.72,
  },

  Chicken: {
    x: 46,
    y: -38,
    scale: 0.66,
  },

  Chops: {
    x: 45,
    y: 34,
    scale: 0.66,
  },

  "Garlic bread": {
    x: -54,
    y: 40,
    scale: 0.64,
  },

  "Potato salad": {
    x: -7,
    y: 67,
    scale: 0.54,
  },
};

export const braaiPlateCentre = {
  x: 693,
  y: 232,
} as const;
