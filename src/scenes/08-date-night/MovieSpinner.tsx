import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "motion/react";

import { movieGenres, wheelColors } from "../../content/dateNight";

import type { MovieGenre } from "../../content/dateNight";

import { playSound } from "../../components/audio/audioEngine";

interface MovieSpinnerProps {
  onAccept: (genre: MovieGenre) => void;

  onBack: () => void;
}

const SEGMENT_ANGLE = 360 / movieGenres.length;

const SPIN_DURATION = 3400;

export default function MovieSpinner({ onAccept, onBack }: MovieSpinnerProps) {
  const [rotation, setRotation] = useState(0);

  const [spinning, setSpinning] = useState(false);

  const [result, setResult] = useState<MovieGenre | null>(null);

  const spinningRef = useRef(false);

  const timerRef = useRef<number | null>(null);

  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function spin() {
    if (spinningRef.current) {
      return;
    }

    const index = Math.floor(Math.random() * movieGenres.length);

    const currentAngle = ((rotation % 360) + 360) % 360;

    /*
     * Each segment is centred at
     * index × 60 degrees clockwise.
     *
     * Rotate its centre to the fixed
     * pointer at the top of the wheel.
     */

    const desiredAngle = (360 - index * SEGMENT_ANGLE) % 360;

    const difference = (desiredAngle - currentAngle + 360) % 360;

    const nextRotation = rotation + 360 * 5 + difference;

    spinningRef.current = true;

    setSpinning(true);

    setResult(null);

    playSound("select");

    setRotation(nextRotation);

    timerRef.current = window.setTimeout(
      () => {
        setResult(movieGenres[index]);

        setSpinning(false);

        spinningRef.current = false;

        timerRef.current = null;

        playSound("reveal");
      },
      reduced ? 0 : SPIN_DURATION + 50,
    );
  }

  return (
    <section className="date-spinner-scene">
      <h1 className="birthday-message">I know you can never make up your mind 😤</h1>

      <div className="date-spinner">
        {/* Rotating wheel */}

        <div
          className="date-spinner-wheel"
          style={{
            transform: `rotate(${rotation}deg)`,

            transition: reduced
              ? "none"
              : `transform ${SPIN_DURATION}ms cubic-bezier(0.12, 0.72, 0.12, 1)`,
          }}
        >
          <svg
            viewBox="0 0 300 300"
            aria-label="Movie genre selection wheel"
            role="img"
          >
            {movieGenres.map((genre, index) => (
              <g
                key={genre}
                transform={`rotate(${index * SEGMENT_ANGLE} 150 150)`}
              >
                <path
                  d="
                      M150 150
                      L87.5 41.747
                      A125 125 0 0 1
                      212.5 41.747
                      Z
                    "
                  fill={wheelColors[index]}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />

                <text
                  x="150"
                  y="77"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="500"
                  fill="#555559"
                >
                  {genre}
                </text>
              </g>
            ))}

            <circle
              cx="150"
              cy="150"
              r="125"
              stroke="#E8E8ED"
              strokeWidth="1"
              fill="none"
            />

            <circle cx="150" cy="150" r="20" fill="#FFFFFF" />

            <circle cx="150" cy="150" r="7" fill="#1D1D1F" />
          </svg>
        </div>

        {/* Stationary pointer */}

        <svg
          viewBox="0 0 300 300"
          className="date-spinner-pointer"
          aria-hidden="true"
        >
          <path
            d="
              M140 7
              H160
              Q163 7 161 11
              L152 32
              Q150 36 148 32
              L139 11
              Q137 7 140 7
              Z
            "
            fill="#1D1D1F"
          />
        </svg>
      </div>

      {/* Result */}

      <div className="date-spinner-result" aria-live="polite">
        {result ? (
          <p>{result} it is.</p>
        ) : (
          <span>{spinning ? "Let's see..." : "Give it a spin."}</span>
        )}
      </div>

      <div className="date-navigation">
        <button
          type="button"
          className="button button--secondary"
          disabled={spinning}
          onClick={spin}
        >
          {spinning ? "Spinning..." : result ? "Spin again" : "Spin"}
        </button>

        {result && !spinning && (
          <button
            type="button"
            className="button button--primary"
            onClick={() => {
              playSound("select");

              onAccept(result);
            }}
          >
            That'll do
          </button>
        )}
      </div>

      <button
        type="button"
        className="date-text-button"
        disabled={spinning}
        onClick={onBack}
      >
        Choose myself
      </button>
    </section>
  );
}
