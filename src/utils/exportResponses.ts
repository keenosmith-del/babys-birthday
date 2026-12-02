import { useResponseStore } from "../store/responseStore";

import { downloadFile } from "./downloadFile";

export function createResponseExport() {
  const state = useResponseStore.getState();

  return {
    schemaVersion: 1,

    experience: "Baby's Birthday",

    birthday: "2026-12-02",

    exportedAt: new Date().toISOString(),

    responses: {
      ring: state.ring,

      relationshipQuiz: state.quizAnswers,

      pictureOfUs: state.picture,

      flowers: state.flower,

      dessert: state.dessert,

      bubbleTea: state.bubbleTea,

      bracelet: state.bracelet,

      movieNight: state.dateNight,

      braai: state.braai,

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
