import SceneController from "./SceneController";

import GiftCollection from "../components/collection/GiftCollection";

import AudioControls from "../components/audio/AudioControls";

import { useExperienceStore } from "../store/experienceStore";

import { backgroundStars } from "../content/constellation";

import "../styles/night-theme.css";

export default function App() {
  const currentScene = useExperienceStore((state) => state.currentScene);

  const wishDark = useExperienceStore((state) => state.wishDark);

  const nightSky =
    currentScene === "constellation" || currentScene === "treasure-hunt";

  const darkWish =
    (currentScene === "birthday-wish" || currentScene === "finale") && wishDark;

  const night = nightSky || darkWish;

  const className = [
    "birthday-app",

    night ? "birthday-app--night" : "",

    darkWish ? "birthday-app--wish-dark" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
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
