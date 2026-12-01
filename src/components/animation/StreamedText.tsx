import { useEffect, useMemo, useState } from "react";

interface StreamedTextProps {
  text: string;
  initialDelayMs?: number;
  characterDelayMs?: number;
  instant?: boolean;
  onComplete?: () => void;
}

export default function StreamedText({
  text,
  initialDelayMs = 600,
  characterDelayMs = 85,
  instant = false,
  onComplete,
}: StreamedTextProps) {
  const characters = useMemo(() => {
    const segmenter = new Intl.Segmenter(undefined, {
      granularity: "grapheme",
    });

    return Array.from(segmenter.segment(text), ({ segment }) => segment);
  }, [text]);

  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (instant) {
      setVisibleCount(characters.length);
      return;
    }

    setVisibleCount(0);

    if (characters.length === 0) {
      return;
    }

    let index = 0;
    let timeoutId: number;

    const revealNextCharacter = () => {
      index += 1;

      setVisibleCount(index);

      if (index < characters.length) {
        timeoutId = window.setTimeout(revealNextCharacter, characterDelayMs);
      }
    };

    timeoutId = window.setTimeout(revealNextCharacter, initialDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [characters, initialDelayMs, characterDelayMs, instant]);

  useEffect(() => {
    if (visibleCount === characters.length) {
      onComplete?.();
    }
  }, [visibleCount, characters.length, onComplete]);

  return (
    <span aria-hidden="true">{characters.slice(0, visibleCount).join("")}</span>
  );
}
