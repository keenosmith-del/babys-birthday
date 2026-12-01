import { useCallback } from "react";

import { useExperienceStore } from "../store/experienceStore";

import Introduction from "../scenes/01-introduction/Introduction";

import GiftBoxScene from "../scenes/02-gift-box/GiftBoxScene";

import CouponsScene from "../scenes/03-coupons/CouponsScene";

import ScratchCardScene from "../scenes/04-scratch-card/ScratchCardScene";

import RingDesignerScene from "../scenes/05-ring-designer/RingDesignerScene";

export default function SceneController() {
  const currentScene = useExperienceStore((state) => state.currentScene);

  const advanceScene = useExperienceStore((state) => state.advanceScene);

  const completeIntroduction = useCallback(() => {
    advanceScene("introduction", "gift-box");
  }, [advanceScene]);

  const completeGiftBox = useCallback(() => {
    advanceScene("gift-box", "coupons");
  }, [advanceScene]);

  const completeCoupons = useCallback(() => {
    advanceScene("coupons", "scratch-card");
  }, [advanceScene]);

  const completeScratchCard = useCallback(() => {
    advanceScene("scratch-card", "ring-designer");
  }, [advanceScene]);

  switch (currentScene) {
    case "introduction":
      return <Introduction onComplete={completeIntroduction} />;

    case "gift-box":
      return <GiftBoxScene onComplete={completeGiftBox} />;

    case "coupons":
      return <CouponsScene onComplete={completeCoupons} />;

    case "scratch-card":
      return <ScratchCardScene onComplete={completeScratchCard} />;

    case "ring-designer":
      return <RingDesignerScene />;

    default:
      return null;
  }
}
