/* The onboarding's parts, drawn once and used wherever they appear (screens/onboarding-ui.js puts them together; the Storybook shows each).
   Each is a Figma component in the section "Onboarding components" (page "Home - Onboarding"), with the same properties:
   Card, Dots (Task 1 to 3), Button (Tone, Size, Label, Video) with its VideoIcon, Coins (Amount, Icon: Coin or Cash), CashPile, Pill (Show time, Time), Starburst
   (Word), TwoX (2X COINS), NoWifi, Countdown (Seconds), CloseIcon (Figma icon_close), WaitLine (Line), and the coach's: CoachLine (Coach line:
   Accent, Accent text, Line; and Intro line), Hand, Dim, NextLine (Figma "First cash out/Next line": Line) and TaskIcon (Task icon/Welcome, Domino, WaterSort). They are in the Home's own system (home.css): Figma pixels times --u, placed with at() on .f and .t, the type scale,
   and the colours of the shared palette (--p-..., as in Figma). Their styles are in app/onboarding.css. */
import { html } from "../../vendor/htm-preact.js";
import { FLOW } from "../core/onboarding-flow.js";
import { MISSIONS, rich } from "../core/onboarding.js";
import { press } from "./kit.js";
import { ClockIcon } from "./screen-head.js";

export const A = (f) => "assets/onboarding/" + f;
export const H = (f) => "assets/home/" + f;
// a place in Figma pixels for .f and .t (home.css). A size not given is the content's own: --w and --h are cleared, not left to come down
// from a part placed with them around this one
export const at = (x, y, w, h, fs) => `--x:${x};--y:${y};--w:${w ?? "initial"};--h:${h ?? "initial"}` + (fs ? `;--fs:${fs}` : "");
/** a place that folds between two, a and b ([x, y, w, h], each as at() takes them), with --hp from 0 (a) to 1 (b): the Home's head as the
    page scrolls (screens/home-current.js sets --hp). What is the same in both stays a number */
export const fold = (a, b, fs) => {
  const v = (i) => (a[i] == null ? "initial" : a[i] === b[i] ? a[i] : `calc(${a[i]} + ${b[i] - a[i]} * var(--hp, 0))`);
  return `--x:${v(0)};--y:${v(1)};--w:${v(2)};--h:${v(3)}` + (fs ? `;--fs:${fs}` : "");
};

/* ---------- the parts ---------- */

// the video icon after a label: this button plays a rewarded video first. It goes when no video is ready.
export const VideoIcon = ({ x, y, w = 56, h = 37 }) => html`<svg class="f ob-vid" style=${at(x, y, w, h)} viewBox="0 0 58 39" aria-hidden="true">
  <path class="bg" d="M48.34 1C53.18 1 57.11 4.93 57.11 9.77V28.8C57.11 33.65 53.18 37.57 48.34 37.57H9.77C4.93 37.57 1 33.65 1 28.8V9.77C1 4.93 4.93 1 9.77 1Z" />
  <path class="play" d="M39.13 15.57C40.81 16.77 40.81 19.27 39.13 20.46L27.81 28.51C25.82 29.92 23.07 28.5 23.07 26.06V9.97C23.07 7.54 25.82 6.12 27.81 7.53Z" />
</svg>`;

/** the one action button: blue GO!, green Claim! (with the video icon when it plays one); the tasks' size (307 x 91) or the big one (324 x 107).
    hint: it lights up every few seconds to say tap it (a pop, a ring and a shine: .ob-btn.hint in app/onboarding.css) */
export function Button({ x, y, big, tone, label, ad, hint, onClick, disabled, coach, flyId }) {
  const w = big ? 324 : 307, h = big ? 107 : 91;
  return html`<button class=${"f ob-btn " + tone + (ad ? " ad" : "") + (hint ? " hint" : "")} style=${at(x, y, w, h)} data-coach=${coach} data-fly=${flyId}
      disabled=${disabled} aria-label=${ad ? label + ", watch a video" : label} onClick=${press(onClick)}>
    <span class="lbl">${label}</span>${ad ? html`<${VideoIcon} x=${0} y=${0} />` : null}
  </button>`;
}

