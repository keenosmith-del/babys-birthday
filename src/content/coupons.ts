import type { GiftItem } from "../store/experienceStore";

export interface CouponDefinition extends GiftItem {
  number: string;
}

export const birthdayCoupons: readonly CouponDefinition[] = [
  {
    id: "coupon-dinner",
    kind: "coupon",
    number: "01",
    title: "Steamy shower together 🧖‍♀️",
    description: "We'll have to put the cats away for a bit",
    color: "#EBD7DC",
    accent: "#91636D",
  },
  {
    id: "coupon-massage",
    kind: "coupon",
    number: "02",
    title: "Butt massage 👀",
    description: "Time to relax. I've got you.",
    color: "#DCE6DD",
    accent: "#627D6B",
  },
  {
    id: "coupon-wish",
    kind: "coupon",
    number: "03",
    title: "One-hour makeout 🥰",
    description: "Get the Vaseline",
    color: "#DEE6F0",
    accent: "#647991",
  },
  {
    id: "coupon-surprise",
    kind: "coupon",
    number: "04",
    title: "Immediate appology when I do something wrong 😔",
    description: "For those grumpy times",
    color: "#F1E6D1",
    accent: "#9C8359",
  },
];
