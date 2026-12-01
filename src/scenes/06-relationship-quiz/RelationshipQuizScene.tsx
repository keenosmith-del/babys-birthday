import { useCallback, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import { relationshipQuiz } from "../../content/relationshipQuiz";

import type { QuizAnswer, QuizOption } from "../../content/relationshipQuiz";

import { playSound } from "../../components/audio/audioEngine";

import { useResponseStore } from "../../store/responseStore";

import "./relationship-quiz.css";

interface RelationshipQuizSceneProps {
  onComplete: () => void;
}

type QuizPhase = "introduction" | "questions" | "outro";

const quizIntroduction = [
  {
    id: "quiz-introduction",

    text: "Let's see how well you know me.",

    animation: "stream",

    initialDelayMs: 150,
    characterDelayMs: 55,
    holdMs: 1500,
    fadeOutMs: 550,
    gapAfterMs: 200,
  },
  {
    id: "quiz-pressure",

    text: "No pressure, baby.",

    animation: "fade",

    fadeInMs: 500,
    holdMs: 1200,
    fadeOutMs: 500,
    gapAfterMs: 200,
  },
  {
    id: "quiz-playful-pressure",

    text: "Actually, a little pressure. 🤭",

    animation: "fade",

    fadeInMs: 500,
    holdMs: 1500,
    fadeOutMs: 550,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

const quizConclusion = [
  {
    id: "quiz-complete",

    text: "I'll keep you.",

    animation: "fade",

    fadeInMs: 550,
    holdMs: 1800,
    fadeOutMs: 600,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

export default function RelationshipQuizScene({
  onComplete,
}: RelationshipQuizSceneProps) {
  const [phase, setPhase] = useState<QuizPhase>("introduction");

  const [questionIndex, setQuestionIndex] = useState(0);

  const [answers, setAnswers] = useState<QuizAnswer[]>([]);

  const [selected, setSelected] = useState<number | null>(null);

  const [written, setWritten] = useState("");

  const [submittedAnswer, setSubmittedAnswer] = useState<string | null>(null);

  const [reaction, setReaction] = useState("");

  const reducedMotion = Boolean(useReducedMotion());

  const saveQuizAnswers = useResponseStore((state) => state.saveQuizAnswers);

  const question = relationshipQuiz[questionIndex];

  const answered = submittedAnswer !== null;

  const finalQuestion = questionIndex === relationshipQuiz.length - 1;

  const beginQuiz = useCallback(() => {
    setPhase("questions");
  }, []);

  function recordAnswer(answer: string, response: string, skipped = false) {
    if (answered) {
      return;
    }

    playSound("select");

    const nextAnswers: QuizAnswer[] = [
      ...answers,
      {
        questionId: question.id,

        question: question.question,

        answer,

        skipped,
      },
    ];

    setAnswers(nextAnswers);

    saveQuizAnswers(nextAnswers);

    setSubmittedAnswer(answer);

    setReaction(response);
  }

  function selectAnswer(option: QuizOption, index: number) {
    if (answered) {
      return;
    }

    setSelected(index);

    recordAnswer(option.text, option.reaction);
  }

  function submitWrittenAnswer(skip = false) {
    if (answered || question.type !== "written") {
      return;
    }

    const answer = written.trim();

    if (skip) {
      recordAnswer(
        "I'm not sure",

        `That's okay, baby.\nThe answer was ${question.expectedAnswer}, by the way.`,

        true,
      );

      return;
    }

    if (!answer) {
      return;
    }

    recordAnswer(answer, question.reaction);
  }

  function advanceQuestion() {
    if (submittedAnswer === null) {
      return;
    }

    playSound("select");

    if (finalQuestion) {
      setPhase("outro");

      return;
    }

    setSelected(null);

    setWritten("");

    setSubmittedAnswer(null);

    setReaction("");

    setQuestionIndex((current) => current + 1);
  }

  if (phase === "introduction") {
    return (
      <NarrativeSequence messages={quizIntroduction} onComplete={beginQuiz} />
    );
  }

  return (
    <AnimatePresence mode="wait">
      {phase === "outro" ? (
        <motion.div
          key="quiz-outro"
          className="quiz-outro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reducedMotion ? 0 : 0.4,
          }}
        >
          <NarrativeSequence
            messages={quizConclusion}
            onComplete={onComplete}
          />
        </motion.div>
      ) : (
        <motion.section
          key={question.id}
          className="relationship-quiz"
          initial={{
            opacity: 0,
            y: reducedMotion ? 0 : 6,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.45,

            ease: "easeInOut",
          }}
        >
          <div
            className="quiz-progress"
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuemin={0}
            aria-valuemax={relationshipQuiz.length}
            aria-valuenow={questionIndex + 1}
          >
            {relationshipQuiz.map((item, index) => (
              <span
                key={item.id}
                className={[
                  "quiz-progress-dot",

                  index < questionIndex ? "quiz-progress-dot--complete" : "",

                  index === questionIndex ? "quiz-progress-dot--current" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              />
            ))}
          </div>

          <h1 className="birthday-message quiz-question">
            {question.question}
          </h1>

          {question.type === "choice" ? (
            <div className="quiz-options">
              {question.options.map((option, index) => {
                const isSelected = selected === index;

                return (
                  <motion.button
                    key={option.text}
                    type="button"
                    disabled={answered}
                    aria-pressed={isSelected}
                    className={[
                      "quiz-option",

                      isSelected ? "quiz-option--selected" : "",

                      isSelected && option.tone === "positive"
                        ? "quiz-option--positive"
                        : "",

                      isSelected && option.tone === "playful"
                        ? "quiz-option--playful"
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    initial={{
                      opacity: 0,
                      y: reducedMotion ? 0 : 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.3,

                      delay: reducedMotion ? 0 : index * 0.08,
                    }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    onClick={() => selectAnswer(option, index)}
                  >
                    {option.text}
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <div className="quiz-written">
              <input
                type="text"
                className="quiz-written-input"
                aria-label={question.question}
                placeholder={question.placeholder}
                maxLength={80}
                autoComplete="off"
                value={written}
                readOnly={answered}
                onChange={(event) => setWritten(event.target.value)}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.nativeEvent.isComposing &&
                    written.trim() &&
                    !answered
                  ) {
                    event.preventDefault();

                    submitWrittenAnswer();
                  }
                }}
              />

              {!answered && (
                <div className="quiz-written-actions">
                  <button
                    type="button"
                    className="button button--primary"
                    disabled={!written.trim()}
                    onClick={() => submitWrittenAnswer()}
                  >
                    Submit
                  </button>

                  <button
                    type="button"
                    className="quiz-skip-button"
                    onClick={() => submitWrittenAnswer(true)}
                  >
                    I'm not sure
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="quiz-feedback-space">
            <AnimatePresence>
              {answered && (
                <motion.div
                  className="quiz-feedback"
                  initial={{
                    opacity: 0,
                    y: reducedMotion ? 0 : 6,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.35,
                  }}
                >
                  <p className="quiz-reaction" aria-live="polite">
                    {reaction}
                  </p>

                  <motion.button
                    type="button"
                    className="button button--primary"
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    transition={{
                      delay: reducedMotion ? 0 : 0.35,
                    }}
                    onClick={advanceQuestion}
                  >
                    {finalQuestion ? "Continue" : "Next"}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