/** the three dots: one fills with a check, with a pop, as each task is claimed. The card's (57 px) or the 1, 2, 3's (133 px) */
export const Dots = ({ x, y, done, big }) => html`<span class=${"f ob-dots" + (big ? " big" : "")} style=${at(x, y)} aria-label=${done + " of " + MISSIONS.length + " tasks done"}>
  ${MISSIONS.map((_, i) => html`<i class=${i < done ? "on" : ""} key=${i}>${i < done ? html`<img src=${A("check.webp")} alt="" />` : null}</i>`)}
</span>`;

/** coins, one format everywhere (Figma Onboarding/Coins): the number, then the Home's coin, 24 apart. Cash (the cash version of the
    onboarding, core/first-cash.js): n is an amount ($0.30) and the bills are where the coin was */
/** the line at the foot of the cash coach on the bar (Figma "First cash out/Next line": Line), white, Jakarta/Bold/42: Tap to go NEXT >.
    y: where it sits on the Home (its top), in Figma pixels */
export const NextLine = ({ y, line }) => html`<p class="t c ob-next" style=${at(0, y, 1074, null, 42)}>${line}</p>`;

export const Coins = ({ x, y, n, flyId, cash = false }) => html`<span class=${"f ob-coins" + (cash ? " cash" : "")} style=${at(x, y)}>
  <span class="ob-num">${n}</span><img src=${H(cash ? "cash.webp" : "top-coin.png")} alt="" data-fly=${flyId} />
</span>`;

/** a pile of bills (Figma Onboarding/Cash pile), the cash version's welcome reward where the coin pile was: the Home's bills, stacked in
    the coin pile's place (881 x 496) */
const PILE = [[210, 150, -14], [470, 120, 9], [90, 250, -5], [340, 245, 12], [560, 255, -9], [300, 40, -3]];
export const CashPile = ({ x, y }) => html`<span class="f ob-cash-pile" style=${at(x, y, 881, 496)}>
  ${PILE.map(([px, py, r], i) => html`<img class="f" key=${i} style=${at(px, py, 320, 294) + `;rotate:${r}deg`} src=${H("cash.webp")} alt="" />`)}
</span>`;

/** the light pill (Figma Onboarding/Pill): plain under the coins and the no-video line, or with the Home's clock and a time (Show time,
    Time): 15 min on the offer, the boost's live clock once it is on. One layout: the clock, then the time, both on the pill's middle */
export const Pill = ({ x, y, w, time, children }) => html`<span class=${"f ob-pill" + (time != null ? " timed" : "")} style=${at(x, y, w, 102)}>
  ${time != null && html`<${ClockIcon} cls="ob-clock" /><span class="ob-time">${time}</span>`}${children}
</span>`;

