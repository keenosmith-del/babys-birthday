import SceneController from "./SceneController";

import GiftCollection from "../components/collection/GiftCollection";

export default function App() {
  return (
    <>
      <main className="birthday-screen">
        <SceneController />
      </main>

      <GiftCollection />
    </>
  );
}
