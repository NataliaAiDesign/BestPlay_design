/* The BestPlay bar that sits on top of a partner game, and its parts: Figma page "Games · Integrated banner", section "Banner
   components" (one function per component, its props named after the Figma properties). The banner is not on a screen of the app yet:
   these are its parts, drawn as Figma has them, for the screens to come; each has its page in the Storybook (Banner/...).

   The banner's screens are 1080 Figma pixels wide (360 × 800 dp at 3x): every part is in those pixels, .bn giving it --u for that width
   (app/banner.css). A part is placed by x, y: where its top left sits, in Figma pixels of what it is on. Its motion is the app's named
   effects (app/src/ui/motion.js: the balance rolls, a "+N" flies in with Gain, a boost lands, a tag stretches in), asked for by the
   screen that plays a moment; Figma shows them still, and so do these parts. */
import { html } from "../../vendor/htm-preact.js";
import { at, H } from "./onboarding-parts.js";
import { Balance, Badge } from "../screens/referral-ui.js";
import { Medals } from "../screens/leaders.js";

const B = (f) => "assets/banner/" + f;
const EMERALD = "assets/trove/emerald.webp";   // the event's emerald, as on Trove/Emerald bar
const COIN = H("top-coin.png");                 // Onboarding/Coin

const lines = (s) => String(s ?? "");

/* ---------- small parts ---------- */

/** Banner/Logo: the BestPlay gamepad, 102 × 66 */
export const Logo = ({ x = 0, y = 0 }) => html`<img class="f bn-logo" style=${at(x, y, 102, 66)} src=${B("logo.webp")} alt="BestPlay" />`;

/** Banner/Boost art: the boost's picture on its 212 × 178 canvas, centred on the boost's disc (Coin Boost, Stars, Piñata, Roulette,
    Coins); w, h: drawn smaller where the icon is smaller */
export const ART = { "Coin Boost": "coin-boost.webp", Stars: "stars.webp", "Piñata": "pinata.webp", Roulette: "roulette.webp", Coins: "coins.webp" };
export const BoostArt = ({ art = "Coin Boost", x = 0, y = 0, w = 212, h = 178 }) => html`<img class="f bn-art" style=${at(x, y, w, h)} src=${B(ART[art] || ART["Coin Boost"])} alt="" />`;

/** Banner/Progress bar (Part = Track or Fill): the mission's bar. The Track at its full 198, the Fill 6 inside it, as long as the share done */
export const ProgressBar = ({ part = "Track", x = 0, y = 0, w, h }) => {
  const track = part === "Track";
  return html`<span class=${"f bn-" + (track ? "track" : "fill")} style=${at(x, y, w ?? (track ? 198 : 186), h ?? (track ? 54 : 42))}></span>`;
};

/** Banner/Gain (Tone = Gold or Green): what was just earned, beside the number it adds to. Gold for coins and medals, green for emeralds.
    Still, as Figma shows it; the moment it flies in is the Gain effect (gain() in app/src/ui/motion.js) */
export const Gain = ({ x = 0, y = 0, amount = "+50K", tone = "Gold" }) =>
  html`<span class=${"t bn-gain" + (tone === "Green" ? " green" : "")} style=${at(x, y, null, 76, 48)}>${amount}</span>`;

// Banner/Tag's ribbon: a picture (app/assets/banner/tag-<size>-<tone>.svg), where it sits in the tag, its shadow above it included
const RIBBON = { Large: { x: -0.6, y: -5.3, w: 181, h: 69 }, Small: { x: -7.5, y: -5.9, w: 142, h: 55 } };

/** Banner/Tag (Size = Large or Small, Tone = Red, Green or Blue): the ribbon under a boost icon, with the boost's value (+50%) or the
    time left (2h:45m). Red for a boost on, green for a bigger one, blue for a timer */
export function Tag({ x = 0, y = 0, label = "+50%", size = "Large", tone = "Red" }) {
  const large = size === "Large", r = RIBBON[large ? "Large" : "Small"];
  const ry = !large && tone !== "Red" ? r.y - 1 : r.y;
  return html`<span class=${"f bn bn-tag " + (large ? "large" : "small")} style=${at(x, y, large ? 180 : 132, large ? 63 : 48)}>
    <img class="f" style=${at(r.x, ry, r.w, r.h)} src=${B(`tag-${size.toLowerCase()}-${tone.toLowerCase()}.svg`)} alt="" />
    <span class="t c" style=${at(0, large ? -4 : -12, large ? 180 : 132, 76, 48)}>${label}</span>
  </span>`;
}

/* ---------- the bar ---------- */

/** Banner/Bar: the BestPlay bar on top of a partner game, 1080 × 192 (a 24 dp camera row, colour only, and the 40 dp row). The coin
    balance on the left (Balance: Referral/Balance, white on the bar), the logo on the right (Logo; off when a chip takes the right
    side). children: what sits in the bar besides (a chip, a message, the boosts), placed in the bar's pixels */
