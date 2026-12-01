import { useRef } from "react";

import type { PointerEvent as ReactPointerEvent } from "react";

import { motion, useReducedMotion } from "motion/react";

import {
  constellationStars,
  constellationWidth,
  constellationHeight,
  constellationStarCount,
} from "../../content/constellation";

import { playSound } from "../../components/audio/audioEngine";

interface ConstellationCanvasProps {
  connected: number;

  onConnect: (count: number) => void;
}

export default function ConstellationCanvas({
  connected,
  onConnect,
}: ConstellationCanvasProps) {
  const boardRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef(connected);

  const activePointer = useRef<number | null>(null);

  const reduced = Boolean(useReducedMotion());

  const complete = connected === constellationStarCount;

  function connectStar(index: number) {
    if (index !== progressRef.current || index >= constellationStarCount) {
      return;
    }

    const next = progressRef.current + 1;

    progressRef.current = next;

    playSound("star");

    onConnect(next);
  }

  /*
   * Convert pointer coordinates
   * into the constellation's
   * internal coordinate system.
   */

  function connectAt(clientX: number, clientY: number) {
    const bounds = boardRef.current?.getBoundingClientRect();

    if (!bounds) {
      return;
    }

    const next = constellationStars[progressRef.current];

    if (!next) {
      return;
    }

    const x = ((clientX - bounds.left) / bounds.width) * constellationWidth;

    const y = ((clientY - bounds.top) / bounds.height) * constellationHeight;

    const distance = Math.hypot(x - next.x, y - next.y);

    if (distance <= 15) {
      connectStar(progressRef.current);
    }
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (complete || event.button !== 0 || activePointer.current !== null) {
      return;
    }

    activePointer.current = event.pointerId;

    event.currentTarget.setPointerCapture(event.pointerId);

    connectAt(event.clientX, event.clientY);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (activePointer.current !== event.pointerId) {
      return;
    }

    connectAt(event.clientX, event.clientY);
  }

  function handlePointerEnd(event: ReactPointerEvent<HTMLDivElement>) {
    if (activePointer.current !== event.pointerId) {
      return;
    }

    activePointer.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <div
      ref={boardRef}
      className="constellation-board"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onLostPointerCapture={() => {
        activePointer.current = null;
      }}
    >
      <svg
        className="constellation-drawing"
        viewBox={`0 0 ${constellationWidth} ${constellationHeight}`}
        aria-hidden="true"
      >
        {/* Draw completed connections */}

        {constellationStars.map((star, index) => {
          if (index >= connected - 1) {
            return null;
          }

          const next = constellationStars[index + 1];

          if (!next) {
            return null;
          }

          return (
            <motion.line
              key={`line-${index}`}
              x1={star.x}
              y1={star.y}
              x2={next.x}
              y2={next.y}
              stroke="#C7CBD1"
              strokeWidth="1.15"
              strokeLinecap="round"
              initial={{
                pathLength: reduced ? 1 : 0,

                opacity: 0,
              }}
              animate={{
                pathLength: 1,
                opacity: 0.9,
              }}
              transition={{
                duration: reduced ? 0 : 0.38,
              }}
            />
          );
        })}

        {/* Close the heart */}

        {complete && (
          <motion.line
            x1={constellationStars[constellationStarCount - 1].x}
            y1={constellationStars[constellationStarCount - 1].y}
            x2={constellationStars[0].x}
            y2={constellationStars[0].y}
            stroke="#D5D8DD"
            strokeWidth="1.15"
            strokeLinecap="round"
            initial={{
              pathLength: reduced ? 1 : 0,

              opacity: 0,
            }}
            animate={{
              pathLength: 1,
              opacity: 1,
            }}
            transition={{
              duration: reduced ? 0 : 0.5,
            }}
          />
        )}

        {/* Individual stars */}

        {constellationStars.map((star, index) => {
          const visited = index < connected;

          const next = index === connected;

          return (
            <g
              key={`star-${index}`}
              transform={`translate(${star.x} ${star.y})`}
            >
              <circle
                className={next ? "constellation-next-glow" : undefined}
                r={next ? 9 : 5.5}
                fill="#D5D8DD"
                opacity={next ? 0.16 : visited ? 0.11 : 0.035}
              />

              <circle
                r={next ? 3 : visited ? 2.5 : 1.8}
                fill={visited ? "#D5D8DD" : "#FFFFFF"}
                opacity={visited || next ? 1 : 0.48}
              />

              {next && (
                <path
                  d="M-6 0 H6 M0 -6 V6"
                  stroke="#F5F5F7"
                  strokeWidth="0.7"
                  strokeLinecap="round"
                />
              )}
            </g>
          );
        })}

        {/* The key discovered inside the heart */}

        {complete && (
          <motion.g
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: reduced ? 0 : 0.4,

              duration: reduced ? 0 : 0.6,
            }}
          >
            <g
              transform="translate(150 125) rotate(-30)"
              stroke="#D1D5DB"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cy="-17" r="10" />

              <path
                d="
                  M0 -7
                  V29
                  H11

                  M0 17 H8
                "
              />
            </g>
          </motion.g>
        )}
      </svg>

      {/* Accessible star interaction targets */}

      {constellationStars.map((star, index) => (
        <button
          key={index}
          type="button"
          className="constellation-star-target"
          style={{
            left: `${(star.x / constellationWidth) * 100}%`,

            top: `${(star.y / constellationHeight) * 100}%`,
          }}
          aria-label={
            index < connected
              ? `Star ${index + 1}, connected`
              : `Connect star ${index + 1}`
          }
          tabIndex={index === connected ? 0 : -1}
          disabled={complete}
          onClick={() => connectStar(index)}
        />
      ))}
    </div>
  );
}
