import { loveLetter } from "../../content/loveLetter";

import type { LoveLetterContent } from "../../content/loveLetter";

interface LetterPaperProps {
  letter?: LoveLetterContent;
}

export default function LetterPaper({ letter = loveLetter }: LetterPaperProps) {
  return (
    <article className="love-letter-paper" aria-label="Birthday love letter">
      <header className="love-letter-paper-header">
        <time className="love-letter-date" dateTime="2026-12-02">
          {letter.date}
        </time>

        <h1 className="love-letter-salutation">{letter.salutation}</h1>
      </header>

      <div className="love-letter-paragraphs">
        {letter.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <footer className="love-letter-signature">
        <p className="love-letter-birthday">{letter.birthdayMessage}</p>

        <p className="love-letter-closing">{letter.closing}</p>

        <p className="love-letter-postscript">{letter.postscript}</p>
      </footer>
    </article>
  );
}
