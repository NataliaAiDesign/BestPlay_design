/* What the onboarding looks like on the real Home (the logic is core/onboarding.js), as the Figma page "Home - First cash out current"
   draws it. Its card is CashCard in screens/first-cash-ui.js (Get your first $5, its tasks in sets of three, then Mission complete); here
   is the layer over the Home (OnboardingLayer): the tour of the Home's head first (TourCoach: the coins, the coins turning into cash,
   Double Your Coins, each lit with its line), the coach on the card (CashCoach: the card lit, then the first and the second task lit with
   their line and the hand; a tap anywhere goes on), the welcome reward (CashPopup's Welcome, screens/first-cash-ui.js), the coach on the
   first cash out's bar after it (BarCoach), Congrats with the card's $5 once Mission complete is claimed (CashPopup's Collected), and the waits for the App Store (or the game, when an earlier task opened it) and a video. The bar itself and its popups are
   screens/first-cash-ui.js.

   Everything is in the Home's own system (home.css): Figma pixels times --u, placed with the numbers Figma gives, the type scale and the
   colours of the shared palette (--p-..., as in Figma). What they say is FLOW.cash (design-system/onboarding-flow.json); this file is how
   it looks. */
import { html, useState, useEffect, useLayoutEffect } from "../../vendor/htm-preact.js";
import { onboarding, hooks, payOf, cardCash } from "../core/onboarding.js";
import { fmt, fill } from "../core/format.js";
import { FLOW } from "../core/onboarding-flow.js";
import { hm, useRemaining } from "../core/clock.js";
import { press, Fragment, useCount } from "../ui/kit.js";
import { reducedMotion } from "../core/platform.js";
import { rectOf, BILLS } from "../ui/fly.js";
import { WaitLine, CoachLine, Hand, Dim, NextLine } from "../ui/onboarding-parts.js";
import { CashPopup } from "./first-cash-ui.js";
import { useStore } from "../core/store.js";

hooks.rect = rectOf;

export function useOnboarding() {
  useStore(onboarding);
  return onboarding.state;
}

/* ---------- the layer over the Home: the dim and its lines, the welcome reward, the waits ---------- */
export function OnboardingLayer({ scroller }) {
  const s = useOnboarding();
  if (!s) return null;
  return html`<div class="ob-layer">
    ${(s.step === "intro" || s.step === "coach") && html`<${CashCoach} s=${s} scroller=${scroller} key=${s.step + s.t} />`}
    ${s.step === "tour" && html`<${TourCoach} s=${s} scroller=${scroller} key=${"tour" + s.tour} />`}
    ${s.step === "bar" && html`<${BarCoach} scroller=${scroller} />`}
    <${PopupHost} s=${s} />
    ${s.wait && html`<${Wait} s=${s} />`}
  </div>`;
}

/* where the place to light is, in the Home's Figma pixels (and its button: bx, by, bw, bh), once the Home has scrolled it to the middle of
   the screen (as far as the page goes). A part of the head (the coins, the pill, Double Your Coins, the bar) stays at the top as the page
   scrolls and folds with it, so for those the page goes back to its top, the head whole. The coach lines need not be where the place rests
   on the Home: in the middle, the line above it and the hand under it have room. It is measured once the page has stopped (the head has
   folded or opened with it); while it is lit the page does not scroll. */
function useLit(sel, scroller, deps) {
  const [g, setG] = useState(null);
  useLayoutEffect(() => {
    let dead = false, t = 0;
    const sc = scroller && scroller.current, el = () => document.querySelector(sel);
    const place = () => {
      const root = document.querySelector(".screen.home"), c = el(), b = c && document.querySelector('[data-coach="go"]');
      if (dead || !root || !c) return;
      const R = root.getBoundingClientRect(), u = R.width / 1074, r = c.getBoundingClientRect(), br = b && b.getBoundingClientRect();
      setG({ x: (r.left - R.left) / u, y: (r.top - R.top) / u, w: r.width / u, h: r.height / u, H: R.height / u,
        bx: br ? (br.left - R.left) / u : 0, by: br ? (br.top - R.top) / u : 0, bw: br ? br.width / u : 0, bh: br ? br.height / u : 0 });
    };
    const c = el(), root = document.querySelector(".screen.home");
    let top = sc ? sc.scrollTop : 0;
    if (sc && c && root) {
      const r = c.getBoundingClientRect(), R = root.getBoundingClientRect();
      top = c.closest(".hc-head") ? 0
        : Math.max(0, Math.min(sc.scrollHeight - sc.clientHeight, sc.scrollTop + (r.top + r.bottom) / 2 - (R.top + R.bottom) / 2));
      if (Math.abs(top - sc.scrollTop) > 2) sc.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
      sc.style.overflowY = "hidden";   // what is lit must not move
    }
    // measure once the page is where it goes (a smooth scroll takes a moment; at most a second), two frames on, for the head's fold
    const t0 = Date.now();
    const settle = () => {
      if (dead) return;
      if (sc && Math.abs(sc.scrollTop - top) > 1 && Date.now() - t0 < 1000) { t = setTimeout(settle, 50); return; }
      requestAnimationFrame(() => requestAnimationFrame(place));
    };
    t = setTimeout(settle, 40);
    addEventListener("resize", place);
    return () => { dead = true; clearTimeout(t); removeEventListener("resize", place); if (sc) sc.style.overflowY = ""; };
  }, deps);
  return g;
}