export const Bar = ({ balance = true, logo = true, coins = "236,378", children }) => html`<div class="f bn bn-bar" style=${at(0, 0, 1080, 192)}>
  ${balance && html`<${Balance} coins=${coins} light=${true} style="left:calc(36 * var(--u));top:calc(88 * var(--u))" />`}
  ${logo && html`<${Logo} x=${942} y=${99} />`}
  ${children}
</div>`;

const NoWifi = () => html`<svg class="f" style=${at(86, 37, 54, 46.8)} viewBox="0 0 54 47" aria-hidden="true">
  <path d="M2.8 17.2a34.2 34.2 0 0 1 48.4 0M10.8 25.2a22.9 22.9 0 0 1 32.4 0M18.7 33.1a11.7 11.7 0 0 1 16.6 0M8.1 3.6 45 43.2" />
  <circle cx="27" cy="41" r="3.6" />
</svg>`;

/** Banner/Message (Kind = Offline or Launch): one line across the bar's 40 dp row (1080 × 120, at y 72 of the bar) when it has nothing
    else to show. Offline: no internet, its Message. Launch: the first open of a game with BestPlay, the logo and its line */
export const Message = ({ kind = "Offline", message = "Connect to the internet to use BestPlay features.", x = 0, y = 72 }) => html`<div class="f bn bn-msg" style=${at(x, y, 1080, 120)} role="status">
  ${kind === "Launch"
    ? html`<${Logo} x=${154} y=${27} /><p class="t" style=${at(280, 30, null, 60, 48)}>Ready to earn with <b>BestPlay</b></p>`
    : html`<${NoWifi} /><p class="t med" style=${at(164, 38, null, 45, 36)}>${lines(message)}</p>`}
</div>`;

/* ---------- the chips: on the right of the bar, in place of the logo ---------- */

/** the share a count says is done ("3/8": 0.375), 0 to 1 */
const share = (count) => { const m = /^\s*([\d,.]+)\s*\/\s*([\d,.]+)\s*$/.exec(String(count ?? "")); const n = m && parseFloat(m[1].replace(/,/g, "")) / parseFloat(m[2].replace(/,/g, "")); return n > 0 ? Math.min(1, n) : 0; };

/** Banner/Mission chip: the mission and its progress, 560 × 60. The Fill is as long as the Count says (3/8: 70 of 186) */
export const MissionChip = ({ x = 0, y = 0, mission = "Win 8 levels", count = "3/8" }) => html`<div class="f bn bn-chip" style=${at(x, y, 560, 60)}>
  <span class="t r" style=${at(0, 8, 338, 45, 36)}>${mission}</span>
  <${ProgressBar} part="Track" x=${362} y=${3} />
  ${share(count) > 0 && html`<${ProgressBar} part="Fill" x=${368} y=${9} w=${Math.round(186 * share(count))} />`}
  <span class="t c" style=${at(362, 8, 198, 45, 36)}>${count}</span>
</div>`;

const Arrow = () => html`<svg class="f bn-up" style=${at(367, 18, 54, 54)} viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="27" /><path d="M27 14l13 17h-9v10h-8V31h-9z" /></svg>`;

/** Banner/Leaderboard chip (State = Medals or Rank up), 660 × 90. Medals: the medal count (Leaderboard/Medals) with what was just won
    (gain: Banner/Gain's Amount, "" for none). Rank up: after the medals update, then the logo comes back */
export const LeaderboardChip = ({ x = 0, y = 0, state = "Medals", label = "Leaderboard", medals = "124", gain = "+3" }) => html`<div class="f bn bn-chip" style=${at(x, y, 660, 90)}>
  <span class="t r" style=${at(0, 23, 315, 45, 36)}>${label}</span>
  ${state === "Rank up"
    ? html`<span class="f bn-pill" style=${at(339, 1, 321, 87)}></span><${Arrow} /><span class="t bn-rank" style=${at(439, 15, null, 60, 48)}>Rank up!</span>`
    : html`<${Medals} medals=${medals} x=${339} y=${1} />${gain && html`<${Gain} x=${575} y=${7} amount=${gain} />`}`}
</div>`;

/** Banner/Cashpot chip (State = Progress or Goal reached), 720 × 90. Progress: the prize, the emeralds towards the goal, what was just won
    (gain: Banner/Gain's Amount, green, "" for none). Goal reached: shown once, with the card under the bar */
export const CashpotChip = ({ x = 0, y = 0, state = "Progress", prize = "$4,000", emeralds = "5,595", goal = "/9,999", gain = "+12" }) => html`<div class="f bn bn-chip" style=${at(x, y, 720, 90)}>
  ${state === "Goal reached"
    ? html`<span class="t r" style=${at(0, 23, 613, 45, 36)}><b class="bn-prize">${prize}</b> Cashpot goal reached!</span>
        <span class="f bn-pill bn-disc" style=${at(633, 1, 87, 87)}></span>
        <img class="f" style=${at(643, 17, 68, 57)} src=${EMERALD} alt="" />`
    : html`<span class="t r bn-prize" style=${at(0, 19, 181, 53, 42)}>${prize}</span>
        <span class="f bn-pill" style=${at(205, 1, 515, 87)}></span>
        <span class="f bn-count" style=${at(223, 12, null, 67)}><img src=${EMERALD} alt="" /><b style="--fs:48">${emeralds}</b><small style="--fs:42">${goal}</small></span>
        ${gain && html`<${Gain} x=${609} y=${7} amount=${gain} tone="Green" />`}`}
</div>`;

