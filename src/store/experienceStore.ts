import { create } from "zustand";

import type { LoveLetterContent } from "../content/loveLetter";

export type SceneId =
  | "introduction"
  | "gift-box"
  | "coupons"
  | "scratch-card"
  | "ring-designer"
  | "relationship-quiz"
  | "picture-of-us"
  | "love-jar"
  | "flowers"
  | "sweets"
  | "bubble-tea"
  | "bracelet"
  | "date-night"
  | "braai"
  | "constellation"
  | "treasure-hunt"
  | "love-letter"
  | "birthday-requests";

export type GiftKind = "coupon" | "keepsake";

export interface GiftItem {
  id: string;

  kind: GiftKind;

  title: string;

  description: string;

  color: string;

  accent: string;

  imageDataUrl?: string;

  notes?: readonly string[];

  letter?: LoveLetterContent;
}

export interface CollectedGift extends GiftItem {
  collectedAt: string;
}

interface ExperienceState {
  currentScene: SceneId;

  gifts: CollectedGift[];

  collectionOpen: boolean;

  advanceScene: (from: SceneId, to: SceneId) => void;

  collectGift: (gift: GiftItem) => void;

  setCollectionOpen: (open: boolean) => void;

  resetExperience: () => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  currentScene: "introduction",

  gifts: [],

  collectionOpen: false,

  advanceScene: (from, to) =>
    set((state) => {
      if (state.currentScene !== from) {
        return state;
      }

      return {
        currentScene: to,
      };
    }),

  collectGift: (gift) =>
    set((state) => {
      const alreadyCollected = state.gifts.some((item) => item.id === gift.id);

      if (alreadyCollected) {
        return state;
      }

      return {
        gifts: [
          ...state.gifts,
          {
            ...gift,
            collectedAt: new Date().toISOString(),
          },
        ],
      };
    }),

  setCollectionOpen: (open) =>
    set({
      collectionOpen: open,
    }),

  resetExperience: () =>
    set({
      currentScene: "introduction",
      gifts: [],
      collectionOpen: false,
    }),
}));
