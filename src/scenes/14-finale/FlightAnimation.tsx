import { useEffect, useId, useState } from "react";

import { useReducedMotion } from "motion/react";

import { playSound } from "../../components/audio/audioEngine";

interface FlightAnimationProps {
  onComplete: () => void;
}

const FLIGHT_DURATION = 6200;
const ARRIVAL_HOLD = 1200;

const points = [
  { x: -55, y: 190 },
  { x: 120, y: 185 },
  { x: 250, y: -70 },
  { x: 510, y: 130 },
] as const;

const flightPath = "M-55 190 C120 185 250 -70 510 130";

function getFlightPosition(t: number) {
  const inverse = 1 - t;

  const [a, b, c, d] = points;

  const x =
    inverse ** 3 * a.x +
    3 * inverse ** 2 * t * b.x +
    3 * inverse * t ** 2 * c.x +
    t ** 3 * d.x;

  const y =
    inverse ** 3 * a.y +
    3 * inverse ** 2 * t * b.y +
    3 * inverse * t ** 2 * c.y +
    t ** 3 * d.y;

  const dx =
    3 * inverse ** 2 * (b.x - a.x) +
    6 * inverse * t * (c.x - b.x) +
    3 * t ** 2 * (d.x - c.x);

  const dy =
    3 * inverse ** 2 * (b.y - a.y) +
    6 * inverse * t * (c.y - b.y) +
    3 * t ** 2 * (d.y - c.y);

  return {
    x,
    y,

    angle: (Math.atan2(dy, dx) * 180) / Math.PI,
  };
}

const origin = getFlightPosition(0.2);

const destination = getFlightPosition(1);

function PlaneDrawing() {
  return (
    <g>
      {/* Fuselage, wings and tail */}

      <path
        d="
          M-28 -3
          L-7 -5
          L-18 -25
          L-10 -25
          L10 -5
          L28 -3
          Q39 0 28 4
          L10 6
          L-10 26
          L-18 26
          L-7 6
          L-28 4
          L-37 11
          L-42 11
          L-37 0
          L-42 -11
          L-37 -11
          Z
        "
        fill="#F5F5F7"
        stroke="#555559"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Cockpit */}

      <path
        d="M22 -1 L27 0 L22 2"
        stroke="#86868B"
        strokeWidth="1.2"
        fill="none"
      />

      {/* Passenger windows */}

      {[-15, -9, -3, 3, 9].map((x) => (
        <circle key={x} cx={x} cy="-1" r="1" fill="#A1A1A6" />
      ))}
    </g>
  );
}

export default function FlightAnimation({ onComplete }: FlightAnimationProps) {
  const [progress, setProgress] = useState(0);

  const reduced = Boolean(useReducedMotion());

  const id = useId();

  const routeClipId = `${id}-route`;

  const trailClipId = `${id}-trail`;

  useEffect(() => {
    let frame = 0;

    let startedAt: number | null = null;

    let arrivalPlayed = false;

    if (!reduced) {
      playSound("flight");
    }

    function animate(now: number) {
      if (startedAt === null) {
        startedAt = now;
      }

      const elapsed = now - startedAt;

      const duration = reduced ? 0 : FLIGHT_DURATION;

      const next = duration === 0 ? 1 : Math.min(1, elapsed / duration);

      setProgress(next);

      if (next === 1 && !arrivalPlayed) {
        arrivalPlayed = true;

        playSound("arrival");
      }

      if (elapsed >= duration + ARRIVAL_HOLD) {
        onComplete();

        return;
      }

      frame = window.requestAnimationFrame(animate);
    }

    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [reduced, onComplete]);

  const position = getFlightPosition(progress);

  const arrived = progress >= 1;

  const destinationVisible = progress >= 0.55;

  return (
    <section
      className="finale-flight-scene"
      aria-label="A little plane travelling from South Africa to Shanghai"
    >
      <svg
        className="finale-flight-svg"
        viewBox="0 0 560 240"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="An illustrated flight from South Africa to China"
      >
        <defs>
          <clipPath id={routeClipId}>
            <rect x={origin.x} y="-60" width={560 - origin.x} height="360" />
          </clipPath>

          <clipPath id={trailClipId}>
            <rect
              x={origin.x}
              y="-60"
              width={Math.max(0, position.x - origin.x)}
              height="360"
            />
          </clipPath>
        </defs>

        {/* Quiet dotted route */}

        <path
          d={flightPath}
          clipPath={`url(#${routeClipId})`}
          fill="none"
          stroke="#E0E0E2"
          strokeWidth="1.4"
          strokeDasharray="4 7"
          strokeLinecap="round"
        />

        {/* Completed portion of route */}

        <path
          d={flightPath}
          clipPath={`url(#${trailClipId})`}
          fill="none"
          stroke="#A4A4A9"
          strokeWidth="1.4"
          strokeDasharray="4 7"
          strokeLinecap="round"
        />

        {/* South Africa */}

        <circle cx={origin.x} cy={origin.y} r="4.5" fill="#1D1D1F" />

        <text
          x={origin.x}
          y={origin.y + 29}
          fontSize="12"
          fontWeight="500"
          textAnchor="start"
          fill="#1D1D1F"
        >
          South Africa
        </text>

        {/* China destination */}

        <g
          className={
            destinationVisible
              ? "finale-destination finale-destination--visible"
              : "finale-destination"
          }
        >
          <circle
            className={arrived ? "finale-arrival-halo" : undefined}
            cx={destination.x}
            cy={destination.y}
            r="13"
            fill="#EBD7DC"
            opacity=".75"
          />

          <circle
            cx={destination.x}
            cy={destination.y}
            r="4.5"
            fill="#B98E98"
          />

          <text
            x={destination.x}
            y={destination.y + 28}
            fontSize="12"
            fontWeight="500"
            textAnchor="end"
            fill="#1D1D1F"
          >
            China
          </text>

          <text
            x={destination.x}
            y={destination.y + 45}
            fontSize="10"
            textAnchor="end"
            fill="#86868B"
          >
            Shanghai
          </text>
        </g>

        {/* The plane follows the curve */}

        <g
          transform={`translate(${position.x} ${position.y})
             rotate(${position.angle})
             scale(.85)`}
          opacity={arrived ? 0 : 1}
          className="finale-plane"
        >
          <PlaneDrawing />
        </g>
      </svg>

      <p className="finale-flight-caption" aria-live="polite">
        {arrived ? "Arrived." : ""}
      </p>
    </section>
  );
}
