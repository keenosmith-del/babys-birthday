export const chocolateTypes = ["Milk", "Dark", "White"] as const;

export type ChocolateType = (typeof chocolateTypes)[number];

export const chocolateColors: Record<ChocolateType, string> = {
  Milk: "#98735E",
  Dark: "#604A40",
  White: "#E5D7B9",
};

export type DessertChoice = "chocolates" | "strawberries";

export type DessertResponse =
  | {
      choice: "chocolates";
      chocolates: ChocolateType[];
    }
  | {
      choice: "strawberries";
      strawberries: number;
      whippedCream: true;
    };

export const dessertReactions: Record<DessertChoice, string> = {
  chocolates: "Hmm keeping it innocent, are we?",

  strawberries: "Good choice, baby 😏",
};
