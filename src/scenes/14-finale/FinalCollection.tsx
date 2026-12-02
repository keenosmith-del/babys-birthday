import { useEffect, useRef, useState } from "react";

import { Gift, Ticket, Heart, X } from "lucide-react";

import { useExperienceStore } from "../../store/experienceStore";

import type { CollectedGift } from "../../store/experienceStore";

import { playSound } from "../../components/audio/audioEngine";

import { exportKeepsakes } from "../../utils/exportKeepsakes";

import { exportResponses } from "../../utils/exportResponses";

interface CollectionOverviewProps {
  gifts: readonly CollectedGift[];

  onClose: () => void;
}

function CollectionOverview({ gifts, onClose }: CollectionOverviewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="final-collection-dialog"
      aria-labelledby="final-collection-title"
      onCancel={(event) => {
        event.preventDefault();

        onClose();
      }}
    >
      <header className="final-collection-header">
        <div>
          <h2 id="final-collection-title">All for you, baby.</h2>

          <p>{gifts.length} little things, just for you.</p>
        </div>

        <button
          type="button"
          className="final-collection-close"
          aria-label="Close gift overview"
          onClick={onClose}
        >
          <X size={18} strokeWidth={1.7} />
        </button>
      </header>

      <div className="final-collection-scroll">
        <div className="final-collection-grid">
          {gifts.map((gift, index) => {
            const Icon =
              gift.kind === "coupon"
                ? Ticket
                : gift.notes || gift.letter
                  ? Heart
                  : Gift;

            return (
              <article key={gift.id} className="final-collection-item">
                <span className="final-gift-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="final-gift-image-space">
                  {gift.imageDataUrl ? (
                    <img
                      src={gift.imageDataUrl}
                      alt={gift.title}
                      draggable={false}
                    />
                  ) : (
                    <span
                      className="final-gift-icon"
                      style={{
                        background: gift.color,

                        color: gift.accent,
                      }}
                    >
                      <Icon size={32} strokeWidth={1.5} />
                    </span>
                  )}
                </div>

                <h3>{gift.title}</h3>

                <p className="final-gift-category">
                  {gift.kind === "coupon" ? "Birthday coupon" : "Keepsake"}
                </p>
              </article>
            );
          })}
        </div>

        <p className="final-collection-footnote">
          You can revisit each gift using your gift collection, or keep a copy
          of everything below.
        </p>

        <div className="final-collection-download">
          <button
            type="button"
            className="button button--primary"
            onClick={() => {
              playSound("select");

              exportKeepsakes(gifts);
            }}
          >
            Keep my gifts
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default function FinalCollection() {
  const gifts = useExperienceStore((state) => state.gifts);

  const [overviewOpen, setOverviewOpen] = useState(false);

  const [feedback, setFeedback] = useState("");

  function downloadGifts() {
    try {
      playSound("select");

      exportKeepsakes(gifts);

      setFeedback("Your keepsake download has been requested.");
    } catch {
      setFeedback("Couldn't prepare your keepsakes. Please try again.");
    }
  }

  function downloadAnswers() {
    try {
      playSound("select");

      exportResponses();

      setFeedback("Your answers download has been requested.");
    } catch {
      setFeedback("Couldn't prepare your answers. Please try again.");
    }
  }

  return (
    <div className="finale-collection-actions">
      <button
        type="button"
        className="finale-collection-link"
        onClick={() => {
          playSound("select");

          setOverviewOpen(true);
        }}
      >
        All your gifts
      </button>

      <div className="finale-export-actions">
        <button
          type="button"
          className="button button--primary"
          onClick={downloadGifts}
        >
          Keep my gifts
        </button>

        <button
          type="button"
          className="button button--secondary"
          onClick={downloadAnswers}
        >
          Send him my answers
        </button>
      </div>

      <p className="finale-export-feedback" role="status">
        {feedback}
      </p>

      {overviewOpen && (
        <CollectionOverview
          gifts={gifts}
          onClose={() => setOverviewOpen(false)}
        />
      )}
    </div>
  );
}
