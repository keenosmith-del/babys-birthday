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

  const ready = useAudioStore((state) => state.ready);

  const effectiveVolume = muted ? 0 : volume;

  /*
   * Unlock playback following the
   * first intentional interaction.
   *
   * Subsequent interactions can retry
   * if the browser suspends audio.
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

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, true);

      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, []);

  /*
   * Play the collection chime whenever
   * a new gift reaches the inventory.
   *
   * This applies automatically to every
   * existing and future gift.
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

    if (!muted && volume === 0) {
      setAudioVolume(35);

      return;
    }

    toggleAudioMute();
  }

  const VolumeIcon =
    effectiveVolume === 0 ? VolumeX : effectiveVolume <= 40 ? Volume1 : Volume2;

  return (
    <aside className="birthday-audio-controls" aria-label="Audio controls">
      <button
        type="button"
        className="birthday-audio-mute"
        aria-label={effectiveVolume === 0 ? "Unmute sound" : "Mute sound"}
        aria-pressed={effectiveVolume === 0}
        title={
          !ready
            ? "Music begins with your first interaction"
            : effectiveVolume === 0
              ? "Unmute"
              : "Mute"
        }
        onClick={handleMute}
      >
        <VolumeIcon size={19} strokeWidth={1.7} />
      </button>

      <input
        type="range"
        className="birthday-audio-slider"
        min={0}
        max={100}
        step={1}
        value={effectiveVolume}
        aria-label="Audio volume"
        aria-valuetext={`${effectiveVolume}%`}
        onChange={(event) => {
          unlockAudio();

          setAudioVolume(Number(event.target.value));
        }}
        style={{
          background: `linear-gradient(
              to right,
              #86868B 0%,
              #86868B ${effectiveVolume}%,
              #D1D1D6 ${effectiveVolume}%,
              #D1D1D6 100%
            )`,
        }}
      />
    </aside>
  );
}
