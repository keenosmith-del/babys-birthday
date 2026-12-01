export const metals = ["Gold", "Silver"] as const;

export const stones = ["Diamond", "Sapphire", "Emerald", "Ruby"] as const;

export const shapes = ["Oval", "Round", "Emerald", "Pear"] as const;

export type RingMetal = (typeof metals)[number];

export type RingStone = (typeof stones)[number];

export type RingShape = (typeof shapes)[number];

export interface RingMeasurement {
  innerDiameterMm: number;
  innerCircumferenceMm: number;
  measurementCalibrated: boolean;
  pixelsPerMm: number;
}

export interface RingDesign {
  metal: RingMetal;
  stone: RingStone;
  shape: RingShape;
}

export interface RingSpecification extends RingMeasurement, RingDesign {}

export const defaultRingDesign: RingDesign = {
  metal: "Gold",
  stone: "Diamond",
  shape: "Oval",
};

export const metalColors: Record<RingMetal, string> = {
  Gold: "#C5AE80",
  Silver: "#B9BEC5",
};

export const stoneColors: Record<RingStone, string> = {
  Diamond: "#DFE5E8",
  Sapphire: "#A4B5CA",
  Emerald: "#A0BBAA",
  Ruby: "#C8A0AA",
};

export const stoneAccents: Record<RingStone, string> = {
  Diamond: "#B4C0C6",
  Sapphire: "#778DA8",
  Emerald: "#718F7E",
  Ruby: "#A47A86",
};

export const stoneShapes: Record<RingShape, string> = {
  Oval: "M0 -25 C24 -25 24 25 0 25 C-24 25 -24 -25 0 -25Z",

  Round: "M0 -22 A22 22 0 1 1 0 22 A22 22 0 1 1 0 -22Z",

  Emerald: "M-12 -23 H12 L18 -17 V17 L12 23 H-12 L-18 17 V-17Z",

  Pear: "M0 -27 C8 -14 22 0 19 12 C17 29 -17 29 -19 12 C-22 0 -8 -14 0 -27Z",
};
