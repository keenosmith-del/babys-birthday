export const cakeGiftId = "birthday-cake";

export const MAX_CAKE_LAYERS = 3;

export const MAX_CANDLES = 7;

export const cakeFlavours = ["Vanilla", "Chocolate", "Red velvet"] as const;

export const cakeFrostings = ["Cream", "Dusty rose", "Chocolate"] as const;

export const cakeDecorations = [
  "Cream piping",
  "Strawberries",
  "Sugar pearls",
] as const;

export type CakeFlavour = (typeof cakeFlavours)[number];

export type CakeFrosting = (typeof cakeFrostings)[number];

export type CakeDecoration = (typeof cakeDecorations)[number];

export interface CakePalette {
  top: string;
  light: string;
  base: string;
  shadow: string;
}

export const spongePalettes: Record<CakeFlavour, CakePalette> = {
  Vanilla: {
    top: "#E8CCA1",
    light: "#F0D9B5",
    base: "#DFBF90",
    shadow: "#C5A477",
  },

  Chocolate: {
    top: "#AA8873",
    light: "#B99B87",
    base: "#94715D",
    shadow: "#795846",
  },

  "Red velvet": {
    top: "#C48F91",
    light: "#D1A5A5",
    base: "#AF7779",
    shadow: "#925F63",
  },
};

export const frostingPalettes: Record<CakeFrosting, CakePalette> = {
  Cream: {
    top: "#F8F1E4",
    light: "#FFFAF1",
    base: "#F1E6D1",
    shadow: "#DCCCB0",
  },

  "Dusty rose": {
    top: "#E8CBD3",
    light: "#F1DDE2",
    base: "#DAB6C0",
    shadow: "#C39DA9",
  },

  Chocolate: {
    top: "#B79884",
    light: "#C9AA97",
    base: "#A68470",
    shadow: "#8B6B59",
  },
};

export const candleColours = [
  "#C6ACB7",
  "#C1C5B7",
  "#D8C7A4",
  "#B9C3D2",
  "#D4B6AC",
  "#C6BED3",
  "#D8D5CB",
] as const;

export interface CakeConfiguration {
  flavour: CakeFlavour;

  layers: number;

  frosting: CakeFrosting | null;

  decorations: CakeDecoration[];

  candles: number;
}

export interface CakeResponse extends CakeConfiguration {
  candlesBlownOut: boolean;

  savedAt: string;
}

export function createCakeDraft(): CakeConfiguration {
  return {
    flavour: "Vanilla",

    layers: 0,

    frosting: null,

    decorations: [],

    candles: 0,
  };
}

export function isCakeComplete(cake: CakeConfiguration): boolean {
  return (
    Number.isInteger(cake.layers) &&
    cake.layers >= 1 &&
    cake.layers <= MAX_CAKE_LAYERS &&
    cake.frosting !== null &&
    Number.isInteger(cake.candles) &&
    cake.candles >= 1 &&
    cake.candles <= MAX_CANDLES
  );
}

export function describeCake(cake: CakeConfiguration): string {
  return [
    `${cake.layers} ${
      cake.layers === 1 ? "layer" : "layers"
    } of ${cake.flavour.toLowerCase()} sponge`,

    cake.frosting ? `${cake.frosting} frosting` : "No frosting",

    cake.decorations.length
      ? cake.decorations.join(", ")
      : "Minimal decoration",

    `${cake.candles} ${
      cake.candles === 1 ? "birthday candle" : "birthday candles"
    }`,
  ].join("\n");
}
