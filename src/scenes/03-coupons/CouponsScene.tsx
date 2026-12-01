import { useEffect, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import Coupon, { CouponPaper } from "./Coupon";

import { birthdayCoupons } from "../../content/coupons";

import type { CouponDefinition } from "../../content/coupons";

import { useExperienceStore } from "../../store/experienceStore";

import CollectAnimation from "../../components/animation/CollectAnimation";

import "./coupons.css";

interface CouponsSceneProps {
  onComplete: () => void;
}

interface ActiveCollection {
  coupon: CouponDefinition;
  source: DOMRect;
}

export default function CouponsScene({ onComplete }: CouponsSceneProps) {
  const [revealed, setRevealed] = useState(false);

  const [exiting, setExiting] = useState(false);

  const [activeCollection, setActiveCollection] =
    useState<ActiveCollection | null>(null);

  const reducedMotion = Boolean(useReducedMotion());

  const gifts = useExperienceStore((state) => state.gifts);

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const collectedIds = new Set(gifts.map((gift) => gift.id));

  const allCollected = birthdayCoupons.every((coupon) =>
    collectedIds.has(coupon.id),
  );

  /*
   * Introduce the heading before displaying
   * the interactive tickets.
   */

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => {
        setRevealed(true);
      },
      reducedMotion ? 200 : 1100,
    );

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [reducedMotion]);

  /*
   * Only leave after all four coupons
   * have reached the collection.
   */

  useEffect(() => {
    if (!revealed || !allCollected || activeCollection || collectionOpen) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setExiting(true);
    }, 800);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [revealed, allCollected, activeCollection, collectionOpen]);

  function handleTear(coupon: CouponDefinition, source: DOMRect) {
    if (activeCollection || collectedIds.has(coupon.id)) {
      return;
    }

    setActiveCollection({
      coupon,
      source,
    });
  }

  function completeCollection() {
    if (!activeCollection) {
      return;
    }

    collectGift(activeCollection.coupon);

    setActiveCollection(null);
  }

  return (
    <motion.section
      className="coupons-scene"
      initial={false}
      animate={exiting ? "exit" : "visible"}
      variants={{
        visible: {
          opacity: 1,
        },

        exit: {
          opacity: 0,
        },
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.65,

        ease: "easeInOut",
      }}
      onAnimationComplete={(definition) => {
        if (definition === "exit") {
          onComplete();
        }
      }}
    >
      <motion.h1
        layout="position"
        className="coupons-scene-heading"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          opacity: {
            duration: reducedMotion ? 0 : 0.65,
          },

          layout: {
            duration: reducedMotion ? 0 : 0.45,

            ease: "easeInOut",
          },
        }}
      >
        Here's your first gift.
      </motion.h1>

      {revealed && (
        <div className="coupons-scene-content">
          <motion.p
            className="coupons-instruction"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.4,

              delay: reducedMotion ? 0 : 0.2,
            }}
          >
            Tear to collect.
          </motion.p>

          <div className="coupons-grid">
            {birthdayCoupons.map((coupon, index) => {
              const collected = collectedIds.has(coupon.id);

              return (
                <motion.div
                  key={coupon.id}
                  className="coupon-slot"
                  initial={
                    reducedMotion
                      ? false
                      : {
                          opacity: 0,
                          scale: 0.9,
                          y: 18,
                        }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  transition={
                    reducedMotion
                      ? {
                          duration: 0,
                        }
                      : {
                          type: "spring",

                          stiffness: 200,

                          damping: 20,

                          delay: 0.2 + index * 0.14,
                        }
                  }
                >
                  {!collected && (
                    <Coupon
                      coupon={coupon}
                      disabled={Boolean(activeCollection) || exiting}
                      onTear={handleTear}
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {activeCollection && (
        <CollectAnimation
          key={activeCollection.coupon.id}
          source={activeCollection.source}
          onComplete={completeCollection}
        >
          <div className="coupon-flight-paper">
            <CouponPaper coupon={activeCollection.coupon} torn />
          </div>
        </CollectAnimation>
      )}
    </motion.section>
  );
}
