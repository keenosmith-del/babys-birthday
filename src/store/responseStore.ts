import { create } from "zustand";

import { persist } from "zustand/middleware";

import type { RingSpecification } from "../content/ringOptions";

import type { QuizAnswer } from "../content/relationshipQuiz";

import type { FlowerType } from "../content/flowers";

import type { DessertResponse } from "../content/sweets";

import type { BubbleTeaResponse } from "../content/bubbleTea";

import type { BraceletResponse } from "../content/bracelet";

import type { DateNightResponse } from "../content/dateNight";

import type { CiderResponse } from "../content/braai";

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

  cider: CiderResponse | null;

  cake: CakeResponse | null;

  saveRing: (ring: RingSpecification) => void;

  saveQuizAnswers: (answers: QuizAnswer[]) => void;

  savePicture: (picture: Omit<SavedPicture, "savedAt">) => void;

  saveFlower: (flower: FlowerType) => void;

  saveDessert: (dessert: DessertResponse) => void;

  saveBubbleTea: (bubbleTea: BubbleTeaResponse) => void;

  saveBracelet: (bracelet: BraceletResponse) => void;

  saveDateNight: (dateNight: DateNightResponse) => void;

  saveCider: (cider: CiderResponse) => void;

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

      cider: null,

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

      saveCider: (cider) =>
        set({
          cider: {
            drink: cider.drink,

            drinkOpened: cider.drinkOpened,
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

          cider: null,

          cake: null,
        }),
    }),
    {
      name: "babys-birthday-responses",

      version: 3,

      /*
       * Migrate older birthday responses
       * without retaining removed choices.
       *
       * Version 2 removed sweetness
       * and bracelet charm preferences.
       *
       * Version 3 replaces the braai
       * response with the standalone cider.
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
          | "cider"
          | "cake"
        >;

        type LegacyBraaiResponse = {
          drink?: string;

          drinkOpened?: boolean;
        };

        const saved = (persistedState ?? {}) as Partial<SavedResponses> & {
          braai?: LegacyBraaiResponse | null;
        };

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

          cider:
            saved.cider ??
            (saved.braai?.drinkOpened
              ? {
                  drink: "Hunter's Gold" as const,

                  drinkOpened: true,
                }
              : null),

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

        cider: state.cider,

        cake: state.cake,
      }),
    },
  ),
);
