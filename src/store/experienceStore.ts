import { create } from "zustand";

export type SceneId = "introduction" | "gift-box" | "coupons";

interface ExperienceState {
  currentScene: SceneId;

  advanceScene: (from: SceneId, to: SceneId) => void;

  resetExperience: () => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
  currentScene: "introduction",

  advanceScene: (from, to) =>
    set((state) => {
      if (state.currentScene !== from) {
        return state;
      }

      return {
        currentScene: to,
      };
    }),

  resetExperience: () =>
    set({
      currentScene: "introduction",
    }),
}));
