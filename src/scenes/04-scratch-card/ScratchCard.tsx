import { useLayoutEffect, useRef } from "react";

import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";

import { scratchCardSecrets } from "../../content/scratchCard";

import {
  playSound,
  createScratchFriction,
} from "../../components/audio/audioEngine";

const CANVAS_WIDTH = 520;
const CANVAS_HEIGHT = 280;

const PIXEL_RATIO = 2;

const BRUSH_SIZE = 40;

const REVEAL_THRESHOLD = 0.99;

interface Point {
  x: number;
  y: number;
}

interface ScratchCardPaperProps {
  children?: ReactNode;
  revealed?: boolean;
}

export function ScratchCardPaper({
  children,
  revealed = true,
}: ScratchCardPaperProps) {
  return (
    <div className="scratch-card-paper">
      <div className="scratch-card-secret" aria-hidden={!revealed}>
        <svg
          className="scratch-card-star"
          viewBox="0 0 40 40"
          aria-hidden="true"
        >
          <path
            d="
              M20 1
              L24 16
              L39 20
              L24 24
              L20 39
              L16 24
              L1 20
              L16 16
              Z
            "
            fill="currentColor"
          />
        </svg>

        <div className="scratch-secret-group">
          <span className="scratch-secret-label">Secret passphrase</span>

          <span className="scratch-passphrase">
            {scratchCardSecrets.passphrase}
          </span>
        </div>

        <div className="scratch-secret-group">
          <span className="scratch-secret-label">Secret combination</span>

          <div className="scratch-combination">
            {scratchCardSecrets.combination.split("").map((digit, index) => (
              <span key={index} className="scratch-combination-digit">
                {digit}
              </span>
            ))}
          </div>
        </div>

        <p className="scratch-key-clue">{scratchCardSecrets.keyClue}</p>
      </div>

      {children}
    </div>
  );
}

interface ScratchCardProps {
  revealed: boolean;

  onReveal: () => void;

  onProgress: (progress: number) => void;
}

