import { useCallback } from "react";

import { useExperienceStore } from "../store/experienceStore";

import Introduction from "../scenes/01-introduction/Introduction";

import GiftBoxScene from "../scenes/02-gift-box/GiftBoxScene";

import CouponsScene from "../scenes/03-coupons/CouponsScene";

import ScratchCardScene from "../scenes/04-scratch-card/ScratchCardScene";

import RingDesignerScene from "../scenes/05-ring-designer/RingDesignerScene";

import RelationshipQuizScene from "../scenes/06-relationship-quiz/RelationshipQuizScene";

import PictureOfUsScene from "../scenes/06-picture-of-us/PictureOfUsScene";

import LoveJarScene from "../scenes/07-love-jar/LoveJarScene";

import FlowersScene from "../scenes/07-flowers/FlowersScene";

import SweetsScene from "../scenes/07-sweets/SweetsScene";

import BubbleTeaScene from "../scenes/08-bubble-tea/BubbleTeaScene";

import BraceletScene from "../scenes/08-bracelet/BraceletScene";

import DateNightScene from "../scenes/08-date-night/DateNightScene";

import ConstellationScene from "../scenes/09-constellation/ConstellationScene";

import TreasureHuntScene from "../scenes/10-treasure-hunt/TreasureHuntScene";

import LoveLetterScene from "../scenes/11-love-letter/LoveLetterScene";

import BirthdayRequestsScene from "../scenes/11-birthday-requests/BirthdayRequestsScene";

import BraaiScene from "../scenes/08-braai/BraaiScene";

import CakeBuilderScene from "../scenes/12-cake-builder/CakeBuilderScene";

import BirthdayWishScene from "../scenes/13-birthday-wish/BirthdayWishScene";

import FinaleScene from "../scenes/14-finale/FinaleScene";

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

  const completeRingDesigner = useCallback(() => {
    advanceScene("ring-designer", "relationship-quiz");
  }, [advanceScene]);

  const completeRelationshipQuiz = useCallback(() => {
    advanceScene("relationship-quiz", "picture-of-us");
  }, [advanceScene]);

  const completePicture = useCallback(() => {
    advanceScene("picture-of-us", "love-jar");
  }, [advanceScene]);

  const completeLoveJar = useCallback(() => {
    advanceScene("love-jar", "flowers");
  }, [advanceScene]);

  const completeFlowers = useCallback(() => {
    advanceScene("flowers", "sweets");
  }, [advanceScene]);

  const completeSweets = useCallback(() => {
    advanceScene("sweets", "bubble-tea");
  }, [advanceScene]);

  const completeBubbleTea = useCallback(() => {
    advanceScene("bubble-tea", "bracelet");
  }, [advanceScene]);

  const completeBracelet = useCallback(() => {
    advanceScene("bracelet", "date-night");
  }, [advanceScene]);

  const completeDateNight = useCallback(() => {
    advanceScene("date-night", "braai");
  }, [advanceScene]);

  const completeBraai = useCallback(() => {
    advanceScene("braai", "constellation");
  }, [advanceScene]);

  const completeConstellation = useCallback(() => {
    advanceScene("constellation", "treasure-hunt");
  }, [advanceScene]);

  const completeTreasureHunt = useCallback(() => {
    advanceScene("treasure-hunt", "love-letter");
  }, [advanceScene]);

  const completeLoveLetter = useCallback(() => {
    advanceScene("love-letter", "birthday-requests");
  }, [advanceScene]);

  const completeBirthdayRequests = useCallback(() => {
    advanceScene("birthday-requests", "cake-builder");
  }, [advanceScene]);

  const completeCakeBuilder = useCallback(() => {
    advanceScene("cake-builder", "birthday-wish");
  }, [advanceScene]);

  const completeBirthdayWish = useCallback(() => {
    advanceScene("birthday-wish", "finale");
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
      return <RingDesignerScene onComplete={completeRingDesigner} />;

    case "relationship-quiz":
      return <RelationshipQuizScene onComplete={completeRelationshipQuiz} />;

    case "picture-of-us":
      return <PictureOfUsScene onComplete={completePicture} />;

    case "love-jar":
      return <LoveJarScene onComplete={completeLoveJar} />;

    case "flowers":
      return <FlowersScene onComplete={completeFlowers} />;

    case "sweets":
      return <SweetsScene onComplete={completeSweets} />;

    case "bubble-tea":
      return <BubbleTeaScene onComplete={completeBubbleTea} />;

    case "bracelet":
      return <BraceletScene onComplete={completeBracelet} />;

    case "date-night":
      return <DateNightScene onComplete={completeDateNight} />;

    case "braai":
      return <BraaiScene onComplete={completeBraai} />;

    case "constellation":
      return <ConstellationScene onComplete={completeConstellation} />;

    case "treasure-hunt":
      return <TreasureHuntScene onComplete={completeTreasureHunt} />;

    case "love-letter":
      return <LoveLetterScene onComplete={completeLoveLetter} />;

    case "birthday-requests":
      return <BirthdayRequestsScene onComplete={completeBirthdayRequests} />;

    case "cake-builder":
      return <CakeBuilderScene onComplete={completeCakeBuilder} />;

    case "birthday-wish":
      return <BirthdayWishScene onComplete={completeBirthdayWish} />;

    case "finale":
      return <FinaleScene />;

    default:
      return null;
  }
}
