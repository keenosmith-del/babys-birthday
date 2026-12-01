import { create } from "zustand";

import { persist } from "zustand/middleware";

import type { RingSpecification } from "../content/ringOptions";

import type { QuizAnswer } from "../content/relationshipQuiz";

import type { FlowerType } from "../content/flowers";

import type { DessertResponse } from "../content/sweets";

import type { BubbleTeaResponse } from "../content/bubbleTea";

export interface SavedRingResponse extends RingSpecification {
  savedAt: string;
}

export interface SavedPicture {
  imageDataUrl: string;
  caption: string;
  savedAt: string;
}

interface ResponseState {
  ring: SavedRingResponse | null;

  quizAnswers: QuizAnswer[];

  picture: SavedPicture | null;

  flower: FlowerType | null;

  dessert: DessertResponse | null;

  bubbleTea: BubbleTeaResponse | null;

  saveRing: (ring: RingSpecification) => void;

  saveQuizAnswers: (answers: QuizAnswer[]) => void;

  savePicture: (picture: Omit<SavedPicture, "savedAt">) => void;

  saveFlower: (flower: FlowerType) => void;

  saveDessert: (dessert: DessertResponse) => void;

  saveBubbleTea: (bubbleTea: BubbleTeaResponse) => void;

  clearResponses: () => void;
}

export const useResponseStore = create<ResponseState>()(
  persist(
    (set) => ({
      ring: null,

      quizAnswers: [],

      picture: null,

      flower: null,

      dessert: null,

      bubbleTea: null,

      saveRing: (ring) =>
        set({
          ring: {
            ...ring,

            savedAt: new Date().toISOString(),
          },
        }),

      saveQuizAnswers: (answers) =>
        set({
          quizAnswers: [...answers],
        }),

      savePicture: (picture) =>
        set({
          picture: {
            ...picture,

            savedAt: new Date().toISOString(),
          },
        }),

      saveFlower: (flower) =>
        set({
          flower,
        }),

      saveDessert: (dessert) =>
        set({
          dessert,
        }),

      saveBubbleTea: (bubbleTea) =>
        set({
          bubbleTea,
        }),

      clearResponses: () =>
        set({
          ring: null,

          quizAnswers: [],

          picture: null,

          flower: null,

          dessert: null,

          bubbleTea: null,
        }),
    }),
    {
      name: "babys-birthday-responses",

      version: 1,

      partialize: (state) => ({
        ring: state.ring,

        quizAnswers: state.quizAnswers,

        picture: state.picture,

        flower: state.flower,

        dessert: state.dessert,

        bubbleTea: state.bubbleTea,
      }),
    },
  ),
);
