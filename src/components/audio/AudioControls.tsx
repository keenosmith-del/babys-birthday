import { useEffect } from "react";

import { Volume2, Volume1, VolumeX } from "lucide-react";

import {
  unlockAudio,
  playSound,
  useAudioStore,
  setAudioVolume,
  toggleAudioMute,
} from "./audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { cakeGiftId } from "../../content/cake";

import "./audio-controls.css";

export default function AudioControls() {
  const volume = useAudioStore((state) => state.volume);

  const muted = useAudioStore((state) => state.muted);

  const effectiveVolume = muted ? 0 : volume;

  /*
   * Attempt playback as soon as
   * the application mounts.
   *
   * A trusted interaction retries
   * playback if the browser blocks
   * automatic audio startup.
   */

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (event.isTrusted && event.button === 0) {
        unlockAudio();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.isTrusted &&
        !event.repeat &&
        (event.key === "Enter" || event.key === " ")
      ) {
        unlockAudio();
      }
    }

    window.addEventListener("pointerdown", handlePointerDown, true);

    window.addEventListener("keydown", handleKeyDown, true);

    unlockAudio();

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, true);

      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, []);

  /*
   * Preserve the existing collection
   * chime behaviour.
   *
   * The cake remains a silent
   * collection during her wish.
   */

  useEffect(() => {
    const unsubscribe = useExperienceStore.subscribe((state, previousState) => {
      if (state.gifts.length <= previousState.gifts.length) {
        return;
      }

      const previousIds = new Set(previousState.gifts.map((gift) => gift.id));

      const newGifts = state.gifts.filter((gift) => !previousIds.has(gift.id));

      const shouldPlayChime = newGifts.some((gift) => gift.id !== cakeGiftId);

      if (shouldPlayChime) {
        playSound("collect");
      }
    });

    return unsubscribe;
  }, []);

  function handleMute() {
    unlockAudio();

    if (volume === 0) {
      setAudioVolume(35);

      return;
    }

    toggleAudioMute();
  }

  const VolumeIcon =
    effectiveVolume === 0 ? VolumeX : effectiveVolume <= 40 ? Volume1 : Volume2;

  return (
    <aside className="birthday-audio-controls" aria-label="Audio controls">
      {/* Permanently visible speaker */}

      <button
        type="button"
        className="birthday-audio-mute"
        aria-label={effectiveVolume === 0 ? "Unmute sound" : "Mute sound"}
        aria-pressed={effectiveVolume === 0}
        onClick={handleMute}
      >
        <VolumeIcon size={21} strokeWidth={1.65} />
      </button>

      {/* Reveal on hover or keyboard focus */}

      <div className="birthday-audio-slider-panel">
        <input
          type="range"
          className="birthday-audio-slider"
          min={0}
          max={100}
          step={1}
          value={effectiveVolume}
          aria-label="Application volume"
          aria-valuetext={`${effectiveVolume}%`}
          onChange={(event) => {
            unlockAudio();

            setAudioVolume(Number(event.target.value));
          }}
          style={{
            background: `
              linear-gradient(
                to right,
                var(--audio-track-fill) 0%,
                var(--audio-track-fill) ${effectiveVolume}%,
                var(--audio-track-empty) ${effectiveVolume}%,
                var(--audio-track-empty) 100%
              )
            `,
          }}
        />
      </div>
    </aside>
  );
}
