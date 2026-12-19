/* The app's motion pieces (app/motion.css): the helpers that play them, by the names a designer asks for. The Storybook draws each one
   (Motion/…) and lists every animation of the app (Foundations/Motion). Brought over from the team's BestPlay mockup kit and made the
   app's own; the screens play them at the moments they are for (Foundations/Motion, Where they are). With reduced motion nothing
   moves: the end of an effect shows at once, and a promise is kept at once.

     play(el, name)                    plays a one-shot effect on an element, or plays it again from the start: "land", "bar-glow", "spin",
                                       "unroll", "unroll-back", "edge", "stretch", "grow", "shrink", "clear" (the class mo-<name>). A
                                       promise kept when it has played. Bob and Highlight loop: their classes are mo-bob, mo-highlight (mo-highlight mo-shine on a blue button).
     useUp(value, name)                a ref: the element plays the effect each time value goes up, never when it first shows (Bar glow
                                       on a bar's Track as its fill steps forward: useUp(done), the default; Land on a figure)
     growFrom(el, from)                Grow from: el (a card) grows out of the element it comes from
     shrinkInto(el, to)                Shrink into: el (a popup) closes by shrinking into where its reward went
     gain(at, text)                    Gain: "+N" floats up from at and fades
     gain(figure, text, { into: true })  Gain into a figure: "+N" pops beside it, slides into it (the promise is kept then: change the
                                       figure, a Roll rolls it), and the figure lands where it is (Land)
     gain(figure, text, { into: true, below: pill })  the same from below: a big "+N" (Baloo 72) pops up under the pill or chip the
                                       figure is in and flies up into the figure; { emerald: true }, any way, for emeralds (green)
     burst(from, to, u)                Reward burst's light, which flyTo(..., { burst: true }) in fly.js plays: a flash where the flight
                                       starts and sparks on the way; landed(k, n) a spark where each lands and, for the last, a glow
     <Burst x=… y=…>                   Reward burst in place, for a reward that shows where it is rather than flies (You won!'s sack):
                                       the flash and the sparks round it, drawn in its card, behind what comes after it
     <Roll value=…>                    Roll: a figure or a word rolls up to its next one
     <Swap at=… axis="x">…</Swap>      Swap: one of its children at a time, the next sliding in as the last slides out (axis "y": Roll's way)
     <LetterWave text=… from=… run=…>  Letter wave: each letter hops once, in turn, from the start or from the middle; a new run plays it again
     <Confetti n=… spread=… delay=…>  Confetti: a shower of paper falls from the top of what it is in (a popup's layer), tumbling and
                                       catching the light, once (You won!); a new run plays it again
*/
import { html, useRef, useEffect } from "../../vendor/htm-preact.js";
import { reducedMotion } from "../core/platform.js";

/* ---------- playing an effect ---------- */

const done = () => Promise.resolve();

/** the animations of motion.css running on el (and on its ::before and ::after): mo-… */
const own = (el) => el.getAnimations({ subtree: true }).filter((a) => a.effect && a.effect.target === el && String(a.animationName || "").startsWith("mo-"));

export function play(el, name) {
  if (!el) return done();
  const back = name === "unroll-back";
  el.classList.add("mo-" + (back ? "unroll" : name));
  if (name.startsWith("unroll")) el.classList.toggle("mo-back", back);
  if (reducedMotion()) return done();
  // started again from the beginning: no class taken off and put back, so no layout is forced
  const anims = own(el);
  for (const a of anims) { a.cancel(); a.play(); }
  return Promise.all(anims.filter((a) => a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))).then(() => {});
}

/** a ref for an element that plays an effect each time value goes up (not when it first shows, nor when it goes down) */
export function useUp(value, name = "bar-glow") {
  const ref = useRef(null), was = useRef(value);
  useEffect(() => {
    if (value > was.current && ref.current) play(ref.current, name);
    was.current = value;
  }, [value]);
  return ref;
}

/* ---------- where things are ---------- */

