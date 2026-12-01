export interface QuizOption {
  text: string;
  reaction: string;
  tone?: "positive" | "playful" | "neutral";
}

export interface ChoiceQuestion {
  id: string;
  type: "choice";
  question: string;
  options: readonly QuizOption[];
}

export interface WrittenQuestion {
  id: string;
  type: "written";
  question: string;
  placeholder: string;
  reaction: string;
  expectedAnswer: string;
}

export type QuizQuestion = ChoiceQuestion | WrittenQuestion;

export interface QuizAnswer {
  questionId: string;
  question: string;
  answer: string;
  skipped?: boolean;
}

export const relationshipQuiz: readonly QuizQuestion[] = [
  {
    id: "missing-each-other",
    type: "choice",

    question: "Who misses the other more?",

    options: [
      {
        text: "I do",
        reaction: "Debatable... 🤨",
        tone: "playful",
      },
      {
        text: "You do",
        reaction: "Obviously.",
        tone: "positive",
      },
      {
        text: "Both equally",
        reaction: "Okay, maybe.",
        tone: "neutral",
      },
    ],
  },
  {
    id: "more-romantic",
    type: "choice",

    question: "Who's the more romantic one?",

    options: [
      {
        text: "Me",
        reaction: "Excuse me? Look what I built for you.",
        tone: "playful",
      },
      {
        text: "You",
        reaction: "Exactly. Look what I built for you.",
        tone: "positive",
      },
      {
        text: "Both of us",
        reaction: "I'll accept that.",
        tone: "neutral",
      },
    ],
  },
  {
    id: "what-i-love",
    type: "written",

    question: "What do you think I love most about you?",

    placeholder: "What do you think, baby?",

    reaction: "That's a lovely answer, baby.\nBut there's so much more.",

    expectedAnswer: "everything about you",
  },
  {
    id: "rather-be-doing",
    type: "choice",

    question: "What would I rather be doing right now?",

    options: [
      {
        text: "Working",
        reaction: "Absolutely not.",
        tone: "playful",
      },
      {
        text: "Sleeping",
        reaction: "Tempting, but no.",
        tone: "playful",
      },
      {
        text: "Being with you",
        reaction: "Always.",
        tone: "positive",
      },
    ],
  },
  {
    id: "birthday-spoiling",
    type: "choice",

    question: "Who's getting spoiled today?",

    options: [
      {
        text: "Me",
        reaction: "As you should be, baby.",
        tone: "positive",
      },
      {
        text: "You",
        reaction: "It's your birthday, silly.",
        tone: "playful",
      },
      {
        text: "Both of us",
        reaction: "Making you happy is enough for me.",
        tone: "neutral",
      },
    ],
  },
  {
    id: "how-much-love",
    type: "choice",

    question: "How much do you love me?",

    options: [
      {
        text: "A lot",
        reaction: "Not as much as I love you.",
        tone: "positive",
      },
      {
        text: "Very much",
        reaction: "Not as much as I love you.",
        tone: "positive",
      },
      {
        text: "More than anything",
        reaction: "Not as much as I love you.",
        tone: "positive",
      },
    ],
  },
];
