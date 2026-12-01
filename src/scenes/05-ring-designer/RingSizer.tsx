import { useState } from "react";

import { Minus, Plus } from "lucide-react";

import type { RingMeasurement } from "../../content/ringOptions";

interface RingSizerProps {
  initialMeasurement?: RingMeasurement | null;

  onConfirm: (measurement: RingMeasurement) => void;
}

const MIN_DIAMETER = 12;
const MAX_DIAMETER = 28;

const DEFAULT_PIXELS_PER_MM = 96 / 25.4;

const CARD_WIDTH_MM = 85.6;

function roundToOne(value: number) {
  return Math.round(value * 10) / 10;
}

export default function RingSizer({
  initialMeasurement,
  onConfirm,
}: RingSizerProps) {
  const [diameter, setDiameter] = useState(
    initialMeasurement?.innerDiameterMm ?? 17,
  );

  const [pixelsPerMm, setPixelsPerMm] = useState(
    initialMeasurement?.pixelsPerMm ?? DEFAULT_PIXELS_PER_MM,
  );

  const [calibrated, setCalibrated] = useState(
    initialMeasurement?.measurementCalibrated ?? false,
  );

  const [calibrating, setCalibrating] = useState(false);

  const [cardWidth, setCardWidth] = useState(
    Math.round(pixelsPerMm * CARD_WIDTH_MM),
  );

  const circleSize = diameter * pixelsPerMm;

  function adjustDiameter(adjustment: number) {
    setDiameter((current) =>
      Math.min(
        MAX_DIAMETER,
        Math.max(MIN_DIAMETER, roundToOne(current + adjustment)),
      ),
    );
  }

  function applyCalibration() {
    setPixelsPerMm(cardWidth / CARD_WIDTH_MM);

    setCalibrated(true);

    setCalibrating(false);
  }

  function confirmSize() {
    onConfirm({
      innerDiameterMm: diameter,

      innerCircumferenceMm: roundToOne(Math.PI * diameter),

      measurementCalibrated: calibrated,

      pixelsPerMm,
    });
  }

  return (
    <section className="ring-sizer">
      <header className="ring-section-header">
        <h1 className="birthday-message">Let's find your size.</h1>

        <p className="scene-description">
          Hold your ring gently against the screen. Adjust the circle until it
          matches the inside edge of your ring.
        </p>
      </header>

      <div className="ring-sizing-stage">
        <div
          className="ring-sizing-circle"
          style={{
            width: circleSize,
            height: circleSize,
          }}
          aria-hidden="true"
        >
          <span className="ring-sizing-crosshair" />
        </div>
      </div>

      <div className="ring-measurement">
        <span className="ring-measurement-value">
          {diameter.toFixed(1)}
          <span> mm</span>
        </span>

        <span className="ring-measurement-label">
          {calibrated ? "Inner diameter" : "Estimated inner diameter"}
        </span>
      </div>

      <div className="ring-sizing-controls">
        <button
          type="button"
          className="button button--icon"
          aria-label="Decrease ring diameter"
          disabled={diameter <= MIN_DIAMETER}
          onClick={() => adjustDiameter(-0.1)}
        >
          <Minus size={17} />
        </button>

        <input
          type="range"
          className="ring-range"
          min={MIN_DIAMETER}
          max={MAX_DIAMETER}
          step={0.1}
          value={diameter}
          aria-label="Ring inner diameter"
          onChange={(event) => setDiameter(Number(event.target.value))}
        />

        <button
          type="button"
          className="button button--icon"
          aria-label="Increase ring diameter"
          disabled={diameter >= MAX_DIAMETER}
          onClick={() => adjustDiameter(0.1)}
        >
          <Plus size={17} />
        </button>
      </div>

      <button
        type="button"
        className="ring-text-button"
        onClick={() => {
          setCardWidth(Math.round(pixelsPerMm * CARD_WIDTH_MM));

          setCalibrating((current) => !current);
        }}
      >
        {calibrating
          ? "Cancel calibration"
          : calibrated
            ? "Recalibrate screen"
            : "Calibrate for a more accurate size"}
      </button>

      {calibrating && (
        <div className="ring-calibration">
          <p>Match this line to the long edge of a standard bank card.</p>

          <div className="ring-calibration-reference">
            <div
              className="ring-calibration-line"
              style={{
                width: cardWidth,
              }}
            />
          </div>

          <input
            type="range"
            className="ring-range"
            min={180}
            max={550}
            step={1}
            value={cardWidth}
            aria-label="Screen calibration width"
            onChange={(event) => setCardWidth(Number(event.target.value))}
          />

          <button
            type="button"
            className="button button--secondary"
            onClick={applyCalibration}
          >
            Apply calibration
          </button>
        </div>
      )}

      <button
        type="button"
        className="button button--primary"
        disabled={calibrating}
        onClick={confirmSize}
      >
        That's my size
      </button>

      <p className="ring-sizing-footnote">
        Remove your ring before continuing.
      </p>
    </section>
  );
}
