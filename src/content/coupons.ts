import type { GiftItem } from "../store/experienceStore";

export interface CouponDefinition extends GiftItem {
  number: string;
}

export const birthdayCoupons: readonly CouponDefinition[] = [
  {
    id: "coupon-dinner",
    kind: "coupon",
    number: "01",
    title: "One dinner date",
    description: "Your choice. My treat.",
    color: "#EBD7DC",
    accent: "#91636D",
  },
  {
    id: "coupon-massage",
    kind: "coupon",
    number: "02",
    title: "One massage",
    description: "Time to relax. I've got you.",
    color: "#DCE6DD",
    accent: "#627D6B",
  },
  {
    id: "coupon-wish",
    kind: "coupon",
    number: "03",
    title: "One wish",
    description: "Anything you want.",
    color: "#DEE6F0",
    accent: "#647991",
  },
  {
    id: "coupon-surprise",
    kind: "coupon",
    number: "04",
    title: "One surprise",
    description: "Whenever you least expect it.",
    color: "#F1E6D1",
    accent: "#9C8359",
  },
];
