/* The Treasure Trove's forest and fox, alive (the app's animation: Figma shows them still), wherever the event's top is drawn: the
   Home's event head (EventHead, screens/home-current.js) and the event's page and Previous rewards (Trove/Header: Header, screens/
   trove.js), the same on each. Their look is .fo-* in app/trove.css.

     <ForestLight x y w h>   the forest's light, laid on the forest picture (assets/home/banner-bg.webp, 1200 x 614) where it is drawn:
                             x, y, w, h its box, the picture covering it from its foot. The rays breathe, each brightening and widening
                             in its own time; gold motes float up through them; the emeralds on the ground catch the light (Sparkles)
     <FoxSack x y w h>       the fox with his sack (assets/trove/fox-sack.webp) in its box: he heaves his sack, a burst of bills flying
                             out of it and back in or fluttering down past him, three heaves of their own over 19.5 s, and he blinks
                             (his eyelids, pictures made from his: fox-lid-*.webp). still: he only blinks (the event has ended)
     useArrivals(ref, on)    how many times the screen ref is on has come into view: the event's prize waves (Letter wave) each time

   None of it with reduced motion. */
import { html, useState, useEffect } from "../../vendor/htm-preact.js";
import { reducedMotion } from "../core/platform.js";
import { Sparkles, GLINTS } from "./sparkle.js";
import { BILLS } from "./fly.js";
import { at } from "./onboarding-parts.js";

/* ---------- the forest's light ---------- */

// the rays: where each starts at the picture's top (x), how wide, how far it leans (its foot to the left for more), how long
const RAYS = [[600, 64, 24, 470], [690, 92, 14, 520], [790, 74, 4, 540], [865, 116, -6, 520], [950, 66, -17, 480], [1040, 54, -27, 420]];
// the motes: where each sets off, its size, how long it takes to rise
const MOTES = [[520, 330, 8, 7.4], [610, 240, 6, 9.2], [700, 380, 10, 8.1], [760, 170, 7, 10.4], [830, 300, 9, 7.8], [905, 220, 6, 9.6],
  [980, 360, 8, 8.6], [1060, 260, 7, 10.1], [1130, 330, 9, 8.9], [560, 150, 6, 11.2], [880, 120, 7, 9.9], [1010, 140, 6, 10.8]];

/** the light, in the forest picture's own pixels (--u is one of them inside .fo-light-in); cls: the place's own classes (the Home's
    head folds it with the page: hc-up) */
export const ForestLight = ({ x = 0, y = 0, w = 1080, h = 553, cls = "" }) => html`<span class=${"f fo-light" + (cls ? " " + cls : "")} style=${at(x, y, w, h)}
    aria-hidden="true"><span class="fo-light-in">
  ${RAYS.map(([rx, rw, lean, rh], i) => html`<i class="fo-ray" style=${`--x:${rx};--w:${rw};--h:${rh};--lean:${lean}deg;--t:${(6.4 + (i * 1.3) % 3.2).toFixed(1)}s;--t2:${(9 + (i * 1.7) % 4).toFixed(1)}s;--dl:${(-i * 1.9).toFixed(1)}s`}></i>`)}
  ${MOTES.map(([mx, my, d, t], i) => html`<i class="mo-fx mo-spark fo-mote" style=${`left:calc(${mx} * var(--u));top:calc(${my} * var(--u));--d:${d};--t:${t}s;--dl:${(-(i * 2.3) % t).toFixed(1)}s`}></i>`)}
  <${Sparkles} x=${0} y=${0} w=${1200} h=${614} at=${GLINTS.forest} period=${4.6} delay=${0.8} />
</span></span>`;

/* ---------- the fox ---------- */