/** the coach on the card (Figma "Home - First cash out current", the frames "I2 · First task"): first the card lit (step
    intro), then the task the run is on lit, its line above it (the first and the second task have one) and the hand on its button (step
    coach). Tap to go NEXT at the foot: a tap anywhere goes on (the card: to the first task; a task: as its button would) */
function CashCoach({ s, scroller }) {
  const intro = s.step === "intro", g = useLit(intro ? '[data-ob="card"]' : '[data-ob="lit"]', scroller, [s.t, s.step]);
  if (!g) return null;
  const go = () => (intro ? onboarding.introNext() : onboarding.pressTask()), line = !intro && FLOW.cash.card.lines[s.t];
  return html`<${TapNext} H=${g.H} onTap=${go}>
    <${Dim} x=${g.x} y=${g.y} w=${g.w} h=${g.h} H=${g.H} r=${intro ? null : 32} />
    ${line && html`<${CoachLine} key=${line} line=${line} top=${g.y - 40} />`}
    ${!intro && html`<${Hand} x=${g.bx + g.bw / 2 - 36} y=${g.by + g.bh * 0.62} />`}
  </${TapNext}>`;
}

/** the coach's steps: over the whole screen, Tap to go NEXT at the foot (H: the screen's height, in the Home's Figma pixels), and a
    tap anywhere, Enter or Space goes on (onTap) */
const TapNext = ({ H, onTap, children }) => html`<div class="ob-tap" role="button" tabindex="0" aria-label=${FLOW.cash.next} onClick=${press(onTap)}
    onKeyDown=${(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onTap(); } }}>
  ${children}
  <${NextLine} y=${H - 330} line=${FLOW.cash.next} />
</div>`;

/** the tour of the Home's head, before the card (Figma "Home - First cash out current", the section Tutorial,
    frames 1 to 3): the coins lit, the hand on them (Collect Game Coins!); the pill and Cash out lit, the pill in gold, coins flying into it and
    bills out of it to Cash out, the hand on Cash out (In {time} your coins will turn into MONEY); Double Your Coins lit (Reach your
    Target!). The line under what is lit, Tap to go NEXT at the foot; a tap anywhere goes on (tourNext), the last to the card lit. line: its
    foot under what is lit, hand: the hand's top left from it, in Figma pixels as the frames have them */
const TOUR = [
  { sel: '[data-coach="coins"]', line: 590, hand: [123, 136] },
  { sel: '[data-coach="money"]', line: 695, hand: [294, 138] },
  { sel: '[data-coach="double"]', line: 207 },
];
function TourCoach({ s, scroller }) {
  const T = TOUR[Math.min(s.tour, TOUR.length - 1)], g = useLit(T.sel, scroller, [s.tour]), left = useRemaining("convert", 60);
  // a step whose place is not on the Home is skipped, so the tour never stalls with nothing lit to tap on
  useEffect(() => { if (!document.querySelector(T.sel)) onboarding.tourNext(); }, [s.tour]);
  if (!g) return null;
  const line = fill(FLOW.cash.tour.lines[s.tour], { time: hm(left) });
  return html`<${TapNext} H=${g.H} onTap=${() => onboarding.tourNext()}>
    <${Dim} x=${g.x} y=${g.y} w=${g.w} h=${g.h} H=${g.H} />
    ${s.tour === 1 && html`<${CoinsToCash} key=${g.x + "," + g.y + "," + g.w} />`}
    <${CoachLine} line=${line} tour top=${g.y + g.h + T.line} />
    ${T.hand && html`<${Hand} x=${g.x + T.hand[0]} y=${g.y + T.hand[1]} />`}
  </${TapNext}>`;
}

// the middle of a part of the Home, in the Home's Figma pixels (as useLit measures)
function middle(sel) {
  const root = document.querySelector(".screen.home"), el = document.querySelector(sel);
  if (!root || !el) return null;
  const R = root.getBoundingClientRect(), u = R.width / 1074, r = el.getBoundingClientRect();
  return { x: (r.left + r.width / 2 - R.left) / u, y: (r.top + r.height / 2 - R.top) / u };
}

/** the coins turning into cash, over and over (the tour's second part): two coins arc from the balance's coin into the pill, three bills
    out of it to Cash out (Figma "First cash out/Coins to cash", in the frame "Tutorial · 2 Your coins turn into money"). Measured as it is drawn: TourCoach
    draws it anew (its key) when the screen changes size */
