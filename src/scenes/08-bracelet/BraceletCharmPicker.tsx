import { charmOptions } from "../../content/bracelet";

import type {
  BeadSlot,
  BraceletCharm,
  CharmType,
} from "../../content/bracelet";

import { playSound } from "../../components/audio/audioEngine";

import BraceletIllustration, { CharmPreview } from "./BraceletIllustration";

interface BraceletCharmPickerProps {
  slots: readonly BeadSlot[];

  charm: BraceletCharm | null;

  onChange: (charm: BraceletCharm) => void;

  onBack: () => void;

  onConfirm: () => void;
}

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const charmLabels: Record<CharmType, string> = {
  Heart: "Heart",

  Moon: "Moon",

  Star: "Star",

  Initial: "Initial",

  None: "No charm",
};

const charmMeanings: Record<CharmType, string> = {
  Heart: "Love",

  Moon: "Intuition",

  Star: "Hope",

  Initial: "Something personal",

  None: "Beautiful as it is",
};

function getPreviewCharm(type: CharmType): BraceletCharm {
  return type === "Initial"
    ? {
        type: "Initial",
        initial: "A",
      }
    : { type };
}

export default function BraceletCharmPicker({
  slots,
  charm,
  onChange,
  onBack,
  onConfirm,
}: BraceletCharmPickerProps) {
  const canConfirm =
    charm !== null &&
    (charm.type !== "Initial" || alphabet.includes(charm.initial));

  function selectCharm(type: CharmType) {
    if (charm?.type === type) {
      return;
    }

    playSound("select");

    if (type === "Initial") {
      onChange({
        type: "Initial",
        initial: "",
      });

      return;
    }

    onChange({ type });
  }

  return (
    <section className="bracelet-charm-scene">
      <h1 className="birthday-message">A little finishing touch?</h1>

      <div className="bracelet-charm-artwork">
        <BraceletIllustration slots={slots} charm={charm ?? { type: "None" }} />
      </div>

      <div
        className="bracelet-charm-options"
        role="group"
        aria-label="Optional bracelet charm"
      >
        {charmOptions.map((type) => (
          <button
            key={type}
            type="button"
            className="bracelet-charm-option"
            aria-pressed={charm?.type === type}
            onClick={() => selectCharm(type)}
          >
            <div className="bracelet-charm-visual">
              {type === "None" ? (
                <svg
                  viewBox="0 0 100 100"
                  className="bracelet-charm-preview"
                  aria-hidden="true"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="29"
                    stroke="#D1D1D6"
                    strokeWidth="2"
                    fill="none"
                  />

                  <path
                    d="M30 70 L70 30"
                    stroke="#B8B8BD"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <CharmPreview
                  charm={
                    type === "Initial" &&
                    charm?.type === "Initial" &&
                    charm.initial
                      ? charm
                      : getPreviewCharm(type)
                  }
                />
              )}
            </div>

            <span className="bracelet-charm-label">{charmLabels[type]}</span>

            <span className="bracelet-charm-meaning">
              {charmMeanings[type]}
            </span>

            <span className="bracelet-choice-indicator" aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="bracelet-initial-space">
        {charm?.type === "Initial" && (
          <label className="bracelet-initial-picker">
            <span>Choose your initial</span>

            <select
              className="bracelet-initial-select"
              aria-label="Charm initial"
              value={charm.initial}
              onChange={(event) => {
                playSound("select");

                onChange({
                  type: "Initial",

                  initial: event.target.value,
                });
              }}
            >
              <option value="" disabled>
                Select
              </option>

              {alphabet.map((letter) => (
                <option key={letter} value={letter}>
                  {letter}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div className="bracelet-navigation">
        <button type="button" className="bracelet-text-action" onClick={onBack}>
          Back
        </button>

        <button
          type="button"
          className="button button--primary"
          disabled={!canConfirm}
          onClick={onConfirm}
        >
          That's the one
        </button>
      </div>
    </section>
  );
}
