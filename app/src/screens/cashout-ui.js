/* What the cash-out looks like on the real Home (the logic is core/cashout.js), for a player of a week: the sheet over the dimmed Home and
   the History. The sheet is the one the first cash out opens too (Figma "First cash out/Sheet", FirstCashSheet in screens/first-cash-ui.js),
   as the Figma page "Home - Cash out" draws it for the cash out (its frames Well done!, Oh no! and Please wait): this file gives it the
   run's state and the flow's words. The History is its own sheet, the page's components (HistoryHeader over HistoryList, the co-* classes
   in app/cashout.css) at their 393 px size and scaled to this screen. What they say is not written here: it is FLOW
   (design-system/cashout-flow.json); this file is how it is put together. */
import { html, useState, useEffect, useLayoutEffect, useRef } from "../../vendor/htm-preact.js";
import { cashout, clock, mode, sheetOf, waitLeft } from "../core/cashout.js";
import { fmt, fill, whole } from "../core/format.js";
import { FLOW } from "../core/cashout-flow.js";
import { become } from "../core/player.js";
import { debug } from "../core/debug.js";
import { hm, useRemaining } from "../core/clock.js";
import { press } from "../ui/kit.js";
import { useStore } from "../core/store.js";
import { FirstCashSheet } from "./first-cash-ui.js";

const STATUS = { paid: "success", pending: "pending", failed: "failed" };   // the list's colour classes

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

// what is shown stays a moment after it goes, so it can slide out: [the value to draw, whether it is still on]
function useLinger(value, ms = 420) {
  const [last, setLast] = useState(value);
  useEffect(() => {
    if (value) { setLast(value); return; }
    const t = setTimeout(() => setLast(null), ms);
    return () => clearTimeout(t);
  }, [value]);
  return [value || last, !!value];
}

/* ---------- the layers over the Home: the sheet, and the History ---------- */
export function CashoutLayer() {
  const s = useCashout();
  const sheet = s.view === "sheet" || s.view === "success";
  useEffect(() => {
    if (!s.view) return;
    const key = (e) => { if (e.key === "Escape") { if (s.view === "history") cashout.back(); else if (s.view === "success") cashout.done(); else cashout.close(); } };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [s.view]);
  return html`<${SheetHost} s=${s} open=${sheet} /><${HistoryLayer} s=${s} open=${s.view === "history"} />`;
}

// the cash-out's sheet as the run says (FirstCashSheet), sliding in and out
function SheetHost({ s, open }) {
  const [run, live] = useLinger(open ? s.id : null);
  if (!run) return null;
  return html`<div class="ob-layer co-layer"><${Sheet} s=${s} live=${live} /></div>`;
}

/** The sheet in the state the run is in: earned (Well done, Cashout), at the cap (the same, the limit's message in the line's place),
    cashing (its button spinning), success (Well done in its own words, Done), empty (Oh no, Back to Home), pending (Please wait, the
    clock: the Home's Converts in), locked (the first cash out's Oh no, with its bar to the minimum). */
function Sheet({ s, live }) {
  const m = mode(s), success = s.view === "success", sh = sheetOf(s);
  const convert = useRemaining("convert", 60);   // "3h 45m" in the line follows the Home's Convert in, by the minute
  const now = useNow(m === "pending"), left = waitLeft(s, now);   // the Please wait clock, every second: the same countdown
  const state = m === "pending" ? "Please wait" : m === "empty" || m === "locked" ? "Oh no" : "Well done";
  const copy = m === "locked" ? null : { ...sh, history: FLOW.historyPill };   // locked: the first cash out's own words
  const info = sh.info && !success && fill(FLOW.info, { convert: hm(convert) });
  const pay = m === "earned" || m === "limit";
  return html`<${FirstCashSheet} state=${state} cash=${fmt.cash(success ? s.paid || 0 : s.balance)} progress=${m === "locked"}
    done=${s.min ? s.balance / s.min : 0} goal=${whole(s.min)} left=${fmt.cash(Math.max(0, s.min - s.balance))} time=${hm(convert)} clock=${clock(left)}
    copy=${copy} info=${m === "locked" ? null : info || false} history=${!!sh.history && !success} limit=${m === "limit" ? FLOW.limit : null}
    cashing=${s.cashing ? FLOW.cashing : null} live=${live}
    onAction=${success ? () => cashout.done() : pay ? () => cashout.cashOut() : () => cashout.close()}
    onKeep=${() => cashout.close()} onHistory=${() => cashout.history()} onClose=${() => (success ? cashout.done() : cashout.close())} />`;
}

// the History: its sheet at 393 px, scaled to the screen, in with a slide and out the same way
function HistoryLayer({ s, open }) {
  const ref = useRef(null);
  const [g, setG] = useState({ k: 1, h: 852 });
  const [mounted, setMounted] = useState(open), [on, setOn] = useState(false);
  useEffect(() => {
    if (open) {
      setMounted(true);
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setOn(true)));
      return () => cancelAnimationFrame(r);
    }
    setOn(false);
    const t = setTimeout(() => setMounted(false), 420);
    return () => clearTimeout(t);
  }, [open]);
  useLayoutEffect(() => {
    const host = ref.current && ref.current.parentElement;
    if (!host) return;
    const fit = () => { const r = host.getBoundingClientRect(), k = r.width / 393; setG({ k, h: r.height / k }); };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(host);
    return () => ro.disconnect();
  }, [mounted]);
  if (!mounted) return null;
  return html`<div class=${"cox" + (on ? " on" : "")} ref=${ref} style=${`--k:${g.k};transform:scale(${g.k});height:${g.h}px`}>
    <div class="cox-scrim" onClick=${() => cashout.back()}></div>
    <${SheetFrame} layer label=${FLOW.history.title}><${HistorySheet} paid=${s.paid} onBack=${() => cashout.back()} /></${SheetFrame}>
  </div>`;
}

