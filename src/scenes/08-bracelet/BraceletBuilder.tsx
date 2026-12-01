import { useRef, useState } from "react";

import type {
  DragEvent as ReactDragEvent,
  KeyboardEvent as ReactKeyboardEvent,
} from "react";

import { Undo2, X } from "lucide-react";

import { motion, useReducedMotion } from "motion/react";

import {
  BRACELET_CAPACITY,
  crystalTypes,
  crystalDetails,
  isCompleteBracelet,
} from "../../content/bracelet";

import type { BeadSlot, CrystalType } from "../../content/bracelet";

import { playSound } from "../../components/audio/audioEngine";

import BraceletIllustration, {
  BRACELET_WIDTH,
  BRACELET_HEIGHT,
  CrystalPreview,
  getBeadPosition,
} from "./BraceletIllustration";

interface BraceletBuilderProps {
  slots: readonly BeadSlot[];

  canUndo: boolean;

  onChange: (slots: BeadSlot[]) => void;

  onUndo: () => void;

  onReset: () => void;

  onContinue: () => void;
}

type DragPayload =
  | {
      kind: "crystal";
      crystal: CrystalType;
    }
  | {
      kind: "slot";
      index: number;
    };

export default function BraceletBuilder({
  slots,
  canUndo,
  onChange,
  onUndo,
  onReset,
  onContinue,
}: BraceletBuilderProps) {
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);

  const [inspectedCrystal, setInspectedCrystal] = useState<CrystalType | null>(
    null,
  );

  const [dropTarget, setDropTarget] = useState<number | null>(null);

  const dragPayload = useRef<DragPayload | null>(null);

  const reduced = Boolean(useReducedMotion());

  const occupied = slots.filter((slot) => slot !== null).length;

  const nextEmpty = slots.findIndex((slot) => slot === null);

  const complete = isCompleteBracelet(slots);

  const selectedCrystal = selectedSlot === null ? null : slots[selectedSlot];

  const activeCrystal = inspectedCrystal
    ? crystalDetails[inspectedCrystal]
    : null;

  /*
   * Place a crystal at any specified
   * position in the bracelet.
   */

  function placeCrystal(crystal: CrystalType, index: number) {
    if (index < 0 || index >= BRACELET_CAPACITY) {
      return;
    }

    setInspectedCrystal(crystal);

    if (slots[index] === crystal) {
      setSelectedSlot(null);

      return;
    }

    const next = [...slots];

    next[index] = crystal;

    playSound("bead");

    onChange(next);

    setSelectedSlot(null);
  }

  /*
   * Clicking a crystal fills the next
   * empty position unless she has
   * explicitly selected another one.
   */

  function addCrystal(crystal: CrystalType) {
    setInspectedCrystal(crystal);

    const target = selectedSlot ?? nextEmpty;

    if (target === -1) {
      return;
    }

    placeCrystal(crystal, target);
  }

  function selectPosition(index: number) {
    if (selectedSlot === index) {
      setSelectedSlot(null);

      return;
    }

    playSound("select");

    setSelectedSlot(index);

    setInspectedCrystal(slots[index]);
  }

  /*
   * Move or swap two beads.
   *
   * Moving into an empty position
   * leaves the original position empty.
   */

  function moveBead(from: number, to: number) {
    if (from === to || !slots[from] || to < 0 || to >= BRACELET_CAPACITY) {
      return;
    }

    const next = [...slots];

    const original = next[from];

    next[from] = next[to];

    next[to] = original;

    playSound("bead");

    onChange(next);

    setSelectedSlot(to);

    setInspectedCrystal(original);
  }

  function removeSelected() {
    if (selectedSlot === null || !slots[selectedSlot]) {
      return;
    }

    const next = [...slots];

    next[selectedSlot] = null;

    playSound("select");

    onChange(next);

    setSelectedSlot(null);

    setInspectedCrystal(null);
  }

  /*
   * Drag a crystal from the palette.
   */

  function startCrystalDrag(
    event: ReactDragEvent<HTMLButtonElement>,
    crystal: CrystalType,
  ) {
    dragPayload.current = {
      kind: "crystal",
      crystal,
    };

    setInspectedCrystal(crystal);

    event.dataTransfer.effectAllowed = "copy";

    event.dataTransfer.setData("text/plain", crystal);
  }

  /*
   * Drag an existing bead.
   */

  function startSlotDrag(
    event: ReactDragEvent<HTMLButtonElement>,
    index: number,
  ) {
    const crystal = slots[index];

    if (!crystal) {
      event.preventDefault();

      return;
    }

    dragPayload.current = {
      kind: "slot",
      index,
    };

    setSelectedSlot(index);

    setInspectedCrystal(crystal);

    event.dataTransfer.effectAllowed = "move";

    event.dataTransfer.setData("text/plain", crystal);
  }

  function allowDrop(event: ReactDragEvent<HTMLButtonElement>, index: number) {
    const payload = dragPayload.current;

    if (!payload) {
      return;
    }

    event.preventDefault();

    event.dataTransfer.dropEffect =
      payload.kind === "crystal" ? "copy" : "move";

    setDropTarget(index);
  }

  function clearDrag() {
    dragPayload.current = null;

    setDropTarget(null);
  }

  function dropAt(event: ReactDragEvent<HTMLButtonElement>, index: number) {
    event.preventDefault();

    const payload = dragPayload.current;

    if (!payload) {
      return;
    }

    if (payload.kind === "crystal") {
      placeCrystal(payload.crystal, index);
    } else {
      moveBead(payload.index, index);
    }

    clearDrag();
  }

  /*
   * Optional keyboard rearrangement:
   * Alt + left/right arrow.
   */

  function handleSlotKeyboard(
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key === "Delete" || event.key === "Backspace") {
      if (!slots[index]) {
        return;
      }

      event.preventDefault();

      const next = [...slots];

      next[index] = null;

      playSound("select");

      onChange(next);

      setSelectedSlot(null);

      setInspectedCrystal(null);

      return;
    }

    if (
      !event.altKey ||
      !slots[index] ||
      (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
    ) {
      return;
    }

    event.preventDefault();

    const direction = event.key === "ArrowRight" ? 1 : -1;

    const target = (index + direction + BRACELET_CAPACITY) % BRACELET_CAPACITY;

    moveBead(index, target);

    const targetButton =
      event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(
        `[data-bead-slot="${target}"]`,
      );

    targetButton?.focus();
  }

  function undo() {
    if (!canUndo) {
      return;
    }

    playSound("select");

    onUndo();

    setSelectedSlot(null);

    setInspectedCrystal(null);
  }

  function reset() {
    if (occupied === 0) {
      return;
    }

    playSound("select");

    onReset();

    setSelectedSlot(null);

    setInspectedCrystal(null);
  }

  return (
    <section className="bracelet-builder">
      <header className="bracelet-builder-header">
        <h1 className="birthday-message">Make yourself something pretty.</h1>
      </header>

      {/* Interactive bracelet string */}

      <div className="bracelet-construction">
        <BraceletIllustration slots={slots} showSlots animated={!reduced} />

        <div className="bracelet-progress" aria-live="polite">
          <span className="bracelet-progress-number">{occupied}</span>

          <span className="bracelet-progress-label">
            of {BRACELET_CAPACITY} beads
          </span>
        </div>

        {/* Direct interaction targets */}

        {slots.map((crystal, index) => {
          const position = getBeadPosition(index);

          const selected = selectedSlot === index;

          const receiving = dropTarget === index;

          return (
            <button
              key={index}
              type="button"
              data-bead-slot={index}
              className={[
                "bracelet-slot",

                selected ? "bracelet-slot--selected" : "",

                receiving ? "bracelet-slot--receiving" : "",

                crystal ? "bracelet-slot--filled" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              style={{
                left: `${(position.x / BRACELET_WIDTH) * 100}%`,

                top: `${(position.y / BRACELET_HEIGHT) * 100}%`,
              }}
              aria-label={
                crystal
                  ? `Position ${index + 1}: ${crystal}`
                  : `Empty bead position ${index + 1}`
              }
              aria-pressed={selected}
              title={
                crystal
                  ? `${crystal} · Drag to rearrange`
                  : "Select or drop a crystal here"
              }
              draggable={crystal !== null}
              onClick={() => selectPosition(index)}
              onDragStart={(event) => startSlotDrag(event, index)}
              onDragOver={(event) => allowDrop(event, index)}
              onDragLeave={() => setDropTarget(null)}
              onDrop={(event) => dropAt(event, index)}
              onDragEnd={clearDrag}
              onKeyDown={(event) => handleSlotKeyboard(event, index)}
              onMouseEnter={() => {
                if (crystal) {
                  setInspectedCrystal(crystal);
                }
              }}
            />
          );
        })}
      </div>

      {/* Crystal selection palette */}

      <div className="bracelet-crystal-section">
        <p className="bracelet-instruction">
          {selectedSlot !== null
            ? `Choose a crystal for position ${selectedSlot + 1}.`
            : "Choose your crystals. Drag the beads to rearrange them."}
        </p>

        <div
          className="bracelet-crystal-palette"
          role="group"
          aria-label="Crystal bead choices"
        >
          {crystalTypes.map((crystal) => (
            <button
              key={crystal}
              type="button"
              className="bracelet-crystal-option"
              title={`${crystal} · ${crystalDetails[crystal].meaning}`}
              aria-label={`Add ${crystal}. ${crystalDetails[crystal].meaning}`}
              draggable
              onClick={() => addCrystal(crystal)}
              onMouseEnter={() => setInspectedCrystal(crystal)}
              onFocus={() => setInspectedCrystal(crystal)}
              onDragStart={(event) => startCrystalDrag(event, crystal)}
              onDragEnd={clearDrag}
            >
              <CrystalPreview crystal={crystal} />

              <span>{crystal}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Crystal symbolism */}

      <div className="bracelet-crystal-information">
        {activeCrystal && inspectedCrystal ? (
          <motion.div
            key={inspectedCrystal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: reduced ? 0 : 0.2,
            }}
            className="bracelet-crystal-information-content"
          >
            <p className="bracelet-crystal-name">{inspectedCrystal}</p>

            <p className="bracelet-crystal-meaning">{activeCrystal.meaning}</p>

            <p className="bracelet-crystal-description">
              {activeCrystal.description}
            </p>
          </motion.div>
        ) : (
          <p className="bracelet-crystal-description">
            Your crystals, your arrangement.
          </p>
        )}
      </div>

      {/* Minimal editing controls */}

      <div className="bracelet-edit-actions">
        <button
          type="button"
          className="bracelet-text-action"
          disabled={!canUndo}
          onClick={undo}
        >
          <Undo2 size={15} strokeWidth={1.7} />
          Undo
        </button>

        <button
          type="button"
          className="bracelet-text-action"
          disabled={!selectedCrystal}
          onClick={removeSelected}
        >
          <X size={15} strokeWidth={1.7} />
          Remove bead
        </button>

        <button
          type="button"
          className="bracelet-text-action"
          disabled={occupied === 0}
          onClick={reset}
        >
          Start again
        </button>
      </div>

      <button
        type="button"
        className="button button--primary bracelet-continue"
        disabled={!complete}
        onClick={onContinue}
      >
        Continue
      </button>
    </section>
  );
}
