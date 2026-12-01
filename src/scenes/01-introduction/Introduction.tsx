import NarrativeSequence from "../../components/animation/NarrativeSequence";

import { introductionMessages } from "../../content/introduction";

export default function Introduction() {
  return <NarrativeSequence messages={introductionMessages} />;
}
