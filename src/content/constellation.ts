export const constellationKeyId = "birthday-little-key";

export const constellationWidth = 300;

export const constellationHeight = 265;

export const constellationStars = [
  { x: 150, y: 72 },
  { x: 112, y: 40 },
  { x: 65, y: 43 },
  { x: 35, y: 78 },
  { x: 39, y: 117 },
  { x: 81, y: 161 },
  { x: 150, y: 225 },
  { x: 219, y: 161 },
  { x: 261, y: 117 },
  { x: 265, y: 78 },
  { x: 235, y: 43 },
  { x: 188, y: 40 },
] as const;

export const constellationStarCount = constellationStars.length;

export const backgroundStars = Array.from({ length: 100 }, (_, index) => ({
  x: 1 + ((index * 137.507) % 98),

  y: 1 + ((index * 73.719) % 98),

  size: index % 13 === 0 ? 3 : index % 4 === 0 ? 2 : 1,

  opacity: 0.12 + ((index * 17) % 48) / 100,

  delay: ((index * 29) % 45) / 10,
}));
