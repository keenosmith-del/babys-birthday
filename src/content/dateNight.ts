export const movieGenres = [
  "Romance",
  "Comedy",
  "Horror",
  "Animation",
  "Thriller",
  "Adventure",
] as const;

export type MovieGenre = (typeof movieGenres)[number];

export interface GenreDefinition {
  background: string;
  accent: string;
}

export const genreDetails: Record<MovieGenre, GenreDefinition> = {
  Romance: {
    background: "#EBD7DC",
    accent: "#91636D",
  },

  Comedy: {
    background: "#E6DCC8",
    accent: "#9C8359",
  },

  Horror: {
    background: "#49484C",
    accent: "#E5E1D9",
  },

  Animation: {
    background: "#DCE6DD",
    accent: "#91A78F",
  },

  Thriller: {
    background: "#B5C1CA",
    accent: "#687E8D",
  },

  Adventure: {
    background: "#D8C6AF",
    accent: "#887B65",
  },
};

export const wheelColors = [
  "#EBD7DC",
  "#E6DCC8",
  "#D0CCD2",
  "#DCE6DD",
  "#DEE6F0",
  "#D8C6AF",
] as const;

export const snackOptions = [
  "Popcorn",
  "Chips",
  "Chocolates",
  "Sweets",
  "Ice cream",
  "Fruit",
] as const;

export type SnackType = (typeof snackOptions)[number];

export const onesieOptions = ["Bunny", "Bear", "Panda"] as const;

export type OnesieType = (typeof onesieOptions)[number];

export const onesieColors: Record<OnesieType, string> = {
  Bunny: "#E5D0D4",
  Bear: "#CDBBA6",
  Panda: "#E8E7E3",
};

export const sockOptions = ["Cream", "Dusty rose", "Charcoal"] as const;

export type SockType = (typeof sockOptions)[number];

export const sockColors: Record<SockType, string> = {
  Cream: "#E7DCC8",
  "Dusty rose": "#D4B1BA",
  Charcoal: "#666568",
};

export interface DateNightResponse {
  genre: MovieGenre;

  movieSelection: "manual" | "spinner";

  snacks: SnackType[];

  onesie: OnesieType;

  socks: SockType;
}
