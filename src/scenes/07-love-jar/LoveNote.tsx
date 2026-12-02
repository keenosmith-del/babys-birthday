import { useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { loveNotePaper } from "../../content/loveReasons";

import { playSound } from "../../components/audio/audioEngine";

import { CrumpledPaper } from "./LoveJar";

interface LoveNoteProps {
  message: string;

  index: number;

  returning?: boolean;

  onReturn: () => void;
}

/*
 * Slightly irregular paper edges.
 *
 * The opened sheet retains the
 * appearance of previously
 * crumpled paper.
 */

const openedPaper =
  "polygon(0% 2%, 25% 0%, 50% 2%, 75% 0%, 99% 2%, 98% 33%, 100% 67%, 99% 98%, 75% 100%, 50% 98%, 25% 100%, 1% 98%, 0% 67%, 1% 33%)";

const compressedPaper =
  "polygon(35% 40%, 42% 35%, 50% 37%, 57% 34%, 65% 40%, 63% 46%, 66% 54%, 63% 60%, 57% 65%, 50% 62%, 42% 65%, 35% 59%, 37% 53%, 34% 46%)";

function PaperCreases() {
  return (
    <svg
      className="love-note-creases"
      viewBox="0 0 400 240"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g
        stroke={loveNotePaper.crease}
        strokeWidth=".8"
        opacity=".38"
        fill="none"
      >
        <path
          d="
            M0 65
            L94 59
            L198 71
            L302 60
            L400 65
          "
        />

        <path
          d="
            M0 161
            L100 169
            L198 157
            L308 168
            L400 161
          "
        />

        <path
          d="
            M98 0
            L94 59
            L100 169
            L96 240
          "
        />

        <path
          d="
            M201 0
            L198 71
            L198 157
            L204 240
          "
        />

        <path
          d="
            M306 0
            L302 60
            L308 168
            L304 240
          "
        />

        <path
          d="
            M0 0
            L94 59
            L198 157
            L304 240
          "
        />

        <path
          d="
            M400 0
            L302 60
            L198 157
            L96 240
          "
        />
      </g>

      {/* Highlights along raised folds */}

      <g stroke="#FFFFFF" strokeWidth="1" opacity=".35" fill="none">
        <path
          d="
            M0 67
            L94 61
            L198 73
            L302 62
            L400 67
          "
        />

        <path
          d="
            M203 0
            L200 71
            L200 157
            L206 240
          "
        />

        <path
          d="
            M0 163
            L100 171
            L198 159
            L308 170
            L400 163
          "
        />
      </g>
    </svg>
  );
}

export default function LoveNote({
  message,

  index,

  returning = false,

  onReturn,
}: LoveNoteProps) {
  const reduced = Boolean(useReducedMotion());

  return (
    <motion.div
      className="love-note-experience"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reduced ? 0 : 0.3,
      }}
    >
      <div className="love-note-opening-stage">
        {/* Original crumpled paper */}

        <motion.svg
          className="love-note-crumpled"
          viewBox="0 0 100 100"
          aria-hidden="true"
          initial={{
            opacity: reduced ? 0 : 1,

            scale: 0.9,

            rotate: -8,
          }}
          animate={{
            opacity: returning && !reduced ? 1 : 0,

            scale: returning ? 1 : 1.15,

            rotate: returning ? -8 : 0,
          }}
          transition={{
            duration: reduced ? 0 : 0.32,

            delay: reduced ? 0 : returning ? 0.25 : 0.18,
          }}
        >
          <g transform="translate(50 50) scale(2)">
            <CrumpledPaper variant={index} />
          </g>
        </motion.svg>

        {/* Flattened sheet */}

        <motion.div
          className="love-note-paper"
          initial={{
            clipPath: reduced ? openedPaper : compressedPaper,

            opacity: reduced ? 1 : 0,

            rotate: reduced ? -1.5 : -10,
          }}
          animate={{
            clipPath: returning ? compressedPaper : openedPaper,

            opacity: returning ? 0 : 1,

            rotate: returning ? -10 : -1.5,
          }}
          transition={{
            clipPath: {
              duration: reduced ? 0 : 0.65,

              ease: [0.22, 1, 0.36, 1],
            },

            opacity: {
              duration: reduced ? 0 : 0.3,

              delay: reduced ? 0 : returning ? 0.25 : 0.12,
            },

            rotate: {
              duration: reduced ? 0 : 0.6,
            },
          }}
        >
          <PaperCreases />

          <motion.div
            className="love-note-message"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: returning ? 0 : 1,
            }}
            transition={{
              delay: reduced ? 0 : returning ? 0 : 0.65,

              duration: reduced ? 0 : returning ? 0.15 : 0.4,
            }}
          >
            <p>{message}</p>

            <span className="love-note-heart" aria-hidden="true">
              ♥
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        className="button button--primary"
        disabled={returning}
        initial={{ opacity: 0 }}
        animate={{
          opacity: returning ? 0 : 1,
        }}
        transition={{
          delay: reduced ? 0 : returning ? 0 : 0.9,

          duration: reduced ? 0 : 0.3,
        }}
        onClick={onReturn}
      >
        Back to the jar
      </motion.button>
    </motion.div>
  );
}

/*
 * Read all original notes after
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
