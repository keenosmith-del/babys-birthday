import type { CollectedGift } from "../store/experienceStore";

import type { LoveLetterContent } from "../content/loveLetter";

import { downloadFile } from "./downloadFile";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeImageSource(value: string | undefined): string | null {
  if (!value) {
    return null;
  }

  /*
   * Only allow self-contained image
   * formats generated locally.
   *
   * No external image URLs.
   */

  const allowed =
    /^data:image\/(?:svg\+xml|png|jpeg|webp)(?:;charset=utf-8)?(?:;base64)?,/i;

  if (!allowed.test(value)) {
    return null;
  }

  return escapeHtml(value);
}

function renderLetter(letter: LoveLetterContent): string {
  return `
    <article class="letter">
      <p class="letter-date">
        ${escapeHtml(letter.date)}
      </p>

      <h3 class="letter-salutation">
        ${escapeHtml(letter.salutation)}
      </h3>

      ${letter.paragraphs
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join("")}

      <p class="letter-birthday">
        ${escapeHtml(letter.birthdayMessage)}
      </p>

      <p class="letter-closing">
        ${escapeHtml(letter.closing)}
      </p>

      <p class="letter-postscript">
        ${escapeHtml(letter.postscript)}
      </p>
    </article>
  `;
}

function renderNotes(notes: readonly string[]): string {
  if (notes.length === 0) {
    return "";
  }

  return `
    <section class="love-notes">
      ${notes
        .map(
          (note, index) => `
            <article class="love-note">
              <span class="note-number">
                ${String(index + 1).padStart(2, "0")}
              </span>

              <p>${escapeHtml(note)}</p>
            </article>
          `,
        )
        .join("")}
    </section>
  `;
}

function renderGift(gift: CollectedGift, index: number): string {
  const image = safeImageSource(gift.imageDataUrl);

  return `
    <section class="gift">
      <header class="gift-header">
        <span class="gift-number">
          ${String(index + 1).padStart(2, "0")}
        </span>

        <div>
          <h2>
            ${escapeHtml(gift.title)}
          </h2>

          <p class="gift-type">
            ${gift.kind === "coupon" ? "Birthday coupon" : "Keepsake"}
          </p>
        </div>
      </header>

      ${
        image
          ? `
            <img
              class="gift-image"
              src="${image}"
              alt="${escapeHtml(gift.title)}"
            >
          `
          : ""
      }

      <p class="gift-description">
        ${escapeHtml(gift.description)}
      </p>

      ${gift.kind === "coupon" ? '<p class="coupon-expiry">No expiry</p>' : ""}

      ${gift.notes ? renderNotes(gift.notes) : ""}

      ${gift.letter ? renderLetter(gift.letter) : ""}
    </section>
  `;
}