/* ---------- under the bar ---------- */

const X = () => html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>`;

/** Banner/Tutorial bubble: a tip under what it is about, 696 × 225, its pointer on its top edge (pointer: the pointer's middle, from the
    bubble's left; at the coin balance by default). Its words are the children (the bar's first-time tip by default, a bold run in <b>).
    Close: the X that closes it. The Treasure Trove page shows it when the boxes are out (screens/trove.js), growing in from its pointer */
export const TutorialBubble = ({ x = 0, y = 0, pointer = 167.7, close = true, onClose, children }) => html`<div class="f bn bn-bubble"
    style=${at(x, y, 696, 225) + `;--tip:${pointer}`} role="note">
  <span class="bn-point" style=${`--px:${pointer};--py:9`}></span>
  <p class="t" style=${at(39, 33, 555, 159, 42)}>${children ?? html`Your <b>BestPlay Coins balance</b> and other useful info appear here.`}</p>
  ${close && html`<button class="f bn-close" style=${at(615, 21, 60, 60)} aria-label="Close" onClick=${onClose}><${X} /></button>`}
</div>`;

/** Banner/Card (Kind = Mission or Event): a big moment, as a card just under the bar (8 dp from the sides, 6 dp below it), 1032 wide.
    Mission: one line (Title, Reward, the coin) and CLAIM. Event: the emerald, Event title, Subtitle and GO, its Pointer at the chip in
    the bar. The buttons are Onboarding/Button (Size = Card), as the app draws them (.ob-btn) */
export function Card({ kind = "Mission", x = 24, y = 210, title = "Mission complete!", reward = "+25K", subtitle = "You qualified for the $4,000 Cashpot.", pointer = true, eventTitle = "You’re in!", onClaim, onGo }) {
  if (kind === "Event") return html`<div class="f bn bn-card event" style=${at(x, y, 1032, 168)}>
    ${pointer && html`<span class="bn-point" style="--px:989.7;--py:9"></span>`}
    <span class="f bn-pill bn-icon" style=${at(24, 36, 96, 96)}></span>
    <img class="f" style=${at(30, 49, 84, 70)} src=${EMERALD} alt="" />
    <p class="t" style=${at(144, 30, null, 60, 48)}>${eventTitle}</p>
    <p class="t med" style=${at(144, 94, 648, 45, 36)}>${subtitle}</p>
    <button class="f ob-btn go" style=${at(828, 39, 180, 91)} onClick=${onGo}>GO</button>
  </div>`;
  return html`<div class="f bn bn-card" style=${at(x, y, 1032, 126)}>
    <span class="f bn-check" style=${at(27, 27, 72.3, 72.3)}><${Badge} state="Done" /></span>
    <p class="f bn-line" style=${at(123, 25, null, 76)}><span style="--fs:42">${title}</span><b style="--fs:42">${reward}</b><img src=${COIN} alt="coins" /></p>
    <button class="f ob-btn claim" style=${at(774, 18, 240, 91)} onClick=${onClaim}>CLAIM</button>
  </div>`;
}

/* ---------- the boosts ---------- */

// Banner/Boost icon's sizes: its frame, the disc (and its cyan rim, outside it), the art's canvas and the tag
const SIZES = {
  Large: { w: 212, h: 200, disc: [36, 13, 152, 13], art: [212, 178], tag: [16, 134, "Large"] },
  Bar: { w: 146, h: 138, disc: [25, 9, 105, 9], art: [146, 123], tag: [7, 93, "Small"] },
  Mini: { w: 93, h: 78, disc: [16, 6, 67, 6], art: [93, 78], tag: null },
};

/** Banner/Boost icon (Size = Large, Bar or Mini): a boost waiting to be used. Large: in the game, as it flies to the bar. Bar: docked
    in the 40 dp row, over its bottom edge. Mini: the others when 3 or more wait. Art: the boost (Banner/Boost art), Tag: its value on
    a Banner/Tag (label, tone: the nested tag's Label and Tone; Mini has none) */
export function BoostIcon({ x = 0, y = 0, size = "Bar", art = "Coin Boost", tag = true, label = "+50%", tone = "Red" }) {
  const s = SIZES[size] || SIZES.Bar, [dx, dy, d, rim] = s.disc;
  return html`<div class=${"f bn bn-boost " + size.toLowerCase()} style=${at(x, y, s.w, s.h)}>
    <span class="f bn-dsc" style=${at(dx, dy, d, d) + `;--rim:${rim}`}></span>
    <${BoostArt} art=${art} w=${s.art[0]} h=${s.art[1]} />
    ${tag && s.tag && html`<${Tag} x=${s.tag[0]} y=${s.tag[1]} size=${s.tag[2]} label=${label} tone=${tone} />`}
  </div>`;
}
