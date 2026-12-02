import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { playSound } from "../../components/audio/audioEngine";

import type { CakeConfiguration } from "../../content/cake";

import CakeIllustration, {
  CAKE_WIDTH,
  CAKE_HEIGHT,
  getCandlePosition,
} from "../12-cake-builder/CakeIllustration";

interface CandleSequenceProps {
  cake: CakeConfiguration;

  onDark: () => void;

  onComplete: () => void;
}

type Phase =
  | "lighting"
  | "ready"
  | "wish"
  | "count-intro"
  | "countdown"
  | "blow"
  | "first-blow"
  | "retry"
  | "second-blow"
  | "smoke"
  | "dark";

export default function CandleSequence({
  cake,
  onDark,
  onComplete,
}: CandleSequenceProps) {
  const [phase, setPhase] = useState<Phase>("lighting");

  const [litCandles, setLitCandles] = useState<number[]>([]);

  const [count, setCount] = useState(3);

  const blowButtonRef = useRef<HTMLButtonElement>(null);

  const blowLocked = useRef(false);

  const litRef = useRef(new Set<number>());

  const reduced = Boolean(useReducedMotion());

  const allLit = litCandles.length === cake.candles;

  const blowing = phase === "first-blow" || phase === "second-blow";

  const dark = phase === "dark";

  const extinguishing =
    phase === "second-blow" || phase === "smoke" || phase === "dark";

  const smokingCandles = extinguishing
    ? Array.from({ length: cake.candles }, (_, i) => i).filter(
        (i) => !litCandles.includes(i),
      )
    : [];

  /*
   * Light individual candles.
   *
   * The ref prevents repeated
   * clicks from replaying ignition.
   */

  function lightCandle(index: number) {
    if (
      phase !== "lighting" ||
      index < 0 ||
      index >= cake.candles ||
      litRef.current.has(index)
    ) {
      return;
    }

    litRef.current.add(index);

    playSound("candle");

    setLitCandles([...litRef.current]);
  }

  function prepareWish() {
    if (phase !== "lighting" || !allLit) {
      return;
    }

    playSound("select");

    setPhase("ready");
  }

  function startCountdown() {
    if (phase !== "ready") {
      return;
    }

    setCount(3);

    setPhase("wish");
  }

  /*
   * Timed narrative and countdown.
   *
   * All timers are cleaned up when
   * their phase changes or the
   * experience is reset.
   */

  useEffect(() => {
    let timer: number | undefined;

    switch (phase) {
      case "wish":
        timer = window.setTimeout(() => setPhase("count-intro"), 2800);

        break;

      case "count-intro":
        timer = window.setTimeout(() => setPhase("countdown"), 1900);

        break;

      case "countdown":
        playSound("wish-countdown");

        timer = window.setTimeout(() => {
          if (count > 1) {
            setCount(count - 1);
          } else {
            playSound("wish-go");

            setPhase("blow");
          }
        }, 1250);

        break;

      case "first-blow":
        timer = window.setTimeout(
          () => {
            blowLocked.current = false;

            setPhase("retry");
          },
          reduced ? 750 : 1250,
        );

        break;

      case "smoke":
        timer = window.setTimeout(
          () => {
            onDark();

            setPhase("dark");
          },
          reduced ? 350 : 1000,
        );

        break;

      case "dark":
        timer = window.setTimeout(
          onComplete,

          reduced ? 500 : 2200,
        );

        break;

      default:
        break;
    }

    return () => {
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }
    };
  }, [phase, count, reduced, onDark, onComplete]);

  /*
   * Second blow: extinguish candles
   * in quick succession.
   *
   * Each candle produces smoke
   * immediately after its flame
   * disappears.
   */

  useEffect(() => {
    if (phase !== "second-blow") {
      return;
    }

    const timers: number[] = [];

    for (let index = 0; index < cake.candles; index++) {
      const timer = window.setTimeout(
        () => {
          litRef.current.delete(index);

          setLitCandles([...litRef.current]);
        },
        reduced ? 0 : 220 + index * 70,
      );

      timers.push(timer);
    }

    timers.push(
      window.setTimeout(
        () => setPhase("smoke"),

        reduced ? 100 : 320 + cake.candles * 70,
      ),
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [phase, cake.candles, reduced]);

  /*
   * Make Space or Enter available
   * without requiring her to look
   * at the keyboard or screen.
   */

  useEffect(() => {
    if (phase === "blow" || phase === "retry") {
      blowButtonRef.current?.focus({
        preventScroll: true,
      });
    }
  }, [phase]);

  function blowCandles() {
    if (blowLocked.current) {
      return;
    }

    if (phase !== "blow" && phase !== "retry") {
      return;
    }

    blowLocked.current = true;

    playSound("candle-blow");

    if (phase === "blow") {
      /*
       * First attempt always fails.
       *
       * The flames flicker and bend,
       * but no candle is extinguished.
       */

      setPhase("first-blow");

      return;
    }

    /*
     * Second attempt always works.
     */

    setPhase("second-blow");
  }

  const heading =
    phase === "lighting"
      ? allLit
        ? "There we go, baby."
        : "Light your candles."
      : phase === "ready"
        ? "Okay baby, close your eyes."
        : phase === "wish"
          ? "Make a wish."
          : phase === "count-intro"
            ? "On the count of three..."
            : phase === "countdown"
              ? String(count)
              : phase === "blow"
                ? "Blow out your candles."
                : phase === "retry"
                  ? "Blow harder, baby."
                  : "";

  return (
    <section
      className={`birthday-wish-scene${
        dark ? " birthday-wish-scene--dark" : ""
      }`}
      aria-label="Birthday candle sequence"
    >
      {/* Stable narrative position */}

      <div className="birthday-wish-heading" aria-live="polite">
        <AnimatePresence mode="wait">
          {heading && (
            <motion.h1
              key={heading}
              className={
                phase === "countdown"
                  ? "birthday-message birthday-wish-count"
                  : "birthday-message"
              }
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              transition={{
                duration: reduced ? 0 : phase === "countdown" ? 0.18 : 0.35,
              }}
            >
              {heading}
            </motion.h1>
          )}
        </AnimatePresence>
      </div>

      {/* The completed birthday cake */}

      <div
        className={[
          "birthday-wish-artwork",

          dark ? "birthday-wish-artwork--dark" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <CakeIllustration
          cake={cake}
          litCandles={litCandles}
          smokingCandles={smokingCandles}
          blowing={blowing}
        />

        {/* Click individual candle wicks */}

        {phase === "lighting" &&
          Array.from({ length: cake.candles }, (_, index) => {
            const position = getCandlePosition(
              index,
              cake.candles,
              cake.layers,
            );

            const lit = litCandles.includes(index);

            return (
              <button
                key={index}
                type="button"
                className="birthday-candle-target"
                style={{
                  left: `${(position.x / CAKE_WIDTH) * 100}%`,

                  top: `${((position.y - 26) / CAKE_HEIGHT) * 100}%`,
                }}
                disabled={lit}
                aria-label={
                  lit ? `Candle ${index + 1}, lit` : `Light candle ${index + 1}`
                }
                title={lit ? "Already lit" : "Light this candle"}
                onClick={() => lightCandle(index)}
              />
            );
          })}
      </div>

      {/* Deliberate interactions */}

      <div className="birthday-wish-actions">
        {phase === "lighting" && (
          <>
            <p className="birthday-wish-hint" aria-live="polite">
              {litCandles.length} of {cake.candles} candles lit
            </p>

            {!allLit && (
              <p className="birthday-wish-hint">
                Click each candle to light it.
              </p>
            )}

            <button
              type="button"
              className="button button--primary"
              disabled={!allLit}
              onClick={prepareWish}
            >
              Make a wish
            </button>
          </>
        )}

        {phase === "ready" && (
          <>
            <p className="birthday-wish-hint">Listen for the countdown.</p>

            <p className="birthday-wish-hint">
              Press Space or click to blow when it's time.
            </p>

            <button
              type="button"
              className="button button--primary"
              onClick={startCountdown}
            >
              I'm ready
            </button>
          </>
        )}

        {(phase === "blow" || phase === "retry") && (
          <>
            <button
              ref={blowButtonRef}
              type="button"
              className="button button--primary birthday-blow-button"
              onKeyDown={(event) => {
                if (
                  event.repeat &&
                  (event.key === " " || event.key === "Enter")
                ) {
                  event.preventDefault();
                }
              }}
              onClick={blowCandles}
            >
              {phase === "retry" ? "Blow harder" : "Blow"}
            </button>

            <p className="birthday-wish-hint">Or press Space</p>
          </>
        )}
      </div>
    </section>
  );
}