// the bills, in the fox's place drawn 520 wide (.fo-fox-in): where each waits (x, y, its width), which bill (BILLS), which heave throws
// it (0 the big one, 1 the small, 2 the middle), how it goes (toss: up and back in; pop: a little hop; fly: out in front and down past
// him), how far across and up, how far it turns, its own lag after the heave (s), how fast it flips (s); fly: how far down it falls.
// They wait inside the sack, behind its picture (the sack's own bills hide them), fly up, tumbling (each flips as it goes), and drop
// back in; the fly ones come out in front and flutter down past him, under what is drawn after him (the Home's top card, the page's hills)
const TOSS = [
  [285, 136, 116, 0, 0, "toss", -150, -255, -200, 0, 0.55], [331, 143, 108, 1, 0, "toss", -60, -260, 160, 0.06, 0.7],
  [376, 138, 113, 0, 0, "toss", 40, -245, -140, 0.03, 0.6], [368, 150, 105, 1, 0, "toss", 150, -250, 220, 0.1, 0.5],
  [308, 158, 97, 1, 0, "toss", -110, -200, 130, 0.16, 0.65], [359, 158, 103, 0, 0, "toss", 90, -225, -180, 0.2, 0.58],
  [360, 165, 94, 1, 0, "toss", 190, -180, 200, 0.26, 0.52], [322, 148, 100, 0, 0, "toss", -200, -190, -240, 0.12, 0.62],
  [316, 85, 111, 0, 0, "fly", -230, -270, -260, 0.05, 0.6, 430], [386, 80, 108, 1, 0, "fly", 210, -260, 280, 0.09, 0.55, 410],
  [347, 90, 103, 0, 0, "fly", -60, -260, 240, 0.15, 0.66, 450], [418, 90, 97, 1, 0, "fly", 300, -220, -260, 0.22, 0.5, 390],
  [337, 143, 100, 1, 1, "pop", -40, -120, -90, 0, 0.6], [364, 150, 94, 0, 1, "pop", 50, -140, 110, 0.08, 0.55],
  [297, 143, 105, 0, 2, "toss", -120, -230, -170, 0, 0.6], [351, 138, 111, 1, 2, "toss", 20, -260, 150, 0.05, 0.66],
  [364, 150, 103, 0, 2, "toss", 130, -215, -200, 0.11, 0.54], [333, 158, 94, 1, 2, "toss", -50, -175, 190, 0.17, 0.6],
  [372, 85, 105, 0, 2, "fly", 160, -270, 260, 0.09, 0.58, 420],
];
const HEAVE = [0.42, 7.5, 15.33];   // when each heave throws its bills, into the cycle (it starts 1.8 s after he comes)
const ASPECT = [239 / 230, 206 / 215];   // the two bills' pictures, height to width
const Bill = ([x, y, w, pic, heave, how, tx, ty, r, lag, flip, fall = 0]) => html`<span class=${"f fo-bill " + how}
  style=${`--x:${x};--y:${y};--w:${w};--h:${(w * ASPECT[pic]).toFixed(1)};--tx:calc(${tx} * var(--u));--ty:calc(${ty} * var(--u));--r:${r}deg;--fall:calc(${fall} * var(--u));--dl:${(1.8 + HEAVE[heave] + lag).toFixed(2)}s;--fl:${flip}s`}>
  <img src=${BILLS[pic]} alt="" draggable="false" /></span>`;
// his eyelids, over his eyes, in the picture's pixels (1232 x 998) at 520 wide
const LIDS = [["left", 128.3, 135.1, 46, 43.9], ["right", 194.6, 114.8, 43.9, 45.6]];

/** the fox with his sack in its box (x, y, w, h), drawn inside as 520 wide (his picture keeps its own shape there); alt: what the
    picture says, or nothing (inside a button that says it); still: he only blinks */
export function FoxSack({ x = 0, y = 0, w = 520, h = 416, still = false, alt = "" }) {
  const ph = (h * 520) / w;   // the picture's height at 520 wide
  return html`<span class=${"f fo-fox" + (still ? " still" : "")} style=${at(x, y, w, h)}><span class="fo-fox-in">
    ${TOSS.filter((b) => b[5] !== "fly").map(Bill)}
    <img class="f" style=${at(0, 0, 520, ph.toFixed(1))} src="assets/trove/fox-sack.webp" alt=${alt} draggable="false" />
    ${LIDS.map(([side, lx, ly, lw, lh]) => html`<img class="f fo-lid" style=${at(lx, ly, lw, lh)} src=${`assets/trove/fox-lid-${side}.webp`} alt="" draggable="false" />`)}
    ${TOSS.filter((b) => b[5] === "fly").map(Bill)}
  </span></span>`;
}

/* ---------- arriving ---------- */

/** how many times the screen ref is on has come into view (its layer in place, after the launch splash): the event's prize waves each
    time. on: false, never (0) */
export function useArrivals(ref, on = true) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on || reducedMotion()) return;
    const layer = ref.current && ref.current.closest(".layer");
    if (!layer) { setN(1); return; }
    let was = false, t = 0;
    const look = () => { const now = layer.classList.contains("on"); if (now && !was) setN((k) => k + 1); was = now; };
    const mo = new MutationObserver(look);
    mo.observe(layer, { attributes: true, attributeFilter: ["class"] });
    t = setTimeout(look, 1200);   // the first time, once the launch splash (or the screen's slide) has gone
    return () => { mo.disconnect(); clearTimeout(t); };
  }, [on]);
  return on ? n : 0;
}