function CoinsToCash() {
  const coin = middle('[data-fly="balance"]'), pill = middle('[data-coach="convert"]'), cash = middle('[data-home="cash"]');
  if (!coin || !pill || !cash) return null;
  const arc = (from, to, delay, src, w) => html`<img class="ob-arc" src=${src} alt="" style=${`left:calc(${from.x - w / 2} * var(--u));top:calc(${from.y - w / 2} * var(--u));width:calc(${w} * var(--u));--dx:${to.x - from.x};--dy:${to.y - from.y};animation-delay:${delay}s`} />`;
  return html`<${Fragment}>
    ${[0, 0.35].map((d) => arc(coin, pill, d, "assets/tasks/coin.svg", 64))}
    ${[1, 1.3, 1.6].map((d, i) => arc(pill, cash, d, BILLS[i % BILLS.length], 96))}
  </${Fragment}>`;
}

/** the coach step on the first cash out's bar (under the top card, screens/first-cash-ui.js), after the welcome reward:
    the Home back at its top, the dim with the bar lit, the line under it and Tap to go NEXT at the foot; a tap anywhere goes on (to the
    ask for notifications) */
function BarCoach({ scroller }) {
  const g = useLit('[data-fc="row"]', scroller, []);
  if (!g) return null;
  return html`<${TapNext} H=${g.H} onTap=${() => onboarding.barNext()}>
    <${Dim} x=${g.x} y=${g.y} w=${g.w} h=${g.h} H=${g.H} />
    <${CoachLine} line=${FLOW.cash.coach} top=${g.y + g.h + 330} />
  </${TapNext}>`;
}

/* ---------- the welcome reward ---------- */
// a popup stays a moment after it is done with, so it fades out
function PopupHost({ s }) {
  const [last, setLast] = useState(null);
  useEffect(() => {
    if (s.popup) { setLast(s.popup); return; }
    const t = setTimeout(() => setLast(null), 300);
    return () => clearTimeout(t);
  }, [s.popup]);
  const kind = s.popup || last;
  return kind === "reward" ? html`<${CashReward} s=${s} live=${!!s.popup} />` : kind === "collected" ? html`<${CashCollected} live=${!!s.popup} />` : null;
}

// the welcome reward: the cash popup's Welcome (screens/first-cash-ui.js), +$0.50 counting up; its bills fly to the bars
function CashReward({ s, live }) {
  const n = useCount(payOf(0), { ms: 800, from: 0 });
  return html`<${CashPopup} kind="Welcome" amount=${"+" + fmt.cash(n)} live=${live} off=${s.busy || !live} ad=${onboarding.videoReady}
    fly="reward" onAction=${() => onboarding.rewardOk()} />`;
}

// Congrats once Mission complete is claimed and the card has gone: the cash popup as at $10, the card's $5 counting up; Keep Playing
// or a tap off the card goes back to the Home
function CashCollected({ live }) {
  const n = useCount(cardCash(null).total, { ms: 800, from: 0 });
  return html`<${CashPopup} kind="Collected" amount=${fmt.cash(n)} live=${live} off=${!live}
    onAction=${() => onboarding.collectedOk()} onContinue=${() => onboarding.collectedOk()} />`;
}

// a popup is h Figma pixels tall: on a screen shorter than that (and a margin) it is drawn smaller, whole (the first cash out's popups too)
export function useFit(h) {
  const [k, setK] = useState(1);
  useLayoutEffect(() => {
    const f = () => { const r = document.querySelector(".screen.home"); if (!r) return; const R = r.getBoundingClientRect(); setK(Math.min(1, (R.height / (R.width / 1074) - 120) / h)); };
    f(); addEventListener("resize", f);
    return () => removeEventListener("resize", f);
  }, [h]);
  return k;
}
// true from the frame after it is drawn, so it comes in with its transition
export function useShown() {
  const [on, setOn] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => requestAnimationFrame(() => setOn(true))); return () => cancelAnimationFrame(r); }, []);
  return on;
}

/* ---------- the waits: the game opening in the App Store, a rewarded video (a line over the dim) ---------- */
function Wait({ s }) {
  const G = FLOW.cash.card.games, game = G[s.t], had = G.slice(0, s.t).includes(game);   // a game an earlier task opened: the game itself
  return html`<${WaitLine} line=${s.wait === "store" ? fill(had ? FLOW.open : FLOW.store, { game: game || "" }) : FLOW.video.title} />`;
}

/* ---------- Play on the website: what a player taps next ----------
   The web-app page (tools/src/webapp.html, through core/embed.js) plays the first cash out (screens/first-cash-ui.js), which asks this
   what to tap in the onboarding: a tap anywhere on the tour and the coach, Go! and Claim! on the card, Claim Now! on the welcome reward,
   Keep Playing on Congrats with the card's $5. null: wait (bills flying, a video, the App Store, a task coming in). "done" once the card
   is gone and its Congrats put away. A fresh one for every run. */
export function onboardingStory() {
  const q = (sel) => document.querySelector(sel);
  return () => {
    const s = onboarding.state;
    if (!s) return "done";
    if (s.busy || s.wait || s.flying) return null;
    if (s.step) return q(".ob-tap");
    if (s.popup) return q(".ob-pop.on .ob-btn:not(:disabled)");
    if (!s.card) return "done";
    return q(".fc-ccard .ob-btn:not(:disabled)");
  };
}
