import { useRef, useState } from "react";

import type { PointerEvent as ReactPointerEvent } from "react";

import { Pencil, Undo2 } from "lucide-react";

import { playSound } from "../../components/audio/audioEngine";

import { CoupleDrawing } from "./CoupleIllustration";

interface Point {
  x: number;
  y: number;
}

interface PictureStroke {
  id: number;
  color: string;
  points: Point[];
}

interface PictureEditorProps {
  onCollect: (imageDataUrl: string, caption: string, source: DOMRect) => void;
}

const CHARCOAL = "#1D1D1F";
const DUSTY_ROSE = "#C997A0";

const MAX_STROKES = 60;
const MAX_POINTS = 300;

function roundCoordinate(value: number) {
  return Math.round(value * 10) / 10;
}

export default function PictureEditor({ onCollect }: PictureEditorProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  const activePointer = useRef<number | null>(null);

  const activeStroke = useRef<number | null>(null);

  const lastPoint = useRef<Point | null>(null);

  const nextStrokeId = useRef(0);

  const pointCount = useRef(0);

  const collected = useRef(false);

  const [drawingEnabled, setDrawingEnabled] = useState(false);

  const [ink, setInk] = useState(CHARCOAL);

  const [strokes, setStrokes] = useState<PictureStroke[]>([]);

  const [caption, setCaption] = useState("");

  function getPoint(event: ReactPointerEvent<SVGSVGElement>): Point | null {
    const svg = event.currentTarget;

    const matrix = svg.getScreenCTM();

    if (!matrix) {
      return null;
    }

    const point = svg.createSVGPoint();

    point.x = event.clientX;

    point.y = event.clientY;

    const transformed = point.matrixTransform(matrix.inverse());

    return {
      x: roundCoordinate(Math.max(14, Math.min(306, transformed.x))),

      y: roundCoordinate(Math.max(14, Math.min(254, transformed.y))),
    };
  }

  function beginStroke(event: ReactPointerEvent<SVGSVGElement>) {
    if (
      !drawingEnabled ||
      event.button !== 0 ||
      activePointer.current !== null ||
      strokes.length >= MAX_STROKES ||
      collected.current
    ) {
      return;
    }

    const point = getPoint(event);

    if (!point) {
      return;
    }

    event.preventDefault();

    event.currentTarget.setPointerCapture(event.pointerId);

    activePointer.current = event.pointerId;

    const id = nextStrokeId.current++;

    activeStroke.current = id;

    lastPoint.current = point;

    pointCount.current = 1;

    setStrokes((current) => [
      ...current,
      {
        id,
        color: ink,
        points: [point],
      },
    ]);
  }

  function extendStroke(event: ReactPointerEvent<SVGSVGElement>) {
    if (
      activePointer.current !== event.pointerId ||
      activeStroke.current === null ||
      pointCount.current >= MAX_POINTS
    ) {
      return;
    }

    const point = getPoint(event);

    if (!point) {
      return;
    }

    const previous = lastPoint.current;

    if (
      previous &&
      Math.hypot(point.x - previous.x, point.y - previous.y) < 1.5
    ) {
      return;
    }

    const id = activeStroke.current;

    lastPoint.current = point;

    pointCount.current += 1;

    setStrokes((current) =>
      current.map((stroke) =>
        stroke.id === id
          ? {
              ...stroke,

              points: [...stroke.points, point],
            }
          : stroke,
      ),
    );
  }

  function resetPointer() {
    activePointer.current = null;

    activeStroke.current = null;

    lastPoint.current = null;

    pointCount.current = 0;
  }

  function endStroke(event: ReactPointerEvent<SVGSVGElement>) {
    if (activePointer.current !== event.pointerId) {
      return;
    }

    resetPointer();

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function changeInk(color: string) {
    playSound("select");

    setInk(color);

    setDrawingEnabled(true);
  }

  function undoStroke() {
    if (activePointer.current !== null) {
      return;
    }

    setStrokes((current) => current.slice(0, -1));
  }

  function clearDrawing() {
    if (activePointer.current !== null) {
      return;
    }

    setStrokes([]);
  }

  function keepPicture() {
    const svg = svgRef.current;

    if (!svg || collected.current || activePointer.current !== null) {
      return;
    }

    collected.current = true;

    /*
     * Export the exact artwork, including
     * her drawing and caption.
     */

    const clone = svg.cloneNode(true) as SVGSVGElement;

    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");

    clone.setAttribute("width", "640");

    clone.setAttribute("height", "660");

    clone.removeAttribute("class");

    clone.removeAttribute("tabindex");

    const markup = new XMLSerializer().serializeToString(clone);

    const imageDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;

    onCollect(
      imageDataUrl,
      caption.trim() || "Us ♥",
      svg.getBoundingClientRect(),
    );
  }

  return (
    <div className="picture-editor">
      <div className="picture-annotation-anchor">
        <svg
          ref={svgRef}
          className={[
            "picture-artwork",

            drawingEnabled ? "picture-artwork--drawing" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          viewBox="0 0 320 330"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Our illustrated picture"
          onPointerDown={beginStroke}
          onPointerMove={extendStroke}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
          onLostPointerCapture={resetPointer}
        >
          {/* White photographic paper */}

          <rect
            x="0.5"
            y="0.5"
            width="319"
            height="329"
            fill="#FFFFFF"
            stroke="#E8E8ED"
          />

          {/* Photograph area */}

          <rect x="13" y="13" width="294" height="242" fill="#FAFAFA" />

          <g transform="translate(16 8) scale(0.9)">
            <CoupleDrawing together />
          </g>

          {/* Her hand-drawn additions */}

          {strokes.map((stroke) => {
            if (stroke.points.length === 1) {
              const point = stroke.points[0];

              return (
                <circle
                  key={stroke.id}
                  cx={point.x}
                  cy={point.y}
                  r="1.1"
                  fill={stroke.color}
                />
              );
            }

            return (
              <polyline
                key={stroke.id}
                points={stroke.points
                  .map((point) => `${point.x},${point.y}`)
                  .join(" ")}
                stroke={stroke.color}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            );
          })}

          {/* Optional personal caption */}

          <text
            x="160"
            y="295"
            textAnchor="middle"
            fontFamily='-apple-system, "Helvetica Neue", Arial, sans-serif'
            fontSize="14"
            fontStyle="italic"
            fill="#1D1D1F"
            textLength={caption.length > 28 ? 265 : undefined}
            lengthAdjust="spacingAndGlyphs"
          >
            {caption.trim() || "Our first polaroid ♥"}
          </text>
        </svg>

        {/* Handwritten annotation outside the photograph */}

        <svg
          className="picture-annotation"
          viewBox="0 0 180 100"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="We're cute, with an arrow pointing to our picture"
        >
          {/* Hand-drawn curved arrow */}

          <path
            className="picture-annotation-arrow"
            d="
          M136 35
          C144 57
          101 77
          7 70
        "
            pathLength={1}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Arrowhead draws in separately */}

          <path
            className="picture-annotation-arrowhead"
            d="
          M20 61
          L7 70
          L21 78
        "
            pathLength={1}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Personal handwritten note */}

          <text
            className="picture-annotation-text"
            x="99"
            y="25"
            textAnchor="middle"
            transform="rotate(5 99 25)"
            fill="currentColor"
          >
            We're cute 😌
          </text>
        </svg>
      </div>

      <p className="picture-editor-hint">You can draw on it if you want..</p>

      <div className="picture-tools" aria-label="Drawing tools">
        <button
          type="button"
          className={[
            "picture-tool",

            drawingEnabled ? "picture-tool--active" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-label="Toggle drawing mode"
          aria-pressed={drawingEnabled}
          title="Draw"
          onClick={() => {
            playSound("select");

            setDrawingEnabled((current) => !current);
          }}
        >
          <Pencil size={16} />
        </button>

        <button
          type="button"
          className={[
            "picture-ink",

            drawingEnabled && ink === CHARCOAL ? "picture-ink--selected" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-label="Charcoal ink"
          aria-pressed={drawingEnabled && ink === CHARCOAL}
          onClick={() => changeInk(CHARCOAL)}
        >
          <span
            style={{
              background: CHARCOAL,
            }}
          />
        </button>

        <button
          type="button"
          className={[
            "picture-ink",

            drawingEnabled && ink === DUSTY_ROSE ? "picture-ink--selected" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-label="Dusty rose ink"
          aria-pressed={drawingEnabled && ink === DUSTY_ROSE}
          onClick={() => changeInk(DUSTY_ROSE)}
        >
          <span
            style={{
              background: DUSTY_ROSE,
            }}
          />
        </button>

        <span className="picture-tool-divider" aria-hidden="true" />

        <button
          type="button"
          className="picture-tool"
          aria-label="Undo last drawing stroke"
          title="Undo"
          disabled={strokes.length === 0}
          onClick={undoStroke}
        >
          <Undo2 size={17} />
        </button>

        <button
          type="button"
          className="picture-clear"
          disabled={strokes.length === 0}
          onClick={clearDrawing}
        >
          Clear
        </button>
      </div>

      <input
        type="text"
        className="picture-caption-input birthday-text-input"
        aria-label="Picture caption"
        placeholder="Write something..."
        maxLength={36}
        value={caption}
        onChange={(event) => setCaption(event.target.value)}
      />

      <button
        type="button"
        className="button button--primary"
        onClick={keepPicture}
      >
        Keep this
      </button>
    </div>
  );
}
