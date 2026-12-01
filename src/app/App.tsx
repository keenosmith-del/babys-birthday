import SceneController from "./SceneController";

import GiftCollection from "../components/collection/GiftCollection";

import AudioControls from "../components/audio/AudioControls";

export default function App() {
  return (
    <>
      <main className="birthday-screen">
        <SceneController />
      </main>

      <AudioControls />

      <GiftCollection />
    </>
  );
}