export function createKeepsakeDocument(
  gifts: readonly CollectedGift[],
): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1"
  >

  <meta
    http-equiv="Content-Security-Policy"
    content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
  >

  <title>For my baby</title>

  <style>
    * {
      box-sizing: border-box;
    }

    html {
      color-scheme: light;
    }

    body {
      margin: 0;
      background: #FFFFFF;
      color: #1D1D1F;
      font-family:
        -apple-system,
        BlinkMacSystemFont,
        "Helvetica Neue",
        Arial,
        sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    .cover {
      max-width: 760px;
      margin: 0 auto;
      padding: 90px 28px 65px;
      text-align: center;
    }

    .cover h1 {
      margin: 0 0 18px;
      font-size: clamp(34px, 6vw, 52px);
      font-weight: 500;
      letter-spacing: -.035em;
    }

    .cover-date {
      margin: 0;
      color: #86868B;
      font-size: 13px;
    }

    .cover-heart {
      margin-top: 26px;
      color: #B98E98;
      font-size: 23px;
    }

    .cover-count {
      margin-top: 14px;
      color: #86868B;
      font-size: 13px;
    }

    main {
      width: min(760px, calc(100% - 40px));
      margin: 0 auto;
    }

    .gift {
      padding: 42px 0;
      border-top: 1px solid #E8E8ED;
      overflow-wrap: anywhere;
    }

    .gift-header {
      display: flex;
      align-items: center;
      gap: 18px;
      margin-bottom: 24px;
    }

    .gift-number {
      display: grid;
      place-items: center;
      flex-shrink: 0;
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: #F5F5F7;
      color: #86868B;
      font-size: 12px;
      font-variant-numeric: tabular-nums;
    }

    .gift-header h2 {
      margin: 0 0 5px;
      font-size: 21px;
      font-weight: 500;
      letter-spacing: -.02em;
    }

    .gift-type {
      margin: 0;
      font-size: 12px;
      color: #86868B;
    }

    .gift-image {
      display: block;
      width: auto;
      height: auto;
      max-width: min(340px, 100%);
      max-height: 350px;
      margin: 25px auto;
      object-fit: contain;
    }

    .gift-description {
      margin: 0;
      color: #555559;
      font-size: 15px;
      line-height: 1.8;
      white-space: pre-line;
    }

    .coupon-expiry {
      color: #86868B;
      font-size: 11px;
    }

    .love-notes {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      margin-top: 26px;
    }

    .love-note {
      padding: 20px;
      border-radius: 10px;
      background: #F3E7EA;
    }

    .love-note:nth-child(5n + 2) {
      background: #E5EDE4;
    }

    .love-note:nth-child(5n + 3) {
      background: #F4EAD9;
    }

    .love-note:nth-child(5n + 4) {
      background: #E8EDF4;
    }

    .love-note:nth-child(5n + 5) {
      background: #F1EDE7;
    }

    .note-number {
      font-size: 10px;
      color: #86868B;
    }

    .love-note p {
      margin: 10px 0 0;
      font-size: 14px;
      line-height: 1.7;
    }

    .letter {
      margin-top: 32px;
      padding: clamp(24px, 6vw, 48px);
      border: 1px solid #EAE6DF;
      border-radius: 3px;
      background: #FFFEFC;
      color: #343432;
      box-shadow: 0 12px 36px #00000006;
    }

    .letter p {
      margin: 0 0 21px;
      font-size: 16px;
      line-height: 1.8;
    }

    .letter .letter-date {
      color: #A49C90;
      font-size: 12px;
      text-align: right;
    }

    .letter-salutation {
      margin: 28px 0 26px;
      font-size: 28px;
      font-weight: 500;
    }

    .letter .letter-birthday {
      margin-top: 32px;
      font-size: 19px;
      font-weight: 500;
    }

    .letter .letter-closing {
      font-size: 18px;
      font-weight: 500;
    }

    .letter .letter-postscript {
      color: #86868B;
      font-size: 13px;
      font-style: italic;
    }

    footer {
      padding: 60px 24px 90px;
      text-align: center;
      font-size: 28px;
      font-weight: 500;
      letter-spacing: -.025em;
    }

    @media (max-width: 500px) {
      .love-notes {
        grid-template-columns: 1fr;
      }
    }

    @media print {
      .cover {
        padding: 30px 0;
      }

      .gift-header,
      .gift-image,
      .love-note {
        break-inside: avoid;
      }

      .letter {
        box-shadow: none;
      }

      body {
        print-color-adjust: exact;
        -webkit-print-color-adjust: exact;
      }
    }
  </style>
</head>

<body>
  <header class="cover">
    <h1>All for you, baby.</h1>

    <p class="cover-date">
      2 December 2026
    </p>

    <div class="cover-heart">♥</div>

    <p class="cover-count">
      ${gifts.length} little things, just for you.
    </p>
  </header>

  <main>
    ${gifts.map(renderGift).join("")}
  </main>

  <footer>
    I love you. ♥️
  </footer>
</body>
</html>`;
}

export function exportKeepsakes(gifts: readonly CollectedGift[]): void {
  downloadFile(
    "For my baby.html",

    createKeepsakeDocument(gifts),

    "text/html;charset=utf-8",
  );
}
