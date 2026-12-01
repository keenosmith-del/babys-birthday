import { useEffect, useRef } from "react";

import { X } from "lucide-react";

import type { LoveLetterContent } from "../../content/loveLetter";

import LetterPaper from "../../scenes/11-love-letter/LetterPaper";

import { playSound } from "../audio/audioEngine";

import "../../scenes/11-love-letter/love-letter.css";

interface LetterReaderProps {
  letter: LoveLetterContent;

  onClose: () => void;
}

export default function LetterReader({ letter, onClose }: LetterReaderProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    closeRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  function closeReader() {
    playSound("paper");

    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="collected-letter-dialog"
      aria-label="Read your collected love letter"
      onCancel={(event) => {
        event.preventDefault();

        closeReader();
      }}
    >
      <header className="collected-letter-toolbar">
        <div>
          <h2>A letter from me to you</h2>

          <p>{letter.date}</p>
        </div>

        <button
          ref={closeRef}
          type="button"
          className="collected-letter-close"
          aria-label="Close love letter"
          onClick={closeReader}
        >
          <X size={18} strokeWidth={1.7} />
        </button>
      </header>

      <div className="collected-letter-scroll">
        <LetterPaper letter={letter} />

        <div className="love-letter-reading-actions">
          <button
            type="button"
            className="button button--primary"
            onClick={closeReader}
          >
            Close letter
          </button>
        </div>
      </div>
    </dialog>
  );
}
