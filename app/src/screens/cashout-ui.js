/* What the cash-out looks like on the real Home (the logic is core/cashout.js): the sheet over the dimmed Home, in each of its states, the
   History in it, and the sheet that says the money is on its way. It is the first cash out's sheet, Figma "First cash out/Sheet"
   (FirstCashSheet in screens/first-cash-ui.js, its look in app/first-cash.css), as the Figma page "Home - Cash out" shows it in every state:
   this file says which State and properties each moment of the run is. What it says is not written here: it is FLOW
   (design-system/cashout-flow.json). */
import { html, useState, useEffect, useRef } from "../../vendor/htm-preact.js";
import { cashout, clock, mode, sheetOf, waitLeft } from "../core/cashout.js";
import { fmt } from "../core/format.js";
import { FLOW } from "../core/cashout-flow.js";
import { become } from "../core/player.js";
import { debug } from "../core/debug.js";
import { hm, useRemaining } from "../core/clock.js";
import { useStore } from "../core/store.js";
import { FirstCashSheet, useLinger, whole } from "./first-cash-ui.js";

// the state, redrawn on every change
export function useCashout() {
  useStore(cashout);
  return cashout.state;
}

// a clock that redraws once a second while it is on screen
function useNow(on) {
  const [now, set] = useState(Date.now);
  useEffect(() => { if (!on) return; set(Date.now()); const t = setInterval(() => set(Date.now()), 1000); return () => clearInterval(t); }, [on]);
  return now;
}

/** the sheet's State and properties (FirstCashSheet's props) for where the run is:
      earned        Well done: Cashout, the History pill, Keep playing
      limit         the same, the line about the coins turned into the cap's red one (Info off, Limit on)
      cashing out   the same, Cashing out… spinning (Spinner); the rest does not answer
      success       Well done as Cash out successful: Done, no History pill, no Keep playing; paid, so the light bursts behind the amount
      empty         Oh no without the bar (Progress off, Play more on): Back to Home
      locked        Oh no with the bar to the first cash out's minimum and what is left (core/first-cash.js's player)
      pending       Please wait, the clock (Wait): the Home's Converts in, to the second
      history       History, the payout just made on top (today), Back
    time: the info line's, the Home's Converts in by the minute; now: the clock's second */
export function sheetProps(s, time, now = Date.now()) {
  const close = () => cashout.close();
  if (s.view === "history") return { state: "History", today: s.paid ? fmt.cash(s.paid) : null, onAction: () => cashout.back(), onClose: () => cashout.back() };
  if (s.view === "success") {
    const W = FLOW.sheets.success;
    return { state: "Well done", cash: fmt.cash(s.paid || 0), time, eyebrow: W.eyebrow, sub: W.sub, action: W.primary, history: false, keep: false, paid: true,
      onAction: () => cashout.done(), onClose: () => cashout.done() };
  }
  const m = mode(s);
  if (m === "pending") return { state: "Please wait", wait: clock(waitLeft(s, now)), time, onAction: close, onClose: close };
  if (m === "empty") return { state: "Oh no", cash: fmt.cash(s.balance), time, progress: false, playMore: true, onAction: close, onClose: close };
  if (m === "locked") return { state: "Oh no", cash: fmt.cash(s.balance), done: s.balance / s.min, goal: whole(s.min), left: fmt.cash(Math.max(0, s.min - s.balance)),
    time, onAction: close, onClose: close };
  const W = FLOW.sheets.earned;
  return { state: "Well done", cash: fmt.cash(s.balance), time, eyebrow: W.eyebrow, sub: W.sub, action: s.cashing ? FLOW.cashing : W.primary,
    spinner: s.cashing, info: m !== "limit", limit: m === "limit", history: sheetOf(s).history,
    onAction: () => cashout.cashOut(), onHistory: () => cashout.history(), onClose: close };
}

/* ---------- the layer over the Home ---------- */
export function CashoutLayer() {
  const s = useCashout();
  const convert = useRemaining("convert", 60);   // "3h 45m" in the info line follows the Home's Converts in, by the minute
  const now = useNow(!!s.view && mode(s) === "pending");   // the converting clock, every second: the same countdown
  const [open, live] = useLinger(s.view ? s.id : null, 450);   // it slides out as it came in
  const last = useRef(null);
  if (s.view) last.current = sheetProps(s, hm(convert), now);   // going, it keeps what it said
  useEffect(() => {
    if (!s.view) return;
    const key = (e) => { if (e.key === "Escape") { if (s.view === "history") cashout.back(); else if (s.view === "success") cashout.done(); else cashout.close(); } };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [s.view]);
  if (!open || !last.current) return null;
  return html`<div class="ob-layer cx-layer"><${FirstCashSheet} ...${last.current} live=${live} /></div>`;
}

/* ---------- Play on the website: what a player taps next ----------
   The web-app page (tools/src/webapp.html, through core/embed.js) plays the cash-out by itself, tapping these with its finger marker: Cash
   out on the Home; on the sheet, a look at the History (where it has one) and Back, then Cashout and, when the money is on its way, Done;
   with nothing to cash out, Back to Home. null: wait (the sheet sliding in, the payout spinning). "done" once it is back on the Home. A
   fresh one for every run. */
function cashoutStory() {
  const q = (sel) => document.querySelector(sel), go = () => q(".cx-layer .fc-sheet-wrap.on .fc-sheet-go");
  let opened = false, looked = false;
  return () => {
    const s = cashout.state;
    if (s.cashing) return null;
    if (!s.view) {
      if (opened) return "done";
      const b = q('[data-home="cash"]'); if (b) opened = true;
      return b;
    }
    if (s.view !== "history" && s.view !== "success" && sheetOf(s).history && !looked) {
      const h = q(".cx-layer .fc-sheet-wrap.on .fc-history"); if (h) looked = true; return h;
    }
    return go();   // Back, Done, Cashout or Back to Home
  };
}

/* ---------- around the screens: the debug dashboard and the website's web-app page ----------
   The "Cash out" group in the debug dashboard (core/debug.js) starts any of the flow's scenarios, each on the Home with its balance. What it
   returns is how the web-app page runs it (core/embed.js): on the Home of a player of a week (become() in core/player.js), and the story
   above. main.js calls it once. */
export function cashoutFeature(nav) {
  const group = () => debug.set("cashout", { title: "Cash out", scope: ["/"], items: Object.entries(FLOW.scenarios).map(([id, sc]) => ({
    label: sc.name, pick: cashout.state.scenario === id, run: () => { cashout.start(id); nav.home(); } })) });
  group();
  cashout.subscribe(group);
  return { id: "cashout", name: "Cash out", machine: cashout, scenario: () => cashout.state.scenario,
    setup: () => become("week"), story: cashoutStory };
}
