import { useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { loveNoteColors } from "../../content/loveReasons";

import { playSound } from "../../components/audio/audioEngine";

interface LoveNoteProps {
  message: string;
  index: number;
  onReturn: () => void;
}

export default function LoveNote({ message, index, onReturn }: LoveNoteProps) {
  const reduced = Boolean(useReducedMotion());

  const color = loveNoteColors[index % loveNoteColors.length];

  return (
    <motion.div
      className="love-note-experience"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reduced ? 0 : 0.35,
      }}
    >
      <motion.div
        className="love-note-paper"
        style={{ backgroundColor: color }}
        initial={{
          scaleX: reduced ? 1 : 0.22,
          scaleY: reduced ? 1 : 0.12,
          y: reduced ? 0 : 100,
          rotate: reduced ? 0 : -12,
        }}
        animate={{
          scaleX: 1,
          scaleY: 1,
          y: 0,
          rotate: -1.5,
        }}
        transition={{
          duration: reduced ? 0 : 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <motion.div
          className="love-note-message"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: reduced ? 0 : 0.65,
            duration: reduced ? 0 : 0.45,
          }}
        >
          <p>{message}</p>

          <span className="love-note-heart" aria-hidden="true">
            ♥
          </span>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        className="button button--primary"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: reduced ? 0 : 1,
          duration: reduced ? 0 : 0.4,
        }}
        onClick={onReturn}
      >
        Back to the jar
      </motion.button>
    </motion.div>
  );
}

/*
 * Read all the original notes after
 * the jar has been collected.
 */

interface CollectedLoveNotesProps {
  notes: readonly string[];
}

export function CollectedLoveNotes({ notes }: CollectedLoveNotesProps) {
  const [index, setIndex] = useState(0);

  const reduced = Boolean(useReducedMotion());

  if (notes.length === 0) {
    return null;
  }

  function navigate(direction: number) {
    playSound("paper");

    setIndex((current) => (current + direction + notes.length) % notes.length);
  }

  return (
    <div className="collected-love-notes">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="collected-love-note-paper"
          style={{
            backgroundColor: loveNoteColors[index % loveNoteColors.length],
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduced ? 0 : 0.2,
          }}
        >
          <p>{notes[index]}</p>

          <span aria-hidden="true">♥</span>
        </motion.div>
      </AnimatePresence>

      <div className="collected-love-note-nav">
        <button
          type="button"
          aria-label="Previous love note"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={16} />
        </button>

        <span aria-live="polite">
          {index + 1} of {notes.length}
        </span>

        <button
          type="button"
          aria-label="Next love note"
          onClick={() => navigate(1)}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
