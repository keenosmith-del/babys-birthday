import SceneController from "./SceneController";

import GiftCollection from "../components/collection/GiftCollection";

import AudioControls from "../components/audio/AudioControls";

import { useExperienceStore } from "../store/experienceStore";

import { backgroundStars } from "../content/constellation";

import "../styles/night-theme.css";

export default function App() {
  const currentScene = useExperienceStore((state) => state.currentScene);

  const night =
    currentScene === "constellation" || currentScene === "treasure-hunt";

  return (
    <div className={`birthday-app${night ? " birthday-app--night" : ""}`}>
      {/* Persistent atmospheric background */}

      <div className="birthday-night-sky" aria-hidden="true">
        {backgroundStars.map((star, index) => (
          <span
            key={index}
            className="birthday-background-star"
            style={{
              left: `${star.x}%`,

              top: `${star.y}%`,

              width: star.size,

              height: star.size,

              opacity: star.opacity,

              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      <main className="birthday-screen">
        <SceneController />
      </main>

      <AudioControls />

      <GiftCollection />
    </div>
  );
}
