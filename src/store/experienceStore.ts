import { create } from "zustand";
import { persist } from "zustand/middleware";

export type SceneId = "introduction" | "gift-box" | "coupons" | "scratch-card";

export type GiftKind = "coupon" | "keepsake";

export interface GiftItem {
  id: string;
  kind: GiftKind;
  title: string;
  description: string;
  color: string;
  accent: string;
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

export const useExperienceStore = create<ExperienceState>()(
  persist(
    (set) => ({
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
          const alreadyCollected = state.gifts.some(
            (item) => item.id === gift.id,
          );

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
    }),
    {
      name: "babys-birthday-experience",

      version: 1,

      partialize: (state) => ({
        gifts: state.gifts,
      }),
    },
  ),
);
