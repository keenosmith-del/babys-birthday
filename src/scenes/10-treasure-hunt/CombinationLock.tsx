import { useEffect, useRef } from "react";

import { ChevronUp, ChevronDown } from "lucide-react";

import { playSound } from "../../components/audio/audioEngine";

interface CombinationLockProps {
  value: readonly number[];

  disabled?: boolean;

  onChange: (digits: number[]) => void;
}

interface DigitControlProps {
  digit: number;

  index: number;

  disabled: boolean;

  onChange: (digit: number) => void;
}

function DigitControl({ digit, index, disabled, onChange }: DigitControlProps) {
  const wheelRef = useRef<HTMLDivElement>(null);

  const lastWheelAt = useRef(0);

  function change(next: number) {
    if (disabled) {
      return;
    }

    const normalised = ((next % 10) + 10) % 10;

    if (normalised === digit) {
      return;
    }

    playSound("select");

    onChange(normalised);
  }

  /*
   * Handle mouse-wheel and trackpad
   * input without scrolling the page.
   */

  useEffect(() => {
    const element = wheelRef.current;

    if (!element || disabled) {
      return;
    }

    function handleWheel(event: WheelEvent) {
      if (event.deltaY === 0) {
        return;
      }

      event.preventDefault();

      const now = performance.now();

      if (now - lastWheelAt.current < 150) {
        return;
      }

      lastWheelAt.current = now;

      const next = (digit + (event.deltaY < 0 ? 1 : 9)) % 10;

      playSound("select");

      onChange(next);
    }

    element.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      element.removeEventListener("wheel", handleWheel);
    };
  }, [digit, disabled, onChange]);

  return (
    <div ref={wheelRef} className="private-digit-wheel">
      <button
        type="button"
        className="private-digit-arrow"
        aria-label={`Increase digit ${index + 1}`}
        disabled={disabled}
        onClick={() => change(digit + 1)}
      >
        <ChevronUp size={18} strokeWidth={1.6} />
      </button>

      <div
        className="private-digit-value"
        role="spinbutton"
        aria-label={`Combination digit ${index + 1}`}
        aria-valuemin={0}
        aria-valuemax={9}
        aria-valuenow={digit}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(event) => {
          if (disabled) {
            return;
          }

          if (event.key === "ArrowUp") {
            event.preventDefault();

            change(digit + 1);
          } else if (event.key === "ArrowDown") {
            event.preventDefault();

            change(digit - 1);
          } else if (/^[0-9]$/.test(event.key)) {
            event.preventDefault();

            change(Number(event.key));
          }
        }}
      >
        {digit}
      </div>

      <button
        type="button"
        className="private-digit-arrow"
        aria-label={`Decrease digit ${index + 1}`}
        disabled={disabled}
        onClick={() => change(digit - 1)}
      >
        <ChevronDown size={18} strokeWidth={1.6} />
      </button>
    </div>
  );
}

export default function CombinationLock({
  value,
  disabled = false,
  onChange,
}: CombinationLockProps) {
  return (
    <div
      className="private-combination"
      role="group"
      aria-label="Four-digit secret combination"
    >
      {value.map((digit, index) => (
        <DigitControl
          key={index}
          index={index}
          digit={digit}
          disabled={disabled}
          onChange={(next) => {
            const digits = [...value];

            digits[index] = next;

            onChange(digits);
          }}
        />
      ))}
    </div>
  );
}