/** an element (or a selector), or a rect { x, y, w, h }, as a rect on the page */
function rect(at) {
  if (!at) return null;
  if (typeof at === "object" && "w" in at) return at;
  const e = typeof at === "string" ? document.querySelector(at) : at;
  if (!e) return null;
  const b = e.getBoundingClientRect();
  return { x: b.left, y: b.top, w: b.width, h: b.height };
}
const mid = (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
const overlay = () => document.getElementById("overlay");
/** one Figma pixel, in CSS pixels, on the screen at is on (the Home's 1074 across); the overlay's width, at most 560, otherwise */
function unitOf(at) {
  const s = at && at.closest && at.closest(".screen"), o = overlay();
  const w = s ? s.getBoundingClientRect().width : Math.min(o ? o.getBoundingClientRect().width : 393, 560);
  return w / 1074;
}
/** a light or a word over everything, in #overlay, at a point of the page; a light takes itself away once played */
function put(cls, p, u, style = "") {
  const o = overlay(), h = o.getBoundingClientRect(), word = cls === "mo-gain", e = document.createElement(word ? "span" : "i");
  e.className = cls;
  e.setAttribute("aria-hidden", "true");
  e.style.cssText = `left:${p.x - h.left}px;top:${p.y - h.top}px;--u:${u}px;${style}`;
  if (!word) e.addEventListener("animationend", () => e.remove(), { once: true });
  return e;
}

/* ---------- Grow from, Shrink into ---------- */

/** the element's transform-origin on the middle of another, for as long as the effect plays */
function towards(el, other, name) {
  // a card that grew and now shrinks (or the other way round) plays the one asked for, not the one it played last
  el.classList.remove(name === "grow" ? "mo-shrink" : "mo-grow");
  const a = rect(el), b = rect(other);
  if (!a || !b) return play(el, name);
  const was = el.style.transformOrigin, p = mid(b);
  el.style.transformOrigin = `${p.x - a.x}px ${p.y - a.y}px`;
  return play(el, name).then(() => { el.style.transformOrigin = was; });
}
export const growFrom = (el, from) => towards(el, from, "grow");
export const shrinkInto = (el, to) => towards(el, to, "shrink");

/* ---------- Gain ---------- */

export function gain(at, text, { into = false, below = null, emerald = false } = {}) {
  const r = rect(at), o = overlay();
  if (!r || !o || reducedMotion()) return done();
  const u = unitOf(at);
  if (!into) {
    const g = put("mo-gain", { x: r.x + r.w / 2, y: r.y }, u);
    g.classList.add("mo-float");
    if (emerald) g.classList.add("mo-emerald");
    g.textContent = text;
    o.appendChild(g);
    return new Promise((res) => g.addEventListener("animationend", () => { g.remove(); res(); }, { once: true }));
  }
  // beside the figure, its size, then into it; or, below a pill, big under it, then up into the figure
  const gap = 14 * u, b = below && rect(below), top = b && b.y + b.h + 12 * u;
  const g = b
    ? put("mo-gain", { x: r.x + r.w / 2, y: top }, u)
    : put("mo-gain", { x: r.x + r.w + gap, y: r.y + r.h / 2 }, u, `font-size:${getComputedStyle(at).fontSize}`);
  g.classList.add("mo-merge");
  if (b) g.classList.add("mo-below");
  if (emerald) g.classList.add("mo-emerald");
  g.textContent = text;
  o.appendChild(g);
  // from below: from its own middle (where it sits, not where its pop-in starts) to the figure's
  if (b) g.style.setProperty("--mo-y1", `${r.y + r.h / 2 - (top + g.offsetHeight / 2)}px`);
  else g.style.setProperty("--mo-x1", `${-(gap + g.getBoundingClientRect().width / 2 + r.w / 2)}px`);
  return new Promise((res) => {
    g.addEventListener("animationend", () => setTimeout(() => {
      g.classList.replace("mo-merge", "mo-into");
      g.addEventListener("animationend", () => {
        g.remove();
        at.classList.add("mo-here");
        play(at, "land");
        res();
      }, { once: true });
    }, 350), { once: true });
  });
}

/* ---------- Reward burst ---------- */

/** the light round a flight from one point of the page to another; u: a Figma pixel there. Returns landed(k, n), for each landing. */
export function burst(from, to, u) {
  const o = overlay();
  if (!o || reducedMotion()) return () => {};
  const bits = document.createDocumentFragment(), r = () => Math.random();
  bits.appendChild(put("mo-fx mo-flash", from, u, "--d:780"));
  // twelve sparks along the way, each lighting at its own moment
  for (let i = 0; i < 12; i++) {
    const t = r(), p = { x: from.x + (to.x - from.x) * t + (r() - .5) * 420 * u, y: from.y + (to.y - from.y) * t + (r() - .5) * 360 * u };
    bits.appendChild(put("mo-fx mo-spark", p, u, `animation-duration:${450 + r() * 350}ms;animation-delay:${r() * 1300}ms`));
  }
  o.appendChild(bits);
  return (k, n) => {
    o.appendChild(put("mo-fx mo-spark", { x: to.x + (r() - .5) * 48 * u, y: to.y + (r() - .5) * 48 * u }, u, "animation-duration:380ms"));
    if (k === n) o.appendChild(put("mo-fx mo-flash", to, u, "--d:210;--mo-s0:.3;--mo-s1:1;--mo-s2:1.7;animation-duration:600ms"));
  };
}

/** Reward burst in place: for a reward that shows where it is rather than flies (You won!'s sack of money), the same light drawn
    in its card, behind what comes after it (so the reward stays clear): the flash, d across, at x, y (Figma pixels of what it is in), and
    twelve sparks round it, on a ring w by h, each lighting at its own moment, from delay (in seconds). Plays once, when it shows;
    nothing with reduced motion */
export function Burst({ x, y, d = 780, w = 760, h = 640, delay = 0 }) {
  const bits = useRef(null);
  if (!bits.current) {
    const r = Math.random;
    bits.current = Array.from({ length: 12 }, (_, i) => {
      const a = (i + r() * .8) * Math.PI / 6, k = .6 + r() * .4;
      return [Math.cos(a) * k * w / 2, Math.sin(a) * k * h / 2, 18 + r() * 12, 450 + r() * 350, r() * 1300];
    });
  }
  return html`<span class="mo-burst" style=${`--x:${x};--y:${y}`} aria-hidden="true">
    <i class="mo-fx mo-flash" style=${`--d:${d};animation-delay:${delay}s`}></i>
    ${bits.current.map(([dx, dy, s, ms, t]) => html`<i class="mo-fx mo-spark"
      style=${`--d:${s.toFixed(0)};left:calc(${dx.toFixed(0)} * var(--u));top:calc(${dy.toFixed(0)} * var(--u));animation-duration:${ms.toFixed(0)}ms;animation-delay:${(delay * 1000 + t).toFixed(0)}ms`}></i>`)}
  </span>`;
}

/* ---------- Swap, Roll, Letter wave ---------- */

export function Swap({ at = 0, axis = "x", class: cls = "", children }) {
  const kids = [].concat(children), s = useRef(null);
  if (!s.current) s.current = { at, last: null };
  else if (s.current.at !== at) s.current = { at, last: s.current.at };
  const { last } = s.current, moving = last != null && !reducedMotion();
  return html`<span class=${`mo-swap mo-${axis}${cls ? " " + cls : ""}`}>${kids.map((k, i) => html`<span key=${i}
    class=${i === at ? (moving ? "mo-enter" : "mo-on") : i === last && moving ? "mo-leave" : "mo-off"} aria-hidden=${i === at ? null : "true"}>${k}</span>`)}</span>`;
}

export function Roll({ value, class: cls = "" }) {
  const s = useRef(null);
  if (!s.current) s.current = { slots: [value, ""], at: 0 };
  const c = s.current;
  if (c.slots[c.at] !== value) { c.at = 1 - c.at; c.slots[c.at] = value; }
  return html`<${Swap} at=${c.at} axis="y" class=${"mo-roll" + (cls ? " " + cls : "")}>${c.slots[0]}${c.slots[1]}<//>`;
}

/** from: "start" (left to right, as a light passing over it) or "middle" (out from the middle); step: ms from one letter to the next */
export function LetterWave({ text = "", from = "start", step = 35, run = 0, class: cls = "" }) {
  const n = [...text.replace(/\s+/g, "")].length, half = (n - 1) / 2;
  let i = 0;
  const words = text.split(/(\s+)/).map((w) => /^\s+$/.test(w) ? w : html`<span class="mo-word">${[...w].map((ch) => {
    const d = Math.round((from === "middle" ? Math.abs(i - half) : i) * step);
    i++;
    return html`<span class="mo-ch" style=${`--d:${d}`}>${ch}</span>`;
  })}</span>`);
  return html`<span key=${run} class=${"mo-wave" + (cls ? " " + cls : "")}><span class="mo-sr">${text}</span><span aria-hidden="true">${words}</span></span>`;
}

/* ---------- Confetti ---------- */

// the scraps' colours, from the palette: the event's golds and greens, with a little pink, cyan and white
const PAPER = ["--p-yellow-100", "--p-yellow-200", "--p-green-50", "--p-green-100", "--p-green-150", "--p-yellow-50", "--p-pink-250", "--p-cyan-150", "--p-white"];
// what the scraps are, in Figma pixels: a rectangle (most), a ribbon, a dot
const SHAPES = [["rect", 44, 62, 22, 32, 6], ["ribbon", 15, 20, 60, 82, 2], ["dot", 24, 32, 0, 0, 2]];

/** Confetti: a shower of paper from the top of what it is in (a popup's layer: over the dim and the card), once: n scraps, starting over
    spread seconds from delay (more at first), each falling 2.6 to 4.2 s, swinging and turning over as it falls (mo-shower, mo-flutter in
    motion.css). The same shower each time for the same seed; a new run plays it again. Nothing to press; none with reduced motion */
export function Confetti({ n = 100, spread = 2.6, delay = 0, seed = 7, run = 0 }) {
  const bits = useRef(null);
  if (!bits.current || bits.current.key !== `${n},${spread},${delay},${seed}`) {
    let a = seed >>> 0;
    const r = () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const weights = SHAPES.reduce((s, x) => s + x[5], 0);
    const list = Array.from({ length: n }, (_, i) => {
      let k = r() * weights, shape = SHAPES[0];
      for (const s of SHAPES) { if ((k -= s[5]) < 0) { shape = s; break; } }
      const [kind, w0, w1, h0, h1] = shape, w = w0 + r() * (w1 - w0), h = kind === "dot" ? w : h0 + r() * (h1 - h0);
      const ax = [r() * 2 - 1, r() * 2 - 1, r() * .6].map((v) => v.toFixed(2)).join(",");
      return { kind, x: ((i + r()) / n) * 104 - 2, w, h, c: PAPER[Math.floor(r() * PAPER.length)], t: 2.6 + r() * 1.6, dl: delay + spread * Math.pow(r(), 1.5),
        dx: (r() * 2 - 1) * 120, sw: 14 + r() * 30, tf: .7 + r() * .9, ax, r0: Math.round(r() * 360) };
    });
    // shuffled across, so the order they fall in is not the order they lie
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i].x, list[j].x] = [list[j].x, list[i].x]; }
    bits.current = { key: `${n},${spread},${delay},${seed}`, list };
  }
  return html`<span key=${run} class="mo-confetti" aria-hidden="true">${bits.current.list.map((b) => html`<span class=${"mo-cf " + b.kind}
    style=${`--x:${b.x.toFixed(2)}%;--w:${b.w.toFixed(1)};--h:${b.h.toFixed(1)};--c:var(${b.c});--t:${b.t.toFixed(2)}s;--dl:${b.dl.toFixed(2)}s;--dx:${b.dx.toFixed(0)};--sw:${b.sw.toFixed(0)};--tf:${b.tf.toFixed(2)}s;--ax:${b.ax};--r0:${b.r0}deg`}><i></i></span>`)}</span>`;
}
