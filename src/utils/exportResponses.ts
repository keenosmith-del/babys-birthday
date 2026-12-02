import { useResponseStore } from "../store/responseStore";

import { downloadFile } from "./downloadFile";

export function createResponseExport() {
  const state = useResponseStore.getState();

  return {
    schemaVersion: 3,

    experience: "Baby's Birthday",

    birthday: "2026-12-02",

    exportedAt: new Date().toISOString(),

    responses: {
      ring: state.ring,

      relationshipQuiz: state.quizAnswers,

      pictureOfUs: state.picture,

      flowers: state.flower,

      dessert: state.dessert,

      bubbleTea: state.bubbleTea
        ? {
            flavour: state.bubbleTea.flavour,

            topping: state.bubbleTea.topping,

            ice: state.bubbleTea.ice,
          }
        : null,

      bracelet: state.bracelet
        ? {
            beads: [...state.bracelet.beads],
          }
        : null,

      movieNight: state.dateNight,

      cider: state.cider
        ? {
            drink: state.cider.drink,

            drinkOpened: state.cider.drinkOpened,
          }
        : null,

      birthdayCake: state.cake,
    },
  };
}

export function exportResponses(): void {
  const response = createResponseExport();

  downloadFile(
    "Baby's birthday answers.json",

    JSON.stringify(response, null, 2),

    "application/json;charset=utf-8",
  );
}
