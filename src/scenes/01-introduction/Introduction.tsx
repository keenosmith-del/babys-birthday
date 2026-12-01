import NarrativeSequence from "../../components/animation/NarrativeSequence";

import { introductionMessages } from "../../content/introduction";

interface IntroductionProps {
  onComplete: () => void;
}

export default function Introduction({ onComplete }: IntroductionProps) {
  return (
    <NarrativeSequence
      messages={introductionMessages}
      onComplete={onComplete}
    />
  );
}
