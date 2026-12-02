import { useEffect, useState } from "react";

import SceneController from "./SceneController";

import GiftCollection from "../components/collection/GiftCollection";

import AudioControls from "../components/audio/AudioControls";

import { unlockAudio, useAudioStore } from "../components/audio/audioEngine";

import { useExperienceStore } from "../store/experienceStore";

import { backgroundStars } from "../content/constellation";

import "../styles/night-theme.css";

const AUDIO_STARTUP_GRACE_MS = 900;

export default function App() {
  const currentScene = useExperienceStore((state) => state.currentScene);

  const wishDark = useExperienceStore((state) => state.wishDark);

  const audioReady = useAudioStore((state) => state.ready);

  const [hasBegun, setHasBegun] = useState(false);

  const [showBegin, setShowBegin] = useState(false);

  /*
   * If automatic playback succeeds,
   * start the birthday experience
   * without any extra interaction.
   */

  useEffect(() => {
    if (audioReady) {
      setHasBegun(true);
    }
  }, [audioReady]);

  /*
   * If the browser blocks autoplay,
   * provide one unobtrusive gesture
   * before the opening narrative.
   */

  useEffect(() => {
    if (hasBegun || currentScene !== "introduction") {
      return;
    }

    const timer = window.setTimeout(() => {
      setShowBegin(true);
    }, AUDIO_STARTUP_GRACE_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [hasBegun, currentScene]);

  function beginExperience() {
    /*
     * Invoked directly from a trusted
     * user gesture.
     */

    unlockAudio();

    /*
     * Do not make audio availability
     * an absolute requirement.
     *
     * The experience must remain
     * usable if audio is unsupported
     * or unavailable.
     */

    setHasBegun(true);
  }

  const awaitingStart = currentScene === "introduction" && !hasBegun;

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

      {/* Main birthday experience */}

      <main className="birthday-screen">
        {awaitingStart ? (
          <div className="birthday-start-screen">
            {showBegin && (
              <button
                type="button"
                className="birthday-start-button"
                onClick={beginExperience}
              >
                Begin
              </button>
            )}
          </div>
        ) : (
          <SceneController />
        )}
      </main>

      {/* Global audio control */}

      <AudioControls />

      {/* Permanent birthday metadata */}

      <time className="birthday-date" dateTime="2026-12-02">
        02.12.2026
      </time>

      {/* Global gift inventory */}

      <GiftCollection />
    </div>
  );
}
