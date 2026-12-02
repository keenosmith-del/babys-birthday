import { create } from "zustand";

import { persist } from "zustand/middleware";

import type { RingSpecification } from "../content/ringOptions";

import type { QuizAnswer } from "../content/relationshipQuiz";

import type { FlowerType } from "../content/flowers";

import type { DessertResponse } from "../content/sweets";

import type { BubbleTeaResponse } from "../content/bubbleTea";

import type { BraceletResponse } from "../content/bracelet";

import type { DateNightResponse } from "../content/dateNight";

import type { BraaiResponse } from "../content/braai";

import type { CakeResponse } from "../content/cake";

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

  bracelet: BraceletResponse | null;

  dateNight: DateNightResponse | null;

  braai: BraaiResponse | null;

  cake: CakeResponse | null;

  saveRing: (ring: RingSpecification) => void;

  saveQuizAnswers: (answers: QuizAnswer[]) => void;

  savePicture: (picture: Omit<SavedPicture, "savedAt">) => void;

  saveFlower: (flower: FlowerType) => void;

  saveDessert: (dessert: DessertResponse) => void;

  saveBubbleTea: (bubbleTea: BubbleTeaResponse) => void;

  saveBracelet: (bracelet: BraceletResponse) => void;

  saveDateNight: (dateNight: DateNightResponse) => void;

  saveBraai: (braai: BraaiResponse) => void;

  saveCake: (cake: CakeResponse) => void;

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

      bracelet: null,

      dateNight: null,

      braai: null,

      cake: null,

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
          bubbleTea: {
            flavour: bubbleTea.flavour,

            topping: bubbleTea.topping,

            ice: bubbleTea.ice,
          },
        }),

      saveBracelet: (bracelet) =>
        set({
          bracelet: {
            beads: [...bracelet.beads],
          },
        }),

      saveDateNight: (dateNight) =>
        set({
          dateNight: {
            ...dateNight,

            snacks: [...dateNight.snacks],
          },
        }),

      saveBraai: (braai) =>
        set({
          braai: {
            ...braai,

            foods: [...braai.foods],
          },
        }),

      saveCake: (cake) =>
        set({
          cake: {
            ...cake,

            decorations: [...cake.decorations],
          },
        }),

      clearResponses: () =>
        set({
          ring: null,

          quizAnswers: [],

          picture: null,

          flower: null,

          dessert: null,

          bubbleTea: null,

          bracelet: null,

          dateNight: null,

          braai: null,

          cake: null,
        }),
    }),
    {
      name: "babys-birthday-responses",

      version: 2,

      /*
       * Preserve previously saved responses
       * while removing obsolete sweetness
       * and bracelet charm preferences.
       */

      migrate: (persistedState) => {
        type SavedResponses = Pick<
          ResponseState,
          | "ring"
          | "quizAnswers"
          | "picture"
          | "flower"
          | "dessert"
          | "bubbleTea"
          | "bracelet"
          | "dateNight"
          | "braai"
          | "cake"
        >;

        const saved = (persistedState ?? {}) as Partial<SavedResponses>;

        return {
          ring: saved.ring ?? null,

          quizAnswers: saved.quizAnswers ?? [],

          picture: saved.picture ?? null,

          flower: saved.flower ?? null,

          dessert: saved.dessert ?? null,

          bubbleTea: saved.bubbleTea
            ? {
                flavour: saved.bubbleTea.flavour,

                topping: saved.bubbleTea.topping,

                ice: saved.bubbleTea.ice,
              }
            : null,

          bracelet: saved.bracelet
            ? {
                beads: [...saved.bracelet.beads],
              }
            : null,

          dateNight: saved.dateNight ?? null,

          braai: saved.braai ?? null,

          cake: saved.cake ?? null,
        };
      },

      partialize: (state) => ({
        ring: state.ring,

        quizAnswers: state.quizAnswers,

        picture: state.picture,

        flower: state.flower,

        dessert: state.dessert,

        bubbleTea: state.bubbleTea,

        bracelet: state.bracelet,

        dateNight: state.dateNight,

        braai: state.braai,

        cake: state.cake,
      }),
    },
  ),
);
