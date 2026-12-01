import { useRef, useState } from "react";

import type { PointerEvent as ReactPointerEvent } from "react";

import { motion, useReducedMotion } from "motion/react";

import type { CouponDefinition } from "../../content/coupons";

import { playSound } from "../../components/audio/audioEngine";

interface CouponPaperProps {
  coupon: CouponDefinition;
  torn?: boolean;
}

export function CouponPaper({ coupon, torn = false }: CouponPaperProps) {
  return (
    <div
      className={torn ? "coupon-paper coupon-paper--torn" : "coupon-paper"}
      style={{
        backgroundColor: coupon.color,
      }}
    >
      <span
        className="coupon-label"
        style={{
          color: coupon.accent,
        }}
      >
        Birthday coupon
      </span>

      <div className="coupon-content">
        <h2 className="coupon-title">{coupon.title}</h2>

        <p className="coupon-description">{coupon.description}</p>
      </div>

      <span
        className="coupon-expiry"
        style={{
          color: coupon.accent,
        }}
      >
        No expiry
      </span>
    </div>
  );
}

interface CouponProps {
  coupon: CouponDefinition;

  disabled: boolean;

  onTear: (coupon: CouponDefinition, source: DOMRect) => void;
}

interface DragPosition {
  x: number;
  y: number;
}

const TEAR_THRESHOLD = 48;

export default function Coupon({ coupon, disabled, onTear }: CouponProps) {
  const paperRef = useRef<HTMLDivElement>(null);

  const pointerStart = useRef<DragPosition | null>(null);

  const hasTorn = useRef(false);

  const [dragging, setDragging] = useState(false);

  const [torn, setTorn] = useState(false);

  const [drag, setDrag] = useState<DragPosition>({
    x: 0,
    y: 0,
  });

  const reducedMotion = Boolean(useReducedMotion());

  function tearCoupon() {
    if (disabled || hasTorn.current || !paperRef.current) {
      return;
    }

    const source = paperRef.current.getBoundingClientRect();

    hasTorn.current = true;

    playSound("paper-tear");

    setDragging(false);

    setTorn(true);

    onTear(coupon, source);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    if (disabled || torn || event.button !== 0) {
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);

    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
    };

    setDragging(true);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!pointerStart.current || torn) {
      return;
    }

    const deltaX = event.clientX - pointerStart.current.x;

    const deltaY = event.clientY - pointerStart.current.y;

    setDrag({
      x: Math.max(0, Math.min(deltaX, 120)),

      y: Math.max(-90, Math.min(deltaY, 90)),
    });
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!pointerStart.current) {
      return;
    }

    const deltaX = event.clientX - pointerStart.current.x;

    const deltaY = event.clientY - pointerStart.current.y;

    const totalDistance = Math.hypot(deltaX, deltaY);

    const tearingDistance = Math.hypot(Math.max(0, deltaX), deltaY);

    pointerStart.current = null;

    setDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    /*
     * A sufficiently large drag tears the ticket.
     * A normal click also collects it.
     */

    if (tearingDistance >= TEAR_THRESHOLD || totalDistance < 6) {
      tearCoupon();

      return;
    }

    setDrag({
      x: 0,
      y: 0,
    });
  }

  function cancelDrag() {
    pointerStart.current = null;

    setDragging(false);

    setDrag({
      x: 0,
      y: 0,
    });
  }

  const tearProgress = Math.hypot(drag.x, drag.y);

  return (
    <div
      className={[
        "coupon-ticket",
        dragging ? "coupon-ticket--dragging" : "",
        torn ? "coupon-ticket--torn" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Main collectable ticket */}

      <div
        ref={paperRef}
        className="coupon-paper-wrapper"
        style={{
          visibility: torn ? "hidden" : "visible",
        }}
      >
        <CouponPaper coupon={coupon} torn={tearProgress > 12 || torn} />
      </div>

      {/* Detachable ticket stub */}

      <motion.button
        type="button"
        className={[
          "coupon-stub",
          tearProgress > 12 || torn ? "coupon-stub--torn" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          backgroundColor: coupon.color,

          color: coupon.accent,

          borderColor: coupon.accent,
        }}
        aria-label={`Tear and collect ${coupon.title}`}
        title="Drag or click to tear"
        disabled={disabled || torn}
        initial={false}
        animate={
          torn
            ? {
                x: drag.x + 65,
                y: drag.y + 100,
                rotate: 28,
                opacity: 0,
              }
            : {
                x: drag.x,
                y: drag.y,
                rotate: drag.y * 0.13,
                opacity: 1,
              }
        }
        transition={
          reducedMotion
            ? {
                duration: 0,
              }
            : dragging
              ? {
                  duration: 0,
                }
              : torn
                ? {
                    duration: 0.45,
                    ease: "easeIn",
                  }
                : {
                    type: "spring",
                    stiffness: 350,
                    damping: 26,
                  }
        }
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={cancelDrag}
        onClick={(event) => {
          /*
           * Keyboard-generated activation.
           * Pointer activation is handled above.
           */

          if (event.detail === 0) {
            tearCoupon();
          }
        }}
      >
        <span className="coupon-number">{coupon.number}</span>

        <span className="coupon-barcode" aria-hidden="true">
          {Array.from({ length: 11 }, (_, index) => (
            <span key={index} />
          ))}
        </span>

        <span className="coupon-tear-label">Tear</span>
      </motion.button>
    </div>
  );
}
