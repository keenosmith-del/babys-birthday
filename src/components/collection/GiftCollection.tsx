import { useEffect, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  Gift,
  Ticket,
  X,
  ChevronRight,
  Heart,
  Flower2,
  Gem,
  Image as ImageIcon,
  KeyRound,
  Cookie,
  CupSoda,
  CircleDot,
  Film,
  Mail,
  BottleWine,
  Cake,
} from "lucide-react";

import { useExperienceStore } from "../../store/experienceStore";

import { CollectedLoveNotes } from "../../scenes/07-love-jar/LoveNote";

import { constellationKeyId } from "../../content/constellation";

import { loveLetterGiftId } from "../../content/loveLetter";

import LetterReader from "./LetterReader";

import { ciderGiftId } from "../../content/braai";

import { cakeGiftId } from "../../content/cake";

import { finalGiftId } from "../../content/finale";

import "./gift-collection.css";

export default function GiftCollection() {
  const currentScene = useExperienceStore((state) => state.currentScene);

  const gifts = useExperienceStore((state) => state.gifts);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const setCollectionOpen = useExperienceStore(
    (state) => state.setCollectionOpen,
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [readerOpen, setReaderOpen] = useState(false);

  const collectedLetter = gifts.find(
    (gift) => gift.id === loveLetterGiftId,
  )?.letter;

  const reducedMotion = Boolean(useReducedMotion());

  const count = gifts.length;

  const visible =
    currentScene !== "introduction" && currentScene !== "gift-box";

  useEffect(() => {
    if (!collectionOpen || readerOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCollectionOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [collectionOpen, readerOpen, setCollectionOpen]);

  useEffect(() => {
    if (!collectionOpen) {
      setReaderOpen(false);
    }
  }, [collectionOpen]);

  function toggleCollection() {
    setCollectionOpen(!collectionOpen);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="gift-collection"
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: 10,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.35,
          }}
        >
          <AnimatePresence>
            {collectionOpen && (
              <motion.aside
                id="gift-collection-panel"
                className="gift-collection-panel"
                aria-label="Collected gifts"
                initial={{
                  opacity: 0,
                  scale: 0.96,
                  y: 8,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.96,
                  y: 8,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.2,
                }}
              >
                <header className="collection-header">
                  <div>
                    <h2 className="collection-title">Your gifts</h2>

                    <p className="collection-subtitle">
                      {count}{" "}
                      {count === 1 ? "collected gift" : "collected gifts"}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="collection-close"
                    aria-label="Close gift collection"
                    onClick={() => setCollectionOpen(false)}
                  >
                    <X size={17} />
                  </button>
                </header>

                {count === 0 ? (
                  <div className="collection-empty">
                    <Gift size={28} strokeWidth={1.4} />

                    <p>Nothing collected yet.</p>
                  </div>
                ) : (
                  <div className="collection-items">
                    {gifts.map((gift) => {
                      const expanded = selectedId === gift.id;

                      const ItemIcon =
                        gift.kind === "coupon"
                          ? Ticket
                          : gift.id === "love-jar"
                            ? Heart
                            : gift.id === "birthday-flowers"
                              ? Flower2
                              : gift.id === "custom-ring"
                                ? Gem
                                : gift.id === "picture-of-us"
                                  ? ImageIcon
                                  : gift.id === "secret-scratch-card"
                                    ? KeyRound
                                    : gift.id === "birthday-dessert"
                                      ? Cookie
                                      : gift.id === "birthday-bubble-tea"
                                        ? CupSoda
                                        : gift.id === "birthday-bracelet"
                                          ? CircleDot
                                          : gift.id === "birthday-movie-night"
                                            ? Film
                                            : gift.id === ciderGiftId
                                              ? BottleWine
                                              : gift.id === constellationKeyId
                                                ? KeyRound
                                                : gift.id === loveLetterGiftId
                                                  ? Mail
                                                  : gift.id === cakeGiftId
                                                    ? Cake
                                                    : gift.id === finalGiftId
                                                      ? Heart
                                                      : Gift;

                      return (
                        <div key={gift.id} className="collection-item">
                          <button
                            type="button"
                            className="collection-item-button"
                            aria-expanded={expanded}
                            onClick={() =>
                              setSelectedId(expanded ? null : gift.id)
                            }
                          >
                            <span
                              className="collection-item-icon"
                              style={{
                                backgroundColor: gift.color,

                                color: gift.accent,
                              }}
                            >
                              <ItemIcon size={19} strokeWidth={1.6} />
                            </span>

                            <span className="collection-item-information">
                              <span className="collection-item-title">
                                {gift.title}
                              </span>

                              <span className="collection-item-type">
                                {gift.kind === "coupon"
                                  ? "Birthday coupon"
                                  : gift.id === finalGiftId
                                    ? "Your birthday wish"
                                    : "Keepsake"}
                              </span>
                            </span>

                            <motion.span
                              className="collection-item-chevron"
                              animate={{
                                rotate: expanded ? 90 : 0,
                              }}
                            >
                              <ChevronRight size={15} />
                            </motion.span>
                          </button>

                          <AnimatePresence>
                            {expanded && (
                              <motion.div
                                className="collection-item-details"
                                initial={{
                                  opacity: 0,
                                  height: 0,
                                }}
                                animate={{
                                  opacity: 1,
                                  height: "auto",
                                }}
                                exit={{
                                  opacity: 0,
                                  height: 0,
                                }}
                                transition={{
                                  duration: reducedMotion ? 0 : 0.2,
                                }}
                              >
                                {gift.imageDataUrl && (
                                  <img
                                    className="collection-keepsake-image"
                                    src={gift.imageDataUrl}
                                    alt={gift.title}
                                    draggable={false}
                                  />
                                )}

                                <p>{gift.description}</p>

                                {gift.letter && (
                                  <div className="collection-letter-actions">
                                    <span className="collection-letter-date">
                                      {gift.letter.date}
                                    </span>

                                    <button
                                      type="button"
                                      className="collection-letter-read"
                                      onClick={() => setReaderOpen(true)}
                                    >
                                      <Mail size={14} strokeWidth={1.6} />
                                      Read again
                                    </button>
                                  </div>
                                )}

                                {gift.notes && gift.notes.length > 0 && (
                                  <CollectedLoveNotes notes={gift.notes} />
                                )}

                                {gift.kind === "coupon" && (
                                  <span className="collection-item-expiry">
                                    No expiry
                                  </span>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.aside>
            )}
          </AnimatePresence>

          <motion.button
            key={count}
            id="gift-collection-trigger"
            type="button"
            className="gift-collection-trigger"
            aria-label={`Your gifts, ${count} collected`}
            aria-expanded={collectionOpen}
            aria-controls={collectionOpen ? "gift-collection-panel" : undefined}
            initial={{
              scale: 1,
            }}
            animate={
              count > 0 && !reducedMotion && currentScene !== "birthday-wish"
                ? {
                    scale: [1, 1.18, 0.96, 1],
                  }
                : {
                    scale: 1,
                  }
            }
            transition={{
              duration: 0.45,

              ease: "easeInOut",
            }}
            whileHover={
              reducedMotion
                ? undefined
                : {
                    scale: 1.04,
                  }
            }
            onClick={toggleCollection}
          >
            <Gift size={21} strokeWidth={1.7} />

            <span className="collection-count" aria-live="polite">
              {count}
            </span>
          </motion.button>

          {readerOpen && collectionOpen && collectedLetter && (
            <LetterReader
              letter={collectedLetter}
              onClose={() => setReaderOpen(false)}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
