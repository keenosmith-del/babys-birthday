export const teaFlavours = [
  "Brown sugar",
  "Milk tea",
  "Matcha",
  "Taro",
  "Strawberry",
] as const;

export const teaToppings = ["Tapioca pearls", "Popping boba", "Jelly"] as const;

export const iceLevels = ["No ice", "Less ice", "Normal ice"] as const;

export type TeaFlavour = (typeof teaFlavours)[number];

export type TeaTopping = (typeof teaToppings)[number];

export type IceLevel = (typeof iceLevels)[number];

export interface BubbleTeaResponse {
  flavour: TeaFlavour;

  topping: TeaTopping;

  ice: IceLevel;
}

export const teaColors: Record<TeaFlavour, string> = {
  "Brown sugar": "#C7AD8D",

  "Milk tea": "#DED0B7",

  Matcha: "#B4C1A0",

  Taro: "#C4B6D0",

  Strawberry: "#E4C3CC",
};
