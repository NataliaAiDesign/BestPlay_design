/* The onboarding's parts, drawn once and used wherever they appear (screens/onboarding-ui.js puts them together; the Storybook shows each).
   Each is a Figma component with the same properties: VideoIcon (Figma "Onboarding/Video icon"), WaitLine
   ("Onboarding/Wait line": Line), and the coach's: CoachLine ("Onboarding/Coach line": Accent, Accent text, Line), Hand, Dim and NextLine
   ("First cash out/Next line": Line). Other features use them too: the video icon on the Treasure Trove's and the Cash Roulette's
   buttons, the wait line over their videos. They are in the Home's own system (home.css): Figma pixels times --u, placed with at() on
   .f and .t, the type scale, and the colours of the shared palette (--p-..., as in Figma). Their styles are in app/onboarding.css. */
import { html } from "../../vendor/htm-preact.js";
import { rich } from "../core/onboarding.js";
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

/** the line at the foot of the coach (Figma "First cash out/Next line": Line), white, Jakarta/Bold/42: Tap to go NEXT >. y: where it
    sits on the Home (its top), in Figma pixels */
export const NextLine = ({ y, line }) => html`<p class="t c ob-next" style=${at(0, y, 1074, null, 42)}>${line}</p>`;

/** a wait (Figma Onboarding/Wait line, over the dim): the game opening in the App Store, a rewarded video playing. The Cash Roulette's
    spin by video shows it too (screens/roulette-ui.js) */
export const WaitLine = ({ line }) => html`<div class="ob-wait" role="status"><p>${line}</p></div>`;

/* ---------- the coach, over the Home ---------- */

/** a flow string as markup: **words** are the accent (the coach lines' green), *words* the gold one (the tour's time) */
const say = (str) => rich(str).map(([t, k]) => (k ? html`<em class=${k === "em" ? "gold" : null}>${t}</em>` : t));

/** the coach's line over the dim (Figma "Onboarding/Coach line": the Accent text in green, when Accent is on, then the Line), or the
    tour's, bigger, on its own lines (tour). line is a flow string ("Reach **$10** to unlock your first **CASH OUT**"); top is where its
    foot sits, in Figma pixels of the Home; it is centred on the screen */
export const CoachLine = ({ line, tour = false, top = 0 }) => html`<p class=${"ob-line" + (tour ? " tour" : "")} style=${`top:calc(${top} * var(--u))`} role="status">${say(line)}</p>`;

/** the hand pointing at the button to press (Figma "Onboarding/Hand"), tapping; x, y: its top left */
export const Hand = ({ x = 0, y = 0 }) => html`<img class="ob-hand" style=${`left:calc(${x} * var(--u));top:calc(${y} * var(--u))`} src=${A("hand.webp")} alt="" />`;

/** the dim over the Home (Figma "Onboarding/Dim", alpha/black 90%) with one place lit, the card (x, y, w, h, on a screen W wide and H
    tall): what is dim cannot be pressed (four blocks round the hole). r: the corners of the place lit, when they are not the card's 46
    (a task on the card: 32) */
export function Dim({ x = 0, y = 0, w = 0, h = 0, W = 1074, H = 2394, r = null }) {
  const box = (x, y, w, h) => `left:calc(${x} * var(--u));top:calc(${y} * var(--u));width:calc(${w} * var(--u));height:calc(${h} * var(--u))`;
  const block = (x, y, w, h) => html`<div class="ob-block" style=${box(x, y, w, h)}></div>`;
  return html`<div class="ob-hole" style=${box(x, y, w, h) + (r == null ? "" : `;border-radius:calc(${r} * var(--u))`)}></div>
    ${block(0, 0, W, y)}${block(0, y + h, W, H - y - h)}${block(0, y, x, h)}${block(x + w, y, W - x - w, h)}`;
}