export default function ScratchCard({
  revealed,
  onReveal,
  onProgress,
}: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  const activePointer = useRef<number | null>(null);

  const previousPoint = useRef<Point | null>(null);

  const scratchFriction = useRef(createScratchFriction());

  const lastScratchTime = useRef(0);

  const completed = useRef(false);

  const lastProgressCheck = useRef(0);

  /*
   * Create an opaque, textured lilac coating.
   */

  useLayoutEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    canvas.width = CANVAS_WIDTH * PIXEL_RATIO;

    canvas.height = CANVAS_HEIGHT * PIXEL_RATIO;

    const context = canvas.getContext("2d", {
      willReadFrequently: true,
    });

    if (!context) {
      return;
    }

    contextRef.current = context;

    context.setTransform(PIXEL_RATIO, 0, 0, PIXEL_RATIO, 0, 0);

    context.globalCompositeOperation = "source-over";

    context.fillStyle = "#E7DCC8";

    context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    /*
     * Fine matte paper texture.
     * No metallic gradient.
     */

    for (let index = 0; index < 9000; index++) {
      const x = Math.random() * CANVAS_WIDTH;

      const y = Math.random() * CANVAS_HEIGHT;

      context.fillStyle =
        index % 2 === 0 ? "rgba(255,255,255,0.14)" : "rgba(92,78,54,0.035)";

      context.fillRect(x, y, 1, 1);
    }

    /*
     * Question mark on the
     * unscratched coating.
     */

    context.fillStyle = "#8D7B5C";

    context.textAlign = "center";

    context.textBaseline = "middle";

    context.font = '500 56px -apple-system, "Helvetica Neue", sans-serif';

    context.fillText("?", CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 25);

    /*
     * Coating instructions.
     */

    context.textAlign = "center";

    context.textBaseline = "middle";

    context.font = '500 12px -apple-system, "Helvetica Neue", sans-serif';

    context.fillText(
      "S C R A T C H   T O   R E V E A L",
      CANVAS_WIDTH / 2,
      CANVAS_HEIGHT / 2 + 32,
    );

    /*
     * Subsequent strokes erase the coating.
     */

    context.globalCompositeOperation = "destination-out";

    completed.current = false;

    activePointer.current = null;

    previousPoint.current = null;

    lastProgressCheck.current = 0;

    lastScratchTime.current = 0;

    return () => {
      scratchFriction.current.stop();

      contextRef.current = null;

      activePointer.current = null;

      previousPoint.current = null;

      lastScratchTime.current = 0;
    };
  }, []);

  function getPoint(event: ReactPointerEvent<HTMLCanvasElement>): Point {
    const rect = event.currentTarget.getBoundingClientRect();

    return {
      x: ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,

      y: ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
    };
  }

  function revealCard() {
    if (completed.current) {
      return;
    }

    completed.current = true;

    scratchFriction.current.stop();

    lastScratchTime.current = 0;

    activePointer.current = null;

    previousPoint.current = null;

    playSound("reveal");

    onProgress(1);

    onReveal();
  }

  /*
   * Calculate the actual proportion
   * of transparent coating.
   */

  function checkProgress(force = false) {
    const canvas = canvasRef.current;

    const context = contextRef.current;

    if (!canvas || !context || completed.current) {
      return;
    }

    const now = performance.now();

    if (!force && now - lastProgressCheck.current < 100) {
      return;
    }

    lastProgressCheck.current = now;

    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;

    let transparentPixels = 0;

    let sampledPixels = 0;

    /*
     * Sample pixels at regular intervals
     * rather than processing every pixel.
     */

    for (let y = 0; y < canvas.height; y += 8) {
      for (let x = 0; x < canvas.width; x += 8) {
        const alphaIndex = (y * canvas.width + x) * 4 + 3;

        sampledPixels += 1;

        if (pixels[alphaIndex] < 32) {
          transparentPixels += 1;
        }
      }
    }

    const coverage = transparentPixels / sampledPixels;

    onProgress(Math.min(coverage / REVEAL_THRESHOLD, 1));

    if (coverage >= REVEAL_THRESHOLD) {
      revealCard();
    }
  }

  /*
   * Erase continuously between points.
   * This prevents gaps during fast scratching.
   */

  function scratch(point: Point) {
    const context = contextRef.current;

    if (!context || completed.current) {
      scratchFriction.current.stop();

      return;
    }

    const previous = previousPoint.current;

    const now = performance.now();

    const elapsed =
      lastScratchTime.current > 0 ? now - lastScratchTime.current : 16;

    lastScratchTime.current = now;

    /*
     * Only produce friction when the
     * cursor actually moves across
     * the scratchable surface.
     */

    const insideCard =
      point.x >= 0 &&
      point.x <= CANVAS_WIDTH &&
      point.y >= 0 &&
      point.y <= CANVAS_HEIGHT;

    if (insideCard && previous) {
      const distance = Math.hypot(point.x - previous.x, point.y - previous.y);

      scratchFriction.current.move(distance, elapsed);
    } else {
      scratchFriction.current.stop();
    }

    /*
     * Preserve the existing continuous
     * canvas erasing behaviour.
     */

    context.globalCompositeOperation = "destination-out";

    if (!previous) {
      context.beginPath();

      context.arc(point.x, point.y, BRUSH_SIZE / 2, 0, Math.PI * 2);

      context.fill();
    } else {
      context.lineWidth = BRUSH_SIZE;

      context.lineCap = "round";

      context.lineJoin = "round";

      context.beginPath();

      context.moveTo(previous.x, previous.y);

      context.lineTo(point.x, point.y);

      context.stroke();
    }

    previousPoint.current = point;
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (
      revealed ||
      completed.current ||
      event.button !== 0 ||
      activePointer.current !== null
    ) {
      return;
    }

    event.preventDefault();

    event.currentTarget.setPointerCapture(event.pointerId);

    activePointer.current = event.pointerId;

    previousPoint.current = null;

    lastScratchTime.current = 0;

    scratch(getPoint(event));

    checkProgress(true);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (activePointer.current !== event.pointerId || completed.current) {
      return;
    }

    scratch(getPoint(event));

    checkProgress();
  }

  function finishScratch(event: ReactPointerEvent<HTMLCanvasElement>) {
    scratchFriction.current.stop();

    activePointer.current = null;

    previousPoint.current = null;

    lastScratchTime.current = 0;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    checkProgress(true);
  }

  return (
    <ScratchCardPaper revealed={revealed}>
      <canvas
        ref={canvasRef}
        className={[
          "scratch-card-canvas",

          revealed ? "scratch-card-canvas--revealed" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-hidden="true"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishScratch}
        onPointerCancel={finishScratch}
        onLostPointerCapture={() => {
          scratchFriction.current.stop();

          activePointer.current = null;

          previousPoint.current = null;

          lastScratchTime.current = 0;
        }}
      />

      {!revealed && (
        <button
          type="button"
          className="scratch-accessible-reveal"
          onClick={revealCard}
        >
          Reveal without scratching
        </button>
      )}
    </ScratchCardPaper>
  );
}
