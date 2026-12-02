import { Minus, Plus } from "lucide-react";

import {
  cakeFlavours,
  cakeFrostings,
  cakeDecorations,
  spongePalettes,
  frostingPalettes,
  MAX_CAKE_LAYERS,
  MAX_CANDLES,
  createCakeDraft,
  isCakeComplete,
} from "../../content/cake";

import type { CakeConfiguration, CakeDecoration } from "../../content/cake";

import { playSound } from "../../components/audio/audioEngine";

import CakeIllustration from "./CakeIllustration";

interface CakeBuilderProps {
  cake: CakeConfiguration;

  onChange: (cake: CakeConfiguration) => void;

  onComplete: () => void;
}

interface QuantityControlProps {
  label: string;

  value: number;

  max: number;

  disabled?: boolean;

  onIncrease: () => void;

  onDecrease: () => void;
}

function QuantityControl({
  label,
  value,
  max,
  disabled = false,
  onIncrease,
  onDecrease,
}: QuantityControlProps) {
  return (
    <div className="cake-quantity" role="group" aria-label={label}>
      <button
        type="button"
        className="cake-quantity-button"
        aria-label={`Remove ${label.toLowerCase()}`}
        disabled={disabled || value === 0}
        onClick={onDecrease}
      >
        <Minus size={15} strokeWidth={1.7} />
      </button>

      <span className="cake-quantity-value" aria-live="polite">
        {value}
      </span>

      <button
        type="button"
        className="cake-quantity-button"
        aria-label={`Add ${label.toLowerCase()}`}
        disabled={disabled || value >= max}
        onClick={onIncrease}
      >
        <Plus size={15} strokeWidth={1.7} />
      </button>
    </div>
  );
}

export default function CakeBuilder({
  cake,
  onChange,
  onComplete,
}: CakeBuilderProps) {
  const hasCake = cake.layers > 0;

  const hasFrosting = cake.frosting !== null;

  const ready = isCakeComplete(cake);

  function update(
    next: CakeConfiguration,
    sound: "select" | "pop" | "bead" = "select",
  ) {
    playSound(sound);

    onChange(next);
  }

  function addLayer() {
    if (cake.layers >= MAX_CAKE_LAYERS) {
      return;
    }

    update(
      {
        ...cake,

        layers: cake.layers + 1,
      },
      "pop",
    );
  }

  function removeLayer() {
    if (cake.layers === 0) {
      return;
    }

    if (cake.layers === 1) {
      update({
        ...createCakeDraft(),

        flavour: cake.flavour,
      });

      return;
    }

    update({
      ...cake,

      layers: cake.layers - 1,
    });
  }

  function toggleDecoration(decoration: CakeDecoration) {
    if (!hasCake || !hasFrosting) {
      return;
    }

    const selected = cake.decorations.includes(decoration);

    update(
      {
        ...cake,

        decorations: selected
          ? cake.decorations.filter((item) => item !== decoration)
          : [...cake.decorations, decoration],
      },
      "bead",
    );
  }

  function changeCandles(direction: -1 | 1) {
    if (!hasCake || !hasFrosting) {
      return;
    }

    const next = Math.max(
      0,

      Math.min(MAX_CANDLES, cake.candles + direction),
    );

    if (next === cake.candles) {
      return;
    }

    update(
      {
        ...cake,

        candles: next,
      },
      direction === 1 ? "bead" : "select",
    );
  }

  const guidance = !hasCake
    ? "Start with your sponge."
    : !hasFrosting
      ? "A little frosting next."
      : cake.candles === 0
        ? "Don't forget your candles."
        : "Beautiful, baby.";

  return (
    <section className="cake-builder-scene">
      <h1 className="birthday-message">Let's make your birthday cake.</h1>

      <div className="cake-builder-layout">
        {/* Live cake artwork */}

        <div className="cake-builder-preview">
          <div className="cake-builder-artwork">
            <CakeIllustration cake={cake} animated />
          </div>

          <p className="cake-builder-guidance" aria-live="polite">
            {guidance}
          </p>
        </div>

        {/* Cake assembly controls */}

        <div className="cake-builder-controls">
          <section className="cake-control-section">
            <h2>Choose your sponge</h2>

            <div className="cake-option-row">
              {cakeFlavours.map((flavour) => (
                <button
                  key={flavour}
                  type="button"
                  className="cake-option"
                  aria-pressed={cake.flavour === flavour}
                  onClick={() => {
                    if (cake.flavour !== flavour) {
                      update({
                        ...cake,
                        flavour,
                      });
                    }
                  }}
                >
                  <span
                    className="cake-option-swatch"
                    style={{
                      background: spongePalettes[flavour].base,
                    }}
                    aria-hidden="true"
                  />

                  {flavour}
                </button>
              ))}
            </div>

            <div className="cake-quantity-row">
              <span>Sponge layers</span>

              <QuantityControl
                label="Sponge layer"
                value={cake.layers}
                max={MAX_CAKE_LAYERS}
                onIncrease={addLayer}
                onDecrease={removeLayer}
              />
            </div>
          </section>

          <section className="cake-control-section">
            <h2>Add your frosting</h2>

            <div className="cake-option-row">
              {cakeFrostings.map((frosting) => (
                <button
                  key={frosting}
                  type="button"
                  className="cake-option"
                  disabled={!hasCake}
                  aria-pressed={cake.frosting === frosting}
                  onClick={() => {
                    if (cake.frosting !== frosting) {
                      update({
                        ...cake,
                        frosting,
                      });
                    }
                  }}
                >
                  <span
                    className="cake-option-swatch"
                    style={{
                      background: frostingPalettes[frosting].base,
                    }}
                    aria-hidden="true"
                  />

                  {frosting}
                </button>
              ))}
            </div>
          </section>

          <section className="cake-control-section">
            <h2>Make it pretty</h2>

            <div className="cake-option-row">
              {cakeDecorations.map((decoration) => (
                <button
                  key={decoration}
                  type="button"
                  className="cake-option"
                  aria-pressed={cake.decorations.includes(decoration)}
                  disabled={!hasCake || !hasFrosting}
                  onClick={() => toggleDecoration(decoration)}
                >
                  {decoration}
                </button>
              ))}
            </div>
          </section>

          <section className="cake-control-section">
            <h2>Your birthday candles</h2>

            <div className="cake-quantity-row">
              <span>As many as you like</span>

              <QuantityControl
                label="Candle"
                value={cake.candles}
                max={MAX_CANDLES}
                disabled={!hasCake || !hasFrosting}
                onIncrease={() => changeCandles(1)}
                onDecrease={() => changeCandles(-1)}
              />
            </div>
          </section>

          <div className="cake-builder-actions">
            <button
              type="button"
              className="cake-text-button"
              onClick={() => update(createCakeDraft())}
            >
              Start again
            </button>

            <button
              type="button"
              className="button button--primary"
              disabled={!ready}
              onClick={() => {
                if (!ready) {
                  return;
                }

                playSound("select");

                onComplete();
              }}
            >
              That's my cake
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
