import { useEffect, useState } from "react";

const MESSAGE = [..."Happy Birthday baby", " ", "♥️"];

const INITIAL_DELAY = 600;
const CHARACTER_DELAY = 85;

export default function App() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let index = 0;
    let timeoutId: number;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleCount(MESSAGE.length);
      return;
    }

    const typeNextCharacter = () => {
      index += 1;

      setVisibleCount(index);

      if (index < MESSAGE.length) {
        timeoutId = window.setTimeout(typeNextCharacter, CHARACTER_DELAY);
      }
    };

    timeoutId = window.setTimeout(typeNextCharacter, INITIAL_DELAY);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <main className="birthday-screen">
      <h1 className="birthday-message" aria-label={MESSAGE.join("")}>
        <span aria-hidden="true">
          {MESSAGE.slice(0, visibleCount).join("")}
        </span>
      </h1>
    </main>
  );
}