// the starburst (Figma Onboarding/Starburst, Kind=Word): the big one with its word (Boost!, It's ON), tilted as in Figma; w and fs
// draw it smaller (the Boost card's Size=Thin: 205 wide, the word on Baloo 48 and on one line, as in Figma; the star grows and shrinks,
// the word keeps a size of the scale). Its Kind "2x coins" (the badge of the new Home's tiles) is in Figma only
export const STAR = "M126.81 31.17L107.05 16.28C103.48 13.58 98.31 15.61 97.53 20.02L93.39 43.46C92.77 46.98 89.23 49.18 85.8 48.18L61.98 41.24C57.63 39.97 53.5 43.8 54.43 48.23L59.25 71.16C59.99 74.72 57.44 78.11 53.82 78.38L29.37 80.2C24.79 80.54 22.28 85.68 24.81 89.5L37.75 109.01C39.78 112.08 38.6 116.23 35.27 117.78L13.48 127.86C9.29 129.8 8.77 135.54 12.54 138.2L31.94 151.91C34.95 154.04 35.34 158.35 32.77 160.99L16.35 177.87C13.14 181.17 14.69 186.71 19.15 187.86L42.65 193.95C46.19 194.86 48.09 198.7 46.68 202.08L37.64 223.63C35.88 227.84 39.26 232.39 43.8 231.92L68.37 229.34C71.95 228.97 75.06 231.81 75 235.41L74.62 258.99C74.55 263.49 79.27 266.47 83.3 264.45L105.51 253.34C108.68 251.76 112.53 253.25 113.8 256.57L122.39 279.04C123.98 283.21 129.41 284.24 132.42 280.95L149 262.81C151.37 260.21 155.47 260.21 157.85 262.81L174.43 280.95C177.44 284.24 182.87 283.21 184.46 279.04L193.05 256.57C194.32 253.25 198.17 251.76 201.34 253.34L223.55 264.45C227.57 266.47 232.3 263.49 232.23 258.99L231.85 235.41C231.79 231.81 234.89 228.97 238.47 229.34L263.05 231.92C267.59 232.39 270.97 227.84 269.21 223.63L260.17 202.08C258.75 198.7 260.66 194.86 264.2 193.95L287.7 187.86C292.16 186.71 293.71 181.17 290.49 177.87L274.07 160.99C271.5 158.35 271.9 154.04 274.91 151.91L294.31 138.2C298.08 135.54 297.56 129.8 293.37 127.86L271.58 117.78C268.24 116.23 267.07 112.08 269.1 109.01L282.04 89.5C284.57 85.68 282.06 80.54 277.48 80.2L253.03 78.38C249.41 78.11 246.86 74.72 247.6 71.16L252.42 48.23C253.35 43.8 249.22 39.97 244.87 41.24L221.04 48.18C217.62 49.18 214.08 46.98 213.46 43.46L209.31 20.02C208.53 15.61 203.37 13.58 199.79 16.28L180.04 31.17C177.22 33.3 173.18 32.54 171.32 29.54L158.53 8.84C156.18 5.05 150.67 5.05 148.32 8.84L135.52 29.54C133.67 32.54 129.63 33.3 126.81 31.17Z";
export const Starburst = ({ x, y, word = "", w = 300, fs = 72 }) => html`<span class="f ob-star" style=${at(x, y, w, w * 290 / 300)}>
  <svg viewBox="3.4 -0.4 300 290" aria-hidden="true"><path d=${STAR} /></svg>
  <span class="word" style=${fs === 72 ? null : "--fs:" + fs}>${(fs === 72 ? word.split(" ") : [word]).map((w, i) => html`${i ? html`<br />` : null}${w}`)}</span>
</span>`;

/** 2X COINS, in Baloo: the 2X gold with its hard shadow. On the boost card at 72; on Double Time at 100, across the popup (w) and centred */
export const TwoX = ({ x, y, w, fs = 72 }) => html`<span class=${"t ob-2x" + (w ? " c" : "")} style=${at(x, y, w, null, fs)}><b>${FLOW.boost.x}</b> ${FLOW.boost.word}</span>`;

/** no wifi (Figma Onboarding/No wifi, 120 x 104): the 2x offer with no video ready shows it where the fox was, and folded, on the left.
    The slash is cut out of the waves with the card's purple under it */
export const NoWifi = ({ x, y, w = 120 }) => html`<svg class="f ob-wifi" style=${at(x, y, w, w * 104 / 120)} viewBox="0 0 120 104" aria-hidden="true">
  <path class="w" d="M6.26 38.26C20.51 24.01 39.84 16 60 16S99.49 24.01 113.74 38.26M23.94 55.94C33.5 46.38 46.48 41 60 41S86.5 46.38 96.06 55.94M41.62 73.62C46.5 68.75 53.11 66 60 66S73.5 68.75 78.38 73.62" />
  <circle cx="60" cy="91" r="8" /><path class="cut" d="M18 8L100 96" /><path class="w" d="M18 8L100 96" />
</svg>`;

/** the countdown on GET NOW! (Figma Onboarding/Countdown, 166 x 166): the seconds left in the middle, and a ring that runs out with them */
export const Countdown = ({ x, y, n, of }) => {
  const C = 2 * Math.PI * 76, f = Math.max(0, Math.min(1, n / of));
  return html`<span class="f ob-count" style=${at(x, y, 166, 166)} role="timer" aria-label=${n + " s"}>
    <svg viewBox="0 0 166 166" aria-hidden="true"><circle class="track" cx="83" cy="83" r="76" />
      <circle class="left" cx="83" cy="83" r="76" style=${`stroke-dasharray:${f * C} ${C};stroke-dashoffset:${-(1 - f) * C}`} /></svg>
    <span class="t c" style=${at(0, 0, 166, 166, 100)}>${n}</span>
  </span>`;
};

