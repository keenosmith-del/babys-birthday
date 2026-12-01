import { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { Shuffle } from "lucide-react";

import NarrativeSequence from "../../components/animation/NarrativeSequence";

import type { NarrativeMessage } from "../../components/animation/NarrativeSequence";

import CollectAnimation from "../../components/animation/CollectAnimation";

import { serializeArtwork } from "../../components/animation/serializeArtwork";

import { playSound } from "../../components/audio/audioEngine";

import { useExperienceStore } from "../../store/experienceStore";

import { useResponseStore } from "../../store/responseStore";

import {
  movieGenres,
  snackOptions,
  onesieOptions,
  sockOptions,
} from "../../content/dateNight";

import type {
  MovieGenre,
  SnackType,
  OnesieType,
  SockType,
  DateNightResponse,
} from "../../content/dateNight";

import {
  DinnerIllustration,
  MovieIllustration,
  GenrePoster,
  SnackIllustration,
  SnackTray,
  OnesieIllustration,
  SocksIllustration,
} from "./DateNightIllustrations";

import MovieSpinner from "./MovieSpinner";

import DateNightPackage from "./DateNightPackage";

import "./date-night.css";

interface DateNightSceneProps {
  onComplete: () => void;
}

type DatePhase =
  | "choosing"
  | "rejection"
  | "acceptance"
  | "genre"
  | "spinner"
  | "snacks"
  | "comfort"
  | "onesie"
  | "socks"
  | "finished"
  | "flying"
  | "collected"
  | "outro";

interface DateNightFlight {
  source: DOMRect;

  image: string;

  response: DateNightResponse;
}

const dinnerReaction = [
  {
    id: "date-wrong-answer",

    text: "Wrong answer, baby.",

    animation: "fade",

    fadeInMs: 500,
    holdMs: 1400,
    fadeOutMs: 550,
    gapAfterMs: 200,
  },
  {
    id: "date-staying-in",

    text: "We're staying in tonight. Try again.",

    animation: "fade",

    fadeInMs: 500,
    holdMs: 1800,
    fadeOutMs: 550,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

const movieReaction = [
  {
    id: "date-right-answer",

    text: "That's more like it.",

    animation: "fade",

    fadeInMs: 500,
    holdMs: 1500,
    fadeOutMs: 550,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

const comfortIntroduction = [
  {
    id: "date-comfort",

    text: "And you need to be comfortable.",

    animation: "fade",

    fadeInMs: 550,
    holdMs: 1800,
    fadeOutMs: 550,
    gapAfterMs: 250,
  },
] as const satisfies readonly NarrativeMessage[];

const dateConclusion = [
  {
    id: "date-cuddle",

    text: "Wish I could be there to cuddle you.",

    animation: "fade",

    fadeInMs: 650,
    holdMs: 2300,
    fadeOutMs: 650,
    gapAfterMs: 250,
  },
  {
    id: "date-look-outside",

    text: "For now, look outside.",

    animation: "fade",

    fadeInMs: 600,
    holdMs: 2000,
    fadeOutMs: 600,
    gapAfterMs: 250,
  },
  {
    id: "date-same-sky",

    text: "We're still under the same sky.",

    animation: "stream",

    initialDelayMs: 150,
    characterDelayMs: 65,
    holdMs: 2500,
    fadeOutMs: 650,
    gapAfterMs: 300,
  },
] as const satisfies readonly NarrativeMessage[];

export default function DateNightScene({ onComplete }: DateNightSceneProps) {
  const [phase, setPhase] = useState<DatePhase>("choosing");

  const [genre, setGenre] = useState<MovieGenre | null>(null);

  const [movieSelection, setMovieSelection] = useState<"manual" | "spinner">(
    "manual",
  );

  const [snacks, setSnacks] = useState<SnackType[]>([]);

  const [onesie, setOnesie] = useState<OnesieType | null>(null);

  const [socks, setSocks] = useState<SockType | null>(null);

  const [flight, setFlight] = useState<DateNightFlight | null>(null);

  const artworkRef = useRef<HTMLDivElement>(null);

  const collectionStarted = useRef(false);

  const reduced = Boolean(useReducedMotion());

  const collectGift = useExperienceStore((state) => state.collectGift);

  const collectionOpen = useExperienceStore((state) => state.collectionOpen);

  const saveDateNight = useResponseStore((state) => state.saveDateNight);

  const response: DateNightResponse | null =
    genre && onesie && socks
      ? {
          genre,

          movieSelection,

          snacks: [...snacks],

          onesie,

          socks,
        }
      : null;

  const finishedPhase =
    phase === "finished" || phase === "flying" || phase === "collected";

  const hidden = phase === "flying" || phase === "collected";

  /*
   * Dinner is a playful false choice.
   * The actual dinner coupon is
   * unaffected.
   */

  function chooseDinner() {
    if (phase !== "choosing") {
      return;
    }

    playSound("select");

    setPhase("rejection");
  }

  function chooseMovies() {
    if (phase !== "choosing") {
      return;
    }

    playSound("select");

    setPhase("acceptance");
  }

  const returnToChoices = useCallback(() => {
    setPhase("choosing");
  }, []);

  const beginMovieSelection = useCallback(() => {
    setPhase("genre");
  }, []);

  const beginClothingSelection = useCallback(() => {
    setPhase("onesie");
  }, []);

  /*
   * Movie selection.
   */

  function selectGenre(value: MovieGenre) {
    playSound("select");

    setGenre(value);

    setMovieSelection("manual");
  }

  function confirmGenre() {
    if (!genre) {
      return;
    }

    playSound("select");

    setPhase("snacks");
  }

  function acceptSpinner(value: MovieGenre) {
    setGenre(value);

    setMovieSelection("spinner");

    setPhase("snacks");
  }

  /*
   * Snack selection.
   *
   * Each snack may be selected once.
   * Selecting it again removes it.
   */

  function toggleSnack(snack: SnackType) {
    playSound(snacks.includes(snack) ? "select" : "pop");

    setSnacks((current) =>
      current.includes(snack)
        ? current.filter((item) => item !== snack)
        : [...current, snack],
    );
  }

  function confirmSnacks() {
    playSound("select");

    setPhase("comfort");
  }

  /*
   * Cosy clothing selection.
   */

  function selectOnesie(value: OnesieType) {
    if (onesie !== value) {
      playSound("select");
    }

    setOnesie(value);
  }

  function selectSocks(value: SockType) {
    if (socks !== value) {
      playSound("select");
    }

    setSocks(value);
  }

  function confirmOutfit() {
    if (!response) {
      return;
    }

    playSound("reveal");

    setPhase("finished");
  }

  /*
   * Save the finished package and
   * export its personalised artwork.
   */

  function keepPackage() {
    if (
      phase !== "finished" ||
      !response ||
      !artworkRef.current ||
      collectionStarted.current
    ) {
      return;
    }

    const image = serializeArtwork(artworkRef.current);

    const source = artworkRef.current.getBoundingClientRect();

    collectionStarted.current = true;

    saveDateNight(response);

    setFlight({
      source,

      image,

      response,
    });

    playSound("select");

    setPhase("flying");
  }

  function finishCollection() {
    if (!flight) {
      return;
    }

    const selection = flight.response;

    const description = [
      "Our little movie night.",

      "",

      `Movie: ${selection.genre}`,

      `Snacks: ${
        selection.snacks.length > 0 ? selection.snacks.join(", ") : "No snacks"
      }`,

      `Onesie: ${selection.onesie}`,

      `Socks: ${selection.socks}`,
    ].join("\n");

    collectGift({
      id: "birthday-movie-night",

      kind: "keepsake",

      title: "Our movie night",

      description,

      color: "#EBD7DC",

      accent: "#91636D",

      imageDataUrl: flight.image,
    });

    setFlight(null);

    setPhase("collected");
  }

  useEffect(() => {
    if (phase !== "collected" || collectionOpen) {
      return;
    }

    const timer = window.setTimeout(() => setPhase("outro"), 750);

    return () => {
      window.clearTimeout(timer);
    };
  }, [phase, collectionOpen]);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={finishedPhase ? "finished" : phase}
          className="date-scene-transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduced ? 0 : 0.55,

            ease: "easeInOut",
          }}
        >
          {/* Dinner or movie night */}

          {phase === "choosing" && (
            <section className="date-scene">
              <h1 className="birthday-message">How should we spend tonight?</h1>

              <div
                className="date-evening-options"
                role="group"
                aria-label="Choose our evening"
              >
                <button
                  type="button"
                  className="date-evening-option"
                  onClick={chooseDinner}
                >
                  <div className="date-evening-art">
                    <DinnerIllustration />
                  </div>

                  <span>Dinner date</span>
                </button>

                <button
                  type="button"
                  className="date-evening-option"
                  onClick={chooseMovies}
                >
                  <div className="date-evening-art">
                    <MovieIllustration />
                  </div>

                  <span>Movies and snacks</span>
                </button>
              </div>
            </section>
          )}

          {/* Dinner rejection */}

          {phase === "rejection" && (
            <NarrativeSequence
              messages={dinnerReaction}
              onComplete={returnToChoices}
            />
          )}

          {/* Correct choice */}

          {phase === "acceptance" && (
            <NarrativeSequence
              messages={movieReaction}
              onComplete={beginMovieSelection}
            />
          )}

          {/* Movie genres */}

          {phase === "genre" && (
            <section className="date-scene date-genre-scene">
              <h1 className="birthday-message">What are we watching?</h1>

              <div
                className="date-genre-options"
                role="group"
                aria-label="Choose a movie genre"
              >
                {movieGenres.map((value, index) => (
                  <motion.button
                    key={value}
                    type="button"
                    className="date-visual-option date-genre-option"
                    aria-pressed={genre === value}
                    initial={{
                      opacity: 0,

                      y: reduced ? 0 : 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: reduced ? 0 : 0.3,

                      delay: reduced ? 0 : index * 0.06,
                    }}
                    onClick={() => selectGenre(value)}
                  >
                    <div className="date-genre-art">
                      <GenrePoster genre={value} />
                    </div>

                    <span>{value}</span>

                    <span
                      className="date-choice-indicator"
                      aria-hidden="true"
                    />
                  </motion.button>
                ))}
              </div>

              <div className="date-navigation">
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => {
                    playSound("select");

                    setPhase("spinner");
                  }}
                >
                  <Shuffle size={15} strokeWidth={1.7} />
                  Surprise me
                </button>

                <button
                  type="button"
                  className="button button--primary"
                  disabled={!genre}
                  onClick={confirmGenre}
                >
                  Continue
                </button>
              </div>
            </section>
          )}

          {/* Optional genre spinner */}

          {phase === "spinner" && (
            <MovieSpinner
              onAccept={acceptSpinner}
              onBack={() => {
                playSound("select");

                setPhase("genre");
              }}
            />
          )}

          {/* Movie snacks */}

          {phase === "snacks" && (
            <section className="date-scene date-snack-scene">
              <h1 className="birthday-message">Can't forget the snacks.</h1>

              <div className="date-snack-tray">
                <SnackTray snacks={snacks} animated={!reduced} />

                {snacks.length === 0 && (
                  <span className="date-empty-tray">Your snack tray</span>
                )}
              </div>

              <div
                className="date-snack-options"
                role="group"
                aria-label="Choose movie snacks"
              >
                {snackOptions.map((snack) => (
                  <button
                    key={snack}
                    type="button"
                    className="date-visual-option date-snack-option"
                    aria-pressed={snacks.includes(snack)}
                    onClick={() => toggleSnack(snack)}
                  >
                    <div className="date-snack-art">
                      <SnackIllustration snack={snack} />
                    </div>

                    <span>{snack}</span>

                    <span
                      className="date-choice-indicator"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>

              <p
                className="scene-description date-snack-description"
                aria-live="polite"
              >
                {snacks.length > 0
                  ? snacks.join(" · ")
                  : "Pick whatever you feel like."}
              </p>

              <div className="date-navigation">
                <button
                  type="button"
                  className="date-text-button"
                  onClick={() => {
                    playSound("select");

                    setPhase("genre");
                  }}
                >
                  Back
                </button>

                <button
                  type="button"
                  className="button button--primary"
                  onClick={confirmSnacks}
                >
                  {snacks.length > 0 ? "That's enough" : "No snacks for me"}
                </button>
              </div>
            </section>
          )}

          {/* Comfort narrative */}

          {phase === "comfort" && (
            <NarrativeSequence
              messages={comfortIntroduction}
              onComplete={beginClothingSelection}
            />
          )}

          {/* Onesie selection */}

          {phase === "onesie" && (
            <section className="date-scene">
              <h1 className="birthday-message">Pick your onesie.</h1>

              <div
                className="date-clothing-options"
                role="group"
                aria-label="Choose your onesie"
              >
                {onesieOptions.map((value) => (
                  <button
                    key={value}
                    type="button"
                    className="date-visual-option date-clothing-option"
                    aria-pressed={onesie === value}
                    onClick={() => selectOnesie(value)}
                  >
                    <div className="date-onesie-art">
                      <OnesieIllustration onesie={value} />
                    </div>

                    <span>{value}</span>

                    <span
                      className="date-choice-indicator"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>

              <div className="date-navigation">
                <button
                  type="button"
                  className="date-text-button"
                  onClick={() => {
                    playSound("select");

                    setPhase("snacks");
                  }}
                >
                  Back
                </button>

                <button
                  type="button"
                  className="button button--primary"
                  disabled={!onesie}
                  onClick={() => {
                    playSound("select");

                    setPhase("socks");
                  }}
                >
                  Continue
                </button>
              </div>
            </section>
          )}

          {/* Cosy socks */}

          {phase === "socks" && (
            <section className="date-scene">
              <h1 className="birthday-message">
                And something for your little feet.
              </h1>

              <div
                className="date-clothing-options"
                role="group"
                aria-label="Choose your cosy socks"
              >
                {sockOptions.map((value) => (
                  <button
                    key={value}
                    type="button"
                    className="date-visual-option date-clothing-option"
                    aria-pressed={socks === value}
                    onClick={() => selectSocks(value)}
                  >
                    <div className="date-socks-art">
                      <SocksIllustration socks={value} />
                    </div>

                    <span>{value}</span>

                    <span
                      className="date-choice-indicator"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>

              <div className="date-navigation">
                <button
                  type="button"
                  className="date-text-button"
                  onClick={() => {
                    playSound("select");

                    setPhase("onesie");
                  }}
                >
                  Back
                </button>

                <button
                  type="button"
                  className="button button--primary"
                  disabled={!socks}
                  onClick={confirmOutfit}
                >
                  These ones
                </button>
              </div>
            </section>
          )}

          {/* Finished movie-night package */}

          {finishedPhase && response && (
            <section className="date-scene date-finished-scene">
              <h1 className="birthday-message">Our little movie night.</h1>

              <motion.div
                ref={artworkRef}
                className="date-package-artwork"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: reduced ? 0 : 0.65,
                }}
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <DateNightPackage response={response} />
              </motion.div>

              <div
                className="date-package-details"
                style={{
                  visibility: hidden ? "hidden" : "visible",
                }}
              >
                <p className="date-package-summary">
                  {response.genre}

                  {response.snacks.length > 0 &&
                    ` · ${response.snacks.join(" · ")}`}
                </p>

                <p className="scene-description">
                  {response.onesie} onesie
                  {" · "}
                  {response.socks} socks
                </p>

                <div className="date-navigation">
                  <button
                    type="button"
                    className="date-text-button"
                    disabled={phase !== "finished"}
                    onClick={() => {
                      playSound("select");

                      setPhase("socks");
                    }}
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    className="button button--primary"
                    disabled={phase !== "finished"}
                    onClick={keepPackage}
                  >
                    Keep this
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Constellation transition */}

          {phase === "outro" && (
            <NarrativeSequence
              messages={dateConclusion}
              onComplete={onComplete}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Gift collection flight */}

      {phase === "flying" && flight && (
        <CollectAnimation source={flight.source} onComplete={finishCollection}>
          <img
            className="date-flight-image"
            src={flight.image}
            alt=""
            draggable={false}
          />
        </CollectAnimation>
      )}
    </>
  );
}