/* ---------- Play on the website: what a player taps next ----------
   The web-app page (tools/src/webapp.html, through core/embed.js) plays the cash-out by itself, tapping these with its finger marker: Cash
   out on the Home; on the sheet, a look at the History (where it has one) and Back, then Cashout and, when the money is on its way, Done;
   with nothing to cash out, Back to Home. null: wait (the sheet sliding in, the payout spinning). "done" once it is back on the Home. A
   fresh one for every run. */
function cashoutStory() {
  const q = (sel) => document.querySelector(sel);
  let opened = false, looked = false;
  return () => {
    const s = cashout.state;
    if (s.cashing) return null;
    if (!s.view) {
      if (opened) return "done";
      const b = q('[data-home="cash"]'); if (b) opened = true;
      return b;
    }
    if (s.view === "history") return q(".cox.on .co-back");
    if (sheetOf(s).history && s.view === "sheet" && !looked) { const h = q(".co-layer .fc-sheet-wrap.on .fc-history"); if (h) looked = true; return h; }
    return q(".co-layer .fc-sheet-wrap.on .fc-sheet-go");   // Cashout, Done, or Back to Home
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

/* ---------- the History's components, as the Figma page names them (its section "5 · Components") ----------
   Each draws what it is given and knows nothing of the run, so the Storybook shows them one by one (storybook/stories/cashout/); the
   History layer above gives them the run's state. A Figma property is a prop of the same meaning. */
const nop = () => {};

/** HistoryRow: a payout, its Date and Amount (text) and its Status: paid (green), pending (grey) or failed (red) */
export function HistoryRow({ date, amount, status }) {
  return html`<div class="co-list-row" role="listitem">
    <div class="co-list-main"><span class="co-list-title">${date}</span><span class=${"co-list-meta is-" + STATUS[status]}>${FLOW.history.status[status]}</span></div>
    <span class="co-list-amount">${amount}</span>
  </div>`;
}

/** HistoryList: the payouts, newest first. paid: the amount of a payout just made (Figma's Payout just made), today's pending row on top. */
export function HistoryList({ paid = null, entries = FLOW.history.entries }) {
  const rows = (paid ? [{ date: FLOW.history.today, status: "pending", amount: paid }] : []).concat(entries);
  return html`<div class="co-list" role="list">${rows.map((r, i) => html`<${HistoryRow} key=${i} date=${r.date} amount=${fmt.cash(r.amount)} status=${r.status} />`)}</div>`;
}

/** HistoryHeader: Back on the left, the title in the middle */
export function HistoryHeader({ onBack = nop }) {
  return html`<div class="co-hh">
    <button type="button" class="co-back" onClick=${press(onBack)}>${FLOW.history.back}</button>
    <h2 class="co-hh-title">${FLOW.history.title}</h2>
  </div>`;
}

/** The History's sheet, white with its grabber, around a HistorySheet. On the Home it also has its place and its slide
    (layer: cox-sheet). */
export function SheetFrame({ label, layer = false, children }) {
  return html`<section class=${"co-sheet" + (layer ? " cox-sheet" : "")} role="dialog" aria-modal="true" aria-label=${label}>
    <div class="co-grabber" aria-hidden="true"></div>
    ${children}
  </section>`;
}

/** HistorySheet: what the sheet holds on the History, HistoryHeader over HistoryList */
export function HistorySheet({ paid = null, onBack = nop }) {
  return html`<div class="cox-body co-anim-fade">
    <${HistoryHeader} onBack=${onBack} />
    <${HistoryList} paid=${paid} />
  </div>`;
}