/** the X (Figma icon_close, 62 x 62) */
export const CloseIcon = () => html`<svg viewBox="-2.53 -2.53 62 62" aria-hidden="true"><path d="M46.49 1.79C48.88-.6 52.75-.6 55.14 1.79C57.53 4.18 57.53 8.05 55.14 10.44L37.11 28.47L55.14 46.49C57.53 48.88 57.53 52.75 55.14 55.14C52.75 57.53 48.88 57.53 46.49 55.14L28.46 37.12L10.44 55.14C8.05 57.53 4.18 57.53 1.79 55.14C-.6 52.75-.6 48.88 1.79 46.49L19.81 28.47L1.79 10.44C-.6 8.06-.6 4.18 1.79 1.79C4.18-.6 8.05-.6 10.44 1.79L28.46 19.82Z" /></svg>`;

/** a wait (Figma Onboarding/Wait line, over the dim): the game opening in the App Store, a rewarded video playing. The Cash Roulette's
    spin by video shows it too (screens/roulette-ui.js) */
export const WaitLine = ({ line }) => html`<div class="ob-wait" role="status"><p>${line}</p></div>`;

/** the purple card everything in the onboarding sits on */
export const Card = ({ h, cls = "", children }) => html`<div class=${"ob-card " + cls} style=${`--ch:${h}`} data-ob="card">${children}</div>`;

/* ---------- the coach, over the Home ---------- */

/** a flow string as markup: **words** are the accent (the coach lines' green), *words* the gold one (the tour's time) */
const say = (str) => rich(str).map(([t, k]) => (k ? html`<em class=${k === "em" ? "gold" : null}>${t}</em>` : t));

/** the coach's line over the dim (Figma "Onboarding/Coach line": the Accent text in green, when Accent is on, then the Line), or during the
    1, 2, 3 the bigger one with a black stroke (Figma "Onboarding/Intro line", intro), or the cash version's tour's, bigger again on its
    own lines (tour). line is a flow string ("**Great job!** Now Task 2"); top is where its foot sits, in Figma pixels of the Home; it is
    centred on the screen */
export const CoachLine = ({ line, intro = false, tour = false, top = 0 }) => html`<p class=${"ob-line" + (intro ? " intro" : "") + (tour ? " tour" : "")} style=${`top:calc(${top} * var(--u))`} role="status">${say(line)}</p>`;

/** the hand pointing at the button to press (Figma "Onboarding/Hand"), tapping; x, y: its top left */
export const Hand = ({ x = 0, y = 0 }) => html`<img class="ob-hand" style=${`left:calc(${x} * var(--u));top:calc(${y} * var(--u))`} src=${A("hand.webp")} alt="" />`;

/** the dim over the Home (Figma "Onboarding/Dim", alpha/black 90%) with one place lit, the card (x, y, w, h, on a screen W wide and H
    tall): what is dim cannot be pressed (four blocks round the hole). shut: all of it dim, for the 1, 2, 3 (the big card goes over it).
    r: the corners of the place lit, when they are not the card's 46 (a task on the cash onboarding's card: 32) */
export function Dim({ x = 0, y = 0, w = 0, h = 0, W = 1074, H = 2394, shut = false, r = null }) {
  const box = (x, y, w, h) => `left:calc(${x} * var(--u));top:calc(${y} * var(--u));width:calc(${w} * var(--u));height:calc(${h} * var(--u))`;
  const block = (x, y, w, h) => html`<div class="ob-block" style=${box(x, y, w, h)}></div>`;
  return html`<div class=${"ob-hole" + (shut ? " shut" : "")} style=${box(x, y, w, h) + (r == null ? "" : `;border-radius:calc(${r} * var(--u))`)}></div>
    ${shut ? html`<div class="ob-block all"></div>` : html`${block(0, 0, W, y)}${block(0, y + h, W, H - y - h)}${block(0, y, x, h)}${block(x + w, y, W - x - w, h)}`}`;
}

/** a task's icon on its row (Figma "Onboarding/Task icon/Welcome", "/Domino" and "/WaterSort": kind pile, domino or watersort) */
const ICON = {
  pile: html`<span class="f ob-icon pile" style=${at(30, 125, 187, 187)}><img class="f" style=${at(-18, 43, 219, 170)} src=${A("task-pile.webp")} alt="" /></span>`,
  domino: html`<img class="f ob-icon" style=${at(30, 125, 187, 187)} src=${A("game-domino.webp")} alt="" />`,
  watersort: html`<img class="f ob-icon" style=${at(30, 125, 187, 187)} src=${A("game-watersort.webp")} alt="" />`,
};
export const TaskIcon = ({ kind = "pile" }) => ICON[kind];
