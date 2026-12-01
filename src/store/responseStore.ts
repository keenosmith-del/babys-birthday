import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { RingSpecification } from "../content/ringOptions";

export interface SavedRingResponse extends RingSpecification {
  savedAt: string;
}

interface ResponseState {
  ring: SavedRingResponse | null;

  saveRing: (ring: RingSpecification) => void;

  clearResponses: () => void;
}

export const useResponseStore = create<ResponseState>()(
  persist(
    (set) => ({
      ring: null,

      saveRing: (ring) =>
        set({
          ring: {
            ...ring,
            savedAt: new Date().toISOString(),
          },
        }),

      clearResponses: () =>
        set({
          ring: null,
        }),
    }),
    {
      name: "babys-birthday-responses",

      version: 1,

      partialize: (state) => ({
        ring: state.ring,
      }),
    },
  ),
);
