/* What the first cash out looks like (the logic is core/first-cash.js), for the player of the cash onboarding: the product brief "Min
   cashout progress bar", as the Figma page "Home - First cash out current" draws it, on the Home as the app looks today
   (screens/home-current.js, the only Home for now). On that Home, in its frame's own 1080 Figma pixels (.hc-k gives them --u for it):

     - the bar under the top card (CashBar, "Current UI/First cash out bar", in CurrentCashBar), with its progress bar (CashProgress,
       "Current UI/Progress bar"): First Cash Out, the cash so far out of $10, filling with every cash gain, and the $10 in gold; at $10
       the cash on the bar, full. Pressed, the first cash out's sheet. Gone once the first cash out is made. It stays at the top with the
       head and folds with it as the page scrolls (Size Small)
     - the cash onboarding's card (CashCard, "Current UI/Cash card", with its tasks: CashTask, "Current UI/Cash task")
     - Turn on alerts under the card (AlertsBar, "Current UI/Alerts bar", in CurrentAlerts) while notifications are off

   Over the Home (FirstCashLayer): Earn more with Notifications (NotifyPopup), the phone's own ask (SystemAsk), the phone's settings opening
   when it will not ask again (WaitLine), Congrats when the first cash out is ready (CashPopup, which also draws the
   onboarding's Welcome Reward in cash), the first cash out's sheet (FirstCashSheet: Well done! from $10, Oh no! under it, in SheetHost; the
   cash out's every state draws it too, in screens/cashout-ui.js)
   and the phone's notifications sliding down over all of it (CashPush, in PushHost), only from the debug menu.

   Everything is in the Home's own system (home.css): Figma pixels times --u, placed with at(), the type scale and the shared palette. The
   popups are the onboarding's (.ob-pop: the dim, the body that fits the screen, the pop in); their own look is app/first-cash.css. The
   words and amounts are FLOW.cash (design-system/onboarding-flow.json). */
import { html, useRef, useState, useEffect, useLayoutEffect } from "../../vendor/htm-preact.js";
import { firstCash, hooks, CASH, GOAL, progressOf, toGo } from "../core/first-cash.js";
import { hooks as obHooks, onboarding, SET, SETS, setOf, payOf, rich, cardCash } from "../core/onboarding.js";
import { remaining, hm } from "../core/clock.js";
import { cashout } from "../core/cashout.js";
import { player, become, startAs } from "../core/player.js";
import { fmt, fill } from "../core/format.js";
import { debug } from "../core/debug.js";
import { useStore } from "../core/store.js";
import { press, useCount } from "../ui/kit.js";
import { reducedMotion } from "../core/platform.js";
import { useUp, Roll, Burst } from "../ui/motion.js";
import { rectOf, flyTo, BILLS } from "../ui/fly.js";
import { H, at, fold, WaitLine, VideoIcon } from "../ui/onboarding-parts.js";
import { ClockIcon } from "../ui/screen-head.js";
import { useFit, useShown, onboardingStory } from "./onboarding-ui.js";
import { FLOW as CO } from "../core/cashout-flow.js";

const FC = (f) => "assets/first-cash/" + f, HC = (f) => "assets/home-current/" + f;
/** $10 for a whole amount, $9.50 otherwise: the first cash out's minimum as people say it */
export const whole = (n) => (n % 1 ? fmt.cash(n) : "$" + n);
// the bills fly to the end of the bar's fill (scrolled out of sight, the page brings it back first: inSight in ui/fly.js), with the Reward
// burst's light round them (a flash where they set off, sparks on the way, a glow where the last lands: motion.css)
const toBar = (from, n) => flyTo(from, '[data-fc="bar"]', n, BILLS, { burst: true });
hooks.rect = rectOf;
hooks.fly = toBar;
// the onboarding's cash flies to both bars: the first cash out's ($10, under the top card) and the card's own ($5)
obHooks.flyCash = (from, n) => Promise.all([toBar(from, n), flyTo(from, '[data-fc="card-bar"]', n, BILLS)]);

export function useFirstCash() {
  useStore(firstCash);
  useStore(cashout);
  return firstCash.state;
}

/* ---------- the components, as Figma would name them ---------- */

/** the bell (Figma "First cash out/Bell"): Look Phone (the phone's blue) on the phone's ask and the notifications popup, Look White
    (look="white") on the alerts bar of the Home. It rings wherever it is drawn, as every bell of the app does (mo-bell, first-cash.css) */
export const Bell = ({ x, y, w = 84, look = "phone" }) => html`<svg class=${"f fc-bell" + (look === "white" ? " white" : "")} style=${at(x, y, w, w)} viewBox="0 0 24 24" aria-hidden="true">
  <path class="body" d="M12 2.2a1.6 1.6 0 0 1 1.6 1.6v.5a6.4 6.4 0 0 1 4.9 6.2v3.7l1.8 2.7a.9.9 0 0 1-.75 1.4H4.45a.9.9 0 0 1-.75-1.4l1.8-2.7v-3.7a6.4 6.4 0 0 1 4.9-6.2v-.5A1.6 1.6 0 0 1 12 2.2z" />
  <path class="clap" d="M9.4 19.4h5.2a2.6 2.6 0 0 1-5.2 0z" />
</svg>`;

/** what a popup pays, with the bills right after it (the cash popup's gold, the notifications popup's blue): the two in one row across
    the card, centred, so the bills keep their place by the words however wide they are (Figma: 25 after the text, 1.27 times as
    tall as the figures, centred on them; app/first-cash.css). As the popup comes in the bills drop in by the figure (Land, falling from
    above: mo-land mo-drop). cls: the amount's look; fc: its data-fc; onLanded: an animation of the bills has ended (useSettled) */
const Amount = ({ y, cls, fc, onLanded, children }) => html`<p class="t fc-amount" style=${at(59, y, 956, 176, 140)} data-fc=${fc}>
  <span class=${cls}>${children}</span><img class="fc-amount-bills mo-land mo-drop" src=${FC("bills.webp")} alt="" onAnimationEnd=${onLanded} />
</p>`;

/** a popup that pays settles before it calls for the tap: its figure counts up (shown, as it is now; cash, where it goes) and its bills
    drop in, and only once both are done does its button take Highlight. With reduced motion nothing moves, so it is settled at once.
    Returns [settled, onLanded], onLanded for Amount */
function useSettled(shown, cash) {
  const [landed, setLanded] = useState(reducedMotion());
  return [landed && shown === fmt.cash(cash), (e) => { if (e.animationName === "mo-fall") setLanded(true); }];
}

/** Earn more with Notifications (Figma "Current UI/Notifications popup", on "Home - First cash out current": Tutorial · 9 and Progress · Earn more with Notifications): the fox
    with the phone over the green and blue head of the white card, what it pays (the bills by it), why (the bulb's note), Turn on
    notifications with the phone's bell, and Get $0.50 (the phone's ask, or its settings once it was told no). No X: the dim round it is the way out (a tap off the card, onClose). Placed in a
    body 1790 Figma pixels tall, from the fox's top (the frame's y 311). cash: what it pays, in dollars (Get $0.50); its +$0.50 counts up
    from $0.00 as the popup comes in, as the welcome reward's does (CashReward in onboarding-ui.js), and the bills drop in by it as it
    gets there. Get $0.50 is blue, so its Highlight is the light running across and the little bounce (mo-shine), not the gold, and it
    starts once the figure has counted and the bills have landed (useSettled) */
export function NotifyPopup({ cash = CASH.alerts.amount, live = true, off = false, onTurnOn, onClose }) {
  const W = CASH.alerts, on = useShown(), k = useFit(1790), amount = fmt.cash(cash), figure = fmt.cash(useCount(cash, { ms: 800, from: 0 }));
  const [settled, onLanded] = useSettled(figure, cash);
  return html`<div class=${"ob-pop fc-pop" + (on && live ? " on" : "")} role="dialog" aria-modal="true" aria-label=${W.title}
      onClick=${(e) => { if (!off && !e.target.closest(".fc-card, button")) onClose(); }}>
    <div class="ob-pop-body" style=${`--k:${k};--bh:1790`}>
      <span class="f fc-card" style=${at(60, 384, 956, 1406)}></span>
      <svg class="f fc-head" style=${at(60, 384, 956, 290)} viewBox="0 0 956 290" aria-hidden="true">
        <defs><linearGradient id="fc-head" x1="450.8" y1="412.5" x2="452.1" y2="-43.1" gradientUnits="userSpaceOnUse">
          <stop offset=".125" class="a" /><stop offset="1" class="b" /></linearGradient></defs>
        <path fill="url(#fc-head)" d="M0 70C0 31.34 31.34 0 70 0H886C924.66 0 956 31.34 956 70V278.13C956 278.13 813.93 239.1 696.64 239.1C526.72 239.1 411.85 281.87 242.1 289.56C148.86 293.77 0 266.61 0 266.61V70Z" />
      </svg>
      <img class="f fc-art" style=${at(60, 0, 956, 674)} src=${FC("notify-fox.webp")} alt="" />
      <h2 class="t c fc-pop-title" style=${at(60, 768, 956, 168, 72)}><span class="fc-more">${W.eyebrow}</span><br />${W.word}</h2>
      <${Amount} y=${994} cls="fc-notify-amount" fc="notify" onLanded=${onLanded}>+${figure}</${Amount}>
      <span class="f fc-note-box" style=${at(129, 1228, 817, 170)}></span>
      <${Bulb} x=${161} y=${1255} />
      <p class="t mid fc-note" style=${at(308, 1255, 624, 115, 42)}>${W.note}</p>
      <${Bell} x=${196} y=${1420} w=${80} />
      <p class="t c mid fc-turn-line" style=${at(196, 1410, 780, 100, 60)}>${W.line}</p>
      <button class=${"f ob-btn pop-btn go fc-turn" + (off || !settled ? "" : " mo-highlight mo-shine")} style=${at(129, 1551, 817, 184)} disabled=${off} onClick=${press(onTurnOn)}>
        <span class="lbl">${fill(W.action, { cash: amount })}</span>
      </button>
    </div>
  </div>`;
}

/** the phone's own ask (Android's, drawn as the phone draws it: not ours to style): Allow BestPlay to send you notifications? Allow, Don't
    allow. A body 760 Figma pixels tall */
export function SystemAsk({ live = true, off = false, onAllow, onDeny }) {
  const W = CASH.alerts.system, on = useShown(), k = useFit(760);
  return html`<div class=${"ob-pop fc-pop sys" + (on && live ? " on" : "")} role="alertdialog" aria-modal="true" aria-label=${W.title}>
    <div class="ob-pop-body" style=${`--k:${k};--bh:760`}>
      <span class="f fc-sys" style=${at(119, 0, 836, 760)} data-fc="system"></span>
      <${Bell} x=${497} y=${56} w=${80} />
      <p class="t c fc-sys-title" style=${at(179, 170, 716, null, 48)}>${W.title}</p>
      <button class="f fc-sys-btn fc-allow" style=${at(179, 420, 716, 130)} disabled=${off} onClick=${press(onAllow)}><span class="t c" style=${at(0, 37, 716, null, 42)}>${W.allow}</span></button>
      <button class="f fc-sys-btn" style=${at(179, 575, 716, 130)} disabled=${off} onClick=${press(onDeny)}><span class="t c" style=${at(0, 37, 716, null, 42)}>${W.deny}</span></button>
    </div>
  </div>`;
}

/** the cash popup (Figma "First cash out/Cash popup", Title, Amount and Line: Tutorial · 6 Welcome Reward and Progress · CONGRATS): the light rays, the fox on the bills
    over the purple card, the title, the amount in gold with the bills by it, a line and the green button. Kind Welcome: the onboarding's
    welcome reward in cash (Welcome Reward, +$0.50 counting up, Claim Now!, a video first when one is ready: ad); Kind Congrats: the first
    cash out is ready (Congrats, the balance, Cash Out Now!; a tap off the card goes back to the Home); Kind Collected: Mission complete
    is claimed, the card's $5 collected (Congrats, the $5, You collected your first $5!, Keep Playing, back to the Home, as a tap off the
    card is; screens/onboarding-ui.js). cash: the amount, in dollars, which counts up as the popup comes in, from `from` ($0.00 by default;
    Congrats at $10 from the card's $5, the Congrats the player had just before), the welcome reward's with a +. Its button calls for the tap (Highlight) once the figure
    has counted and the bills have landed (useSettled). A body 1766 Figma pixels tall, from
    the fox's top (the frame's y 335); the rays go up from it */
export function CashPopup({ kind = "Congrats", cash = 10.15, from = 0, live = true, off = false, ad = false, fly, onAction, onContinue }) {
  const welcome = kind === "Welcome", W = welcome ? CASH.reward : kind === "Collected" ? CASH.collected : CASH.unlocked, on = useShown(), k = useFit(1766);
  const shown = fmt.cash(useCount(cash, { ms: 800, from })), amount = (welcome ? "+" : "") + shown, [settled, onLanded] = useSettled(shown, cash);
  return html`<div class=${"ob-pop fc-pop fc-cpop" + (on && live ? " on" : "")} role="dialog" aria-modal="true" aria-label=${W.title}
      onClick=${(e) => { if (onContinue && !e.target.closest(".fc-cpop-card, button")) onContinue(); }}>
    <div class="ob-pop-body" style=${`--k:${k};--bh:1766`}>
      <img class="f fc-rays" style=${at(-3, -335, 1080, 911)} src=${FC("rays.webp")} alt="" />
      <span class="f fc-cpop-card" style=${at(59, 360, 956, 1406)}></span>
      <img class="f fc-art" style=${at(124, 0, 832, 720)} src=${FC("cash-fox.webp")} alt="" data-fly=${fly} />
      <h2 class="t c fc-cpop-title" style=${at(59, 750, 956, 142, 100)}>${W.title}</h2>
      <${Amount} y=${970} cls="fc-gold" onLanded=${onLanded}>${amount}</${Amount}>
      <p class="t c fc-cpop-text" style=${at(139, 1211, 803, 138, 52)}>${fill(W.text, { cash: whole(cardCash(null).total) })}</p>
      <button class=${"f ob-btn pop-btn claim fc-cpop-btn" + (kind === "Congrats" ? " fc-cashnow" : "") + (ad ? " ad" : "") + (off || !settled ? "" : " mo-highlight")} style=${at(132, 1497, 817, 184)}
          disabled=${off} aria-label=${ad ? W.action + ", watch a video" : W.action} onClick=${press(onAction)}>
        <span class="lbl">${W.action}</span>${ad ? html`<${VideoIcon} x=${0} y=${0} w=${96} h=${63} />` : null}
      </button>
    </div>
  </div>`;
}

/* ---------- on the Home as the app looks today (screens/home-current.js), from "Home - First cash out current" ----------
   These are in that Home's frame, 1080 Figma pixels wide: the Home gives them its own --u (.hc-k, app/home.css). */

/** the bulb on its green disc (the tips' mark: the notifications popup's note, the sheet's line about the coins), 115 across */
export const Bulb = ({ x, y }) => html`<span class="f fc-bulb" style=${at(x, y, 115, 115)}><img class="f" style=${at(29, 19, 57, 89)} src="assets/cashout/tip-bulb.png" alt="" /></span>`;

/** the first cash out's progress bar on the Home as it is today (Figma "Current UI/Progress bar", Part=Track and Part=Fill, On Bar or
    Sheet): the Track at its full length, the Fill (the green, lit along its top) as long as the cash so far, never shorter than it is tall
    (Figma's screens show it at one length: the real progress is drawn here). On Bar (the bar on
    the Home: the bills fly to the Fill's end, data-fc="bar") or Sheet (the Oh no! sheet's, the Fill inside the Track by 2). to: [x, w],
    where it goes and how long it is in the head folded (the bar's Size=Small: it folds with --hp). glow: a count that goes up each time
    cash lands on it: the Track glows (Bar glow, motion.css) as the Fill steps forward */
export const CashProgress = ({ x, y, w, h, done, on = "Bar", to = null, glow = 0 }) => {
  const bar = on === "Bar", i = bar ? 0 : 2, track = useUp(glow);
  const parts = (x, w) => { const fw = w - 2 * i, d = Math.max(h / w, Math.min(1, done));
    return [[x, y, w, h], [x + i, y + i, fw * d, h - 2 * i], [x + fw * d - h, y, h, h]]; };
  const a = parts(x, w), b = to ? parts(to[0], to[1]) : a, place = (k) => (to ? fold(a[k], b[k]) : at(...a[k]));
  return html`
    <span ref=${track} class=${"f fc-ctrack" + (bar ? "" : " on-sheet")} style=${place(0)}></span>
    <span class="f fc-cfill" style=${place(1)}></span>
    ${bar ? html`<span class="f fc-tip" style=${place(2)} data-fc="bar"></span>` : null}`;
};

/** the bar to the first cash out under the top card (Figma "Current UI/First cash out bar", on "Current UI/Home screen" at 21, 323; its progress "Current UI/Progress bar" On Bar):
    First Cash Out, the progress bar with the % (the cash, once ready: State Ready) and the $10 in gold. Pressed, it opens the first cash
    out's sheet. x, y: where it is on the Home. Size Small (Head=Folded of the Home screen, the head folded as the page scrolls): 993 wide,
    under the small top card, its parts closer; it folds there with --hp (0 Full, 1 Small) from where it is to small: [x, y] */
export function CashBar({ x = 21, y = 323, small = [40, 291], ready = false, pct = "0%", done = 0, amount = "$0.00", goal = "$10", bump = 0, onOpen }) {
  const B = CASH.bar;
  return html`<button class=${"f hm-btn fc-cbar" + (ready ? " ready mo-highlight" : "")} style=${fold([x, y, 1038, 116], [small[0], small[1], 993, 116])} data-fc="row"
      aria-label=${ready ? `${B.current}: ${amount}, ${B.action}` : `${B.current}: ${pct} of ${goal}`} onClick=${press(onOpen)}>
    <span class="t mid fc-cbar-title" style=${fold([48, 30, null, 53], [46, 30, null, 53], 42)}>${B.current}</span>
    <${CashProgress} x=${367} y=${30} w=${461} h=${53} done=${ready ? 1 : done} to=${[376, 383]} glow=${bump} />
    <span class="t c mid fc-cbar-count" style=${fold([503.7, 30, 236, 53], [449.5, 30, 236, 53], 42)}><${Roll} value=${ready ? amount : pct} /></span>
    <span class="t c mid fc-gold" style=${fold([857, 3, 141, 91], [827, 3, 120, 91], 72)}>${goal}</span>
  </button>`;
}

const words = (str) => rich(str).map(([t, b]) => (b ? html`<b>${t}</b>` : t));

/** a task on the card (Figma "Current UI/Cash task"): what it pays on its light green panel, what to do, and Go! (blue) or Claim! (green,
    with the video tag when it plays one first); Claimed (Claimed! over the green veil) once claimed. Only the task the onboarding is on
    can be pressed. i: the task, or null for Mission complete (the bonus); y: where on the card; lit: the coach is on it; k: its row,
    when its set is coming in (null when it is not) */
export function CashTask({ s, i, y, lit, k = null }) {
  const C = CASH.card, bonus = i == null, st = bonus ? "claim" : s.m[i];
  const done = st === "claimed", claim = st === "claim", now = bonus || i === s.t;
  const ad = claim && onboarding.videoReady, hint = claim && now && !s.busy;
  const press_ = () => (bonus ? onboarding.claimComplete() : onboarding.pressTask());
  return html`<div class=${"f fc-task" + (done ? " done" : "") + (k != null ? " in" : "")} style=${at(36, y, 964, 140) + (k != null ? `;--row:${k}` : "")}
      data-ob=${lit ? "lit" : null}>
    <span class="f fc-task-panel" style=${at(0, 0, 190, 140)}></span>
    <span class="t c mid fc-task-pay" style=${at(0, 0, 190, 140, 60)} data-fly=${bonus ? "complete" : "task" + i}>${fmt.cash(payOf(bonus ? null : i))}</span>
    <span class="t mid fc-task-what" style=${at(224, 0, 470, 140, 42)}><span>${words(bonus ? C.complete : C.tasks[i])}</span></span>
    ${done ? html`
      <span class="f fc-task-veil" style=${at(0, 0, 964, 140)}></span>
      <span class="t c mid fc-task-claimed" style=${at(700, 0, 240, 140, 42)} role="status">${C.claimed}</span>`
    : html`<button class=${"f ob-btn fc-task-btn " + (claim ? "claim" : "go") + (ad ? " ad" : "") + (hint ? " mo-highlight" + (claim ? "" : " mo-shine") : "")} style=${at(713, 20, 227, 102)}
        data-coach=${lit ? "go" : null} disabled=${!now || s.busy || st === "next"} aria-label=${(claim ? C.claim : C.go) + (ad ? ", watch a video" : "")} onClick=${press(press_)}>
        <span class="lbl">${claim ? C.claim : C.go}</span>${ad ? html`<${VideoIcon} x=${168} y=${-4} />` : null}
      </button>`}
  </div>`;
}

/** the card's bar (Figma "Current UI/Progress bar" On Card, its Track and Fill; the screens show it at its start): the Fill as
    long as the cash so far of the card's $5 (done, 0 to 1), never shorter than it is tall; the bills of a claim fly to its end
    (data-fc="card-bar"). x, y: where it is on the card. As a claim's cash lands the Fill steps forward and the Track glows (Bar glow) */
export const CardProgress = ({ x = 462, y = 238, done = 0 }) => {
  const fw = Math.max(43, 338 * Math.min(1, done)), track = useUp(done);
  return html`
    <span ref=${track} class="f fc-ccard-track" style=${at(x, y, 338, 43)}></span>
    <span class="f fc-ccard-fill" style=${at(x, y, fw, 43)}></span>
    <span class="f fc-tip" style=${at(x + fw - 43, y, 43, 43)} data-fc="card-bar"></span>`;
};

/** the card of the onboarding (Figma "Current UI/Cash card", on "Current UI/Home screen" at 20, 997; its bar "Current UI/Progress bar" On Card): the fox, the time left, Get your first
    $5 and the cash so far on its bar (the bills of a claim fly to its end too, data-fc="card-bar"), then the set of three tasks the
    onboarding is on (CashTask), all of them in sight; once they are claimed the next set comes in (its rows slide in), and after the last
    set Mission complete alone. Once that is claimed the card goes. s: the onboarding's state */
export function CashCard({ s }) {
  const C = CASH.card, { paid, total } = cardCash(s), bonus = s.card === "complete";
  const rows = bonus ? [null] : setOf(s), h = 344 + rows.length * 157 + 35;
  const coming = !bonus && s.t % SET === 0 && s.m[s.t] === "next";   // a new set is coming in
  const lit = s.step === "coach" && !bonus ? s.t : -1;
  return html`<div class="fc-ccard" style=${`--ch:${h}`} data-ob="card">
    <span class="f fc-ccard-head" style=${at(0, 0, 1038, 326)}></span>
    <img class="f fc-ccard-fox" style=${at(8, -16, 351, 342)} src=${HC("card-fox.webp")} alt="" />
    <span class="f fc-ccard-pill" style=${at(502, 28, 331, 65)}></span>
    <${ClockIcon} cls="f fc-ccard-clock" style=${at(505, 28, 65, 65)} />
    <span class="t c mid fc-ccard-time" style=${at(574, 28, 247, 65, 48)}>${C.time}</span>
    <svg class="f fc-ccard-fold" style=${at(943.5, 34, 59, 47.6)} viewBox="0 0 59 47.6" aria-hidden="true"><path d="M24.5 2.7C26.87-.9 32.14-.9 34.51 2.7L58.01 38.3C60.64 42.29 57.78 47.61 53 47.61H6.01C1.23 47.61-1.63 42.29 1 38.3Z" /></svg>
    <h3 class="t c mid fc-ccard-title" style=${at(437, 131, 400, 80, 52)}>${C.title}</h3>
    <span class="t c mid fc-gold" style=${at(804, 115, 140, 90, 72)}>${C.goal}</span>
    <${CardProgress} done=${paid / total} />
    <span class="t c mid fc-ccard-paid" style=${at(820, 222, 160, 60, 42)}><${Roll} value=${fmt.cash(paid)} /></span>
    ${rows.map((i, k) => html`<${CashTask} key=${i == null ? "bonus" : i} s=${s} i=${i} y=${361 + 157 * k} lit=${i === lit} k=${coming ? k : null} />`)}
  </div>`;
}

/** Turn on alerts on the Home as it is today (Figma "Current UI/Alerts bar", on "Current UI/Home screen", Alerts on, under the card): the bell, the words
    and what it pays; pressed, the ask */
export function AlertsBar({ amount = "+$0.50", onOpen }) {
  return html`<button class="hm-btn fc-abar" data-fc="alerts" aria-label=${`${CASH.alerts.card}: ${amount}`} onClick=${press(onOpen)}>
    <${Bell} x=${44} y=${18} w=${80} look="white" />
    <span class="t mid" style=${at(162, 0, null, 116, 42)}>${CASH.alerts.card}</span>
    <span class="f fc-abar-chip" style=${at(749, 15, 227, 85)}><span class="t c mid" style=${at(0, 0, 227, 85, 42)}>${amount}</span></span>
  </button>`;
}

/* ---------- the cash out's sheet (Figma "First cash out/Sheet": the first cash out's on "Home - First cash out current", every state of the cash out on "Home - Cash out") ----------
   It comes up from the bottom over the dimmed Home, the fox over its top, then by State:
     Well done   the cash in the green hero, the History pill, the line about the coins turning into cash (Info) or the cap's red line in
                 its place (Limit), Keep playing and the button: Cashout, Cashing out… with the spinner (Spinner), Done once paid
     Oh no       the cash in navy, the bar to the first cash out and what is left (Progress) or Play more's line, the coins, the games,
                 Back to Home
     Please wait the clock (Wait) in the green hero, Please wait, the coins, Back to Home
     History     the payouts, the one just made on top (today, its amount), and Back
   Placed in the frame's own Figma pixels (1074 wide, 2394 tall), anchored at the bottom: on a shorter screen it is drawn smaller, whole;
   the light sheet behind it runs to the screen's edges. A Figma property is a prop of the same name; the words of each State are the
   cash out's (CO, design-system/cashout-flow.json), eyebrow, sub and action Well done's text properties. onAction: the button;
   onClose: Keep playing and the dim. */
const SHEET_TOP = 653;
const HISTORY_ICON = html`<svg class="f" style=${at(27, 26, 43, 43)} viewBox="0 0 43 43" aria-hidden="true"><path d="M7 5H31.36L38 11.56V40H7Z M15 16.29H29 M15 23.29H29 M15 30.29H24" /></svg>`;
const GAUGE = html`<svg class="f fc-gauge" style=${at(430, 895, 214, 214)} viewBox="0 0 214 214" aria-hidden="true">
  <path class="ring" d="M187.25 107C187.25 151.137 151.137 187.25 107 187.25C62.8625 187.25 26.75 151.137 26.75 107C26.75 62.8625 62.8625 26.75 107 26.75M184.695 86.9375C182.019 76.639 177.336 67.1274 171.092 58.85M159.162 46.1388C150.004 38.2721 139.068 32.4248 127.062 29.3054" />
  <path d="M89.1655 113.328C89.1665 117.254 90.7267 121.019 93.503 123.796C96.2794 126.572 100.045 128.132 103.971 128.133C109.713 128.133 114.633 124.833 117.089 120.058L117.13 120.096L144.158 71.334L96.7101 100.43L96.7549 100.475C92.2491 103.017 89.1655 107.788 89.1655 113.328Z" />
</svg>`;
/** a payout in the History (Figma "First cash out/History row": Status Paid, Pending or Failed; Date, Amount; Line, the rule under it),
    1029 x 190 at x, y. row: its place in the sheet's list, which comes in one row after another (app/first-cash.css) */
export const HistoryRow = ({ x = 0, y = 0, date = "April 26", amount = "$1.30", status = "Paid", line = true, row = 0 }) => html`<div class="f fc-row" role="listitem" style=${at(x, y, 1029, 190) + ";--row:" + row}>
  ${line && html`<span class="f fc-row-line" style=${at(60, 187, 909, 3)}></span>`}
  <span class="t fc-row-date" style=${at(70, 36, 600, 60, 48)}>${date}</span>
  <span class=${"t fc-row-status " + status.toLowerCase()} style=${at(70, 108, 600, 45, 36)}>${status}</span>
  <span class="t r fc-row-amount" style=${at(639, 65, 320, 60, 48)}>${amount}</span>
</div>`;

/** the first cash out's sheet (Figma "First cash out/Sheet"), in each of its States. In the app it is alive as it comes up (Figma shows
    it still): the amount counts up from $0.00 (SheetCash), on Oh no! the bar fills to it as it counts and glows (SheetBar, Bar glow),
    Please wait's clock rolls each figure that changes (Roll), the History's payouts come in one after another, the cap's red mark grows
    in (Grow), and on Well done! the button calls for the tap (Highlight, the blue one's shine) once the figure has counted. paid: the
    money is on its way (the cash out's Cash out successful): the light bursts behind the amount as it gets there (Reward burst).
    Nothing moves with reduced motion. A State the player has seen in this sheet does not count up again (back from the History) */
export function FirstCashSheet({ state = "Well done", cash = "$10.15", time = "3h 45m", left = "$5.90", done = 0.41, goal = "$10",
  eyebrow = CO.sheets.earned.eyebrow, sub = CO.sheets.earned.sub, action = CO.sheets.earned.primary, wait = "03h:14m:03s",
  history = true, info = true, limit = false, keep = true, spinner = false, progress = true, playMore = false, today = null,
  paid = false, live = true, onAction, onHistory, onClose }) {
  const on = useShown(), k = useSheetFit();
  const well = state === "Well done", ohno = state === "Oh no", pw = state === "Please wait", hist = state === "History";
  // what is drawn now (key), the States already shown (seen: their figure does not count again), the one whose figure has counted
  const key = state + (paid ? " paid" : ""), seen = useRef(new Set()), [counted, setCounted] = useState(null);
  const fresh = !seen.current.has(key), onCounted = () => { seen.current.add(key); setCounted(key); }, settled = counted === key;
  const fox = ohno || pw ? "ohno" : "done";
  const label = well ? action : ohno ? CO.sheets.empty.primary : pw ? CO.sheets.pending.primary : CO.history.back;
  const coins = CO.info.split(/(\{coin\}|\{bills\})/).map((p) => p === "{coin}" ? html`<img class="fc-inline" src=${H("top-coin.png")} alt="coins" />`
    : p === "{bills}" ? html`<img class="fc-inline bills" src=${H("cash.webp")} alt="cash" />` : words(fill(p, { convert: time })));
  const iy = ohno ? 1473 : pw ? 1606 : 1633, ix = pw ? 25 : ohno ? 23 : 26;   // the info box
  const rows = (today ? [{ date: CO.history.today, status: "pending", amount: today }] : []).concat(CO.history.entries.map((e) => ({ ...e, amount: fmt.cash(e.amount) })));
  const busy = spinner ? "true" : null;
  return html`<div class=${"fc-sheet-wrap" + (on && live ? " on" : "")} role="dialog" aria-modal="true" aria-label=${well ? eyebrow : ohno ? CO.sheets.empty.eyebrow : pw ? CO.sheets.pending.eyebrow : CO.history.title}>
    <div class="fc-sheet-dim" onClick=${spinner ? null : press(onClose)}></div>
    <div class="fc-sheet-bg" style=${`--top:${(2394 - SHEET_TOP) * k}`}></div>
    <div class="fc-sheet-body" style=${`--k:${k}`}>
      <img class="f fc-sheet-pattern" style=${at(0, 1904, 1074, 490)} src=${FC("sheet-pattern.webp")} alt="" />
      ${fox === "done" ? html`<img class="f fc-art" key="done" style=${at(38, 47, 960, 684)} src=${FC("sheet-fox-done.webp")} alt="" />`
        : html`<img class="f fc-art" key="ohno" style=${at(138, 157, 790, 579)} src=${FC("sheet-fox-ohno.webp")} alt="" />`}
      <span class="f fc-grab" style=${at(455, 692, 165, 19)}></span>
      <div class="f fc-sheet-c" key=${key} style=${at(0, 0, 1074, 2394)}>
      ${hist ? html`
        <h2 class="t c fc-sheet-title" style=${at(23, 790, 1029, 76, 60)}>${CO.history.title}</h2>
        <div class="f fc-list" role="list" style=${at(23, 900, 1029, 40 + rows.length * 190)}>
          ${rows.map((r, i) => html`<${HistoryRow} key=${i} y=${20 + i * 190} date=${r.date} amount=${r.amount} status=${CO.history.status[r.status]} line=${i < rows.length - 1} row=${i} />`)}
        </div>`
      : html`
        <span class=${"f fc-hero" + (ohno ? "" : " done")} style=${at(23, 783, 1029, 651)}></span>
        ${paid && html`<${Burst} x=${537} y=${1093} d=${760} w=${900} h=${560} delay=${0.95} />`}
        ${pw ? html`${GAUGE}<p class="t c fc-sheet-cash" role="timer" style=${at(23, 1169, 1029, 126, 100)}>
          <span class="mo-sr">${wait}</span><span aria-hidden="true">${[...wait].map((ch, i) => html`<${Roll} key=${i} value=${ch} />`)}</span></p>
          <p class="t c fc-sheet-title" style=${at(23, 1513, 1029, 76, 60)}>${CO.sheets.pending.eyebrow}</p>`
        : html`<p class="t c mid fc-sheet-w" style=${at(23, 885, 1029, 65, 48)}>${well ? eyebrow : CO.sheets.empty.eyebrow}</p>
          <p class="t c mid fc-sheet-cash" style=${at(23, 1040, 1029, 106, 100)}><${SheetCash} cash=${cash} fresh=${fresh} onCounted=${onCounted} /></p>`}
        ${well && html`<p class="t c mid fc-sheet-w" style=${at(23, 1254, 1029, 65, 48)}>${sub}</p>
          ${history && html`<button class="f fc-history" style=${at(401, 1462, 273, 95)} aria-disabled=${busy} onClick=${spinner ? null : press(onHistory)}>
            ${HISTORY_ICON}<span class="t c mid" style=${at(95, 19, 160, 57, 36)}>${CO.historyPill}</span>
          </button>`}`}
        ${ohno && progress && html`<${SheetBar} done=${done} fresh=${fresh} />
          <p class="t c mid fc-sheet-w" style=${at(98, 1191, 878, 74, 48)}>${fill(CO.first.sheet.sub, { amount: cash, goal })}</p>
          <p class="t c mid fc-sheet-w" style=${at(23, 1301, 1029, 57, 48)}>${fill(CO.first.left, { left })}</p>`}
        ${ohno && playMore && html`<p class="t c mid fc-sheet-w" style=${at(23, 1254, 1029, 65, 48)}>${CO.sheets.empty.sub}</p>`}
        <span class="f fc-info" style=${ohno ? at(ix, iy, 1029, 523) : at(ix, iy, 1026, 212)}></span>
        ${(!well || info) && html`<${Bulb} x=${78} y=${iy + 48} />
          <p class="t mid fc-info-t" style=${at(222, iy + 30, 830, 152, 42)}><span>${coins}</span></p>`}
        ${well && limit && html`<span class="f fc-alert mo-grow" style=${at(78, 1681, 115, 115)} aria-hidden="true"><span class="f" style=${at(50.5, 24, 14, 50)}></span><span class="f dot" style=${at(49.5, 80, 16, 16)}></span></span>
          <p class="t mid fc-limit" role="alert" style=${at(222, 1686, 798, 106, 42)}>${CO.limit}</p>`}
        ${ohno && html`<p class="t c mid fc-info-h" style=${at(23, 1695, 1029, 57, 42)}>${CO.play}</p>
          <img class="f" style=${at(145, 1790, 784, 170)} src=${FC("games.webp")} alt="" />`}
        ${well && keep && html`<button class="t c mid fc-keep" style=${at(237, 1945, 600, 100, 52)} aria-disabled=${busy} onClick=${spinner ? null : press(onClose)}>${CO.sheets.earned.secondary}</button>`}`}
      </div>
      <button class=${"f ob-btn pop-btn go fc-sheet-go" + (spinner ? " busy" : well && settled ? " mo-highlight mo-shine" : "")} style=${at(129, 2086, 817, 184)} disabled=${spinner} aria-busy=${busy} onClick=${press(onAction)}>
        ${spinner && html`<span class="f fc-spin" style=${at(128, 62, 60, 60)} aria-hidden="true"></span>`}<span class="lbl">${label}</span>
      </button>
    </div>
  </div>`;
}
/** the sheet's amount ("$2.81"), counting up from $0.00 as the sheet comes up (fresh; otherwise there at once); onCounted: it got there */
function SheetCash({ cash, fresh, onCounted }) {
  const to = parseFloat(cash.replace(/[^\d.]/g, "")) || 0, v = useCount(to, { ms: 800, from: fresh ? 0 : to, delay: 450 }), there = v === to;
  useEffect(() => { if (there) onCounted(); }, [there]);
  return there ? cash : fmt.cash(v);
}
/** Oh no!'s bar to the first cash out's minimum: from nothing it fills to the cash so far as the amount counts up to it, and its Track
    glows as it does (Bar glow: CashProgress's glow); not fresh, or with reduced motion, it is there at once */
function SheetBar({ done, fresh }) {
  const [d, setD] = useState(fresh && !reducedMotion() ? 0 : done), [glow, setGlow] = useState(0);
  useEffect(() => {
    if (d === done) return;
    const t = setTimeout(() => { setD(done); setGlow((g) => g + 1); }, d ? 0 : 450);
    return () => clearTimeout(t);
  }, [done]);
  return html`<${CashProgress} x=${98} y=${1191} w=${878} h=${74} done=${d} on="Sheet" glow=${glow} />`;
}
// the sheet is 2394 - 47 Figma pixels from the fox's top to the screen's foot: on a screen shorter than that it is drawn smaller
function useSheetFit() {
  const [k, setK] = useState(1);
  useLayoutEffect(() => {
    const f = () => { const r = document.querySelector(".screen.home"); if (!r) return; const R = r.getBoundingClientRect(); setK(Math.min(1, (R.height / (R.width / 1074) - 20) / (2394 - 47))); };
    f(); addEventListener("resize", f);
    return () => removeEventListener("resize", f);
  }, []);
  return k;
}

/* ---------- the phone's notifications (Figma "Home - First cash out current", PUSH NOTIFICATIONS) ----------
   Figma "First cash out/Push", Layout = Expanded (after a claim of the card pays: the card's cash so far of its $5, the claims left, its
   bar), Compact (the cash nears $10: the bar to the first cash out), Gift (as a locked phone shows it: the line alone). The debug menu
   slides them down over the app (the run itself sends none); a tap puts one away. Drawn 1481 Figma pixels wide, as the design, scaled to the screen less 2 x 19 */
export function CashPush({ layout = "Expanded", cash = "$0.30", goal = "$5.00", line = "", done = 0.06, time = "11:08 AM", on = true, onTap }) {
  const P = CASH.push, title = fill(layout === "Gift" ? P.gift : P.collected, { cash, goal }), d = Math.max(0, Math.min(1, done));
  const label = "Notification: " + title + (layout === "Expanded" ? ". " + line : "");
  const logo = html`<img class="f fc-push-logo" style=${at(53, 58, 179, 175)} src=${FC("push-logo.webp")} alt="" />`;
  if (layout === "Gift") return html`<button class=${"fc-push gift" + (on ? " on" : "")} aria-label=${label} onClick=${press(onTap)}>
    ${logo}<b class="t mid fc-push-dark" style=${at(303, 115, 1020, 68, 72)}>${title}</b><span class="t mid fc-push-now" style=${at(1271, 76, 160, 70, 52)}>${P.now}</span>
  </button>`;
  if (layout === "Compact") return html`<button class=${"fc-push compact" + (on ? " on" : "")} aria-label=${label} onClick=${press(onTap)}>
    ${logo}<span class="f fc-push-card" style=${at(294, 64, 1012, 162)}></span>
    <img class="f" style=${at(303, 71, 149, 149)} src=${FC("push-art.webp")} alt="" />
    <b class="t mid" style=${at(486, 48, 761, 137, 48)}>${title}</b>
    <span class="f fc-push-track" style=${at(476, 156, 727, 45)}></span><span class="f fc-push-fill" style=${at(482, 160, Math.max(37, 715 * d), 37)}></span>
  </button>`;
  return html`<button class=${"fc-push expanded" + (on ? " on" : "")} aria-label=${label} onClick=${press(onTap)}>
    ${logo}<span class="t c mid fc-push-dark m" style=${at(290, 42, 192, 57, 42)}>${P.app}</span><span class="t c mid fc-push-dark m" style=${at(514, 45, 178, 53, 42)}>${time}</span>
    <span class="f fc-push-card" style=${at(291, 114, 1117, 435)}></span>
    <img class="f" style=${at(324, 131, 147, 147)} src=${FC("push-art.webp")} alt="" />
    <b class="t mid" style=${at(519, 133, 761, 137, 48)}>${title}</b>
    <span class="t fc-push-line" style=${at(519, 263, 656, 100, 42)}>${line}</span>
    <span class="f fc-push-track" style=${at(514, 417, 673, 73)}></span><span class="f fc-push-fill" style=${at(516, 421, Math.max(65, 671 * d), 65)}></span>
  </button>`;
}

/* ---------- on the Home: the run's bar, card and layer ---------- */

// how many times cash has landed (the balance went up): the bar's Track glows each time (Bar glow)
function useBump(balance) {
  const last = useRef(balance), n = useRef(0);
  if (balance > last.current) n.current++;
  last.current = balance;
  return n.current;
}

/** the bar on the Home as it is today (screens/home-current.js puts it under the top card, at y): null when there is none (another
    player, or after the first cash out). Pressed, the first cash out's sheet */
export function CurrentCashBar({ y }) {
  const s = useFirstCash(), c = cashout.state, bump = useBump(c.balance);
  if (!s || s.paid) return null;
  const done = progressOf();
  return html`<${CashBar} y=${y} ready=${firstCash.ready} pct=${Math.floor(done * 100) + "%"} done=${done} amount=${fmt.cash(c.balance)}
    goal=${whole(GOAL)} bump=${bump} onOpen=${() => firstCash.openCash()} />`;
}

/** Turn on alerts on the Home as it is today, while it is wanted: the run asked once, notifications are not on, no first cash out yet */
export function CurrentAlerts() {
  const s = useFirstCash();
  if (!s || s.paid || !s.asked || s.notif === "on") return null;
  return html`<section class="hc-k hc-alerts"><${AlertsBar} amount=${"+" + fmt.cash(CASH.alerts.amount)} onOpen=${() => firstCash.ask("card")} /></section>`;
}

// what is shown stays a moment after it goes, so it can slide or fade out: [the value to draw, whether it is still on]
export function useLinger(value, ms = 350) {
  const [last, setLast] = useState(value);
  useEffect(() => {
    if (value) { setLast(value); return; }
    const t = setTimeout(() => setLast(null), ms);
    return () => clearTimeout(t);
  }, [value]);
  return [value || last, !!value];
}

/** the first cash out's sheet as the run says: Well done! from $10, Oh no! under it */
function SheetHost({ s }) {
  const [open, live] = useLinger(s.sheet ? s.id : null);
  if (!open) return null;
  const c = cashout.state, b = c.balance;
  return html`<${FirstCashSheet} state=${firstCash.ready ? "Well done" : "Oh no"} cash=${fmt.cash(b)} done=${progressOf()} goal=${whole(GOAL)} left=${fmt.cash(toGo())}
    time=${hm(remaining("convert"))} live=${live} onAction=${() => (firstCash.ready ? firstCash.sheetCashOut() : firstCash.closeSheet())} onHistory=${() => firstCash.sheetHistory()} onClose=${() => firstCash.closeSheet()} />`;
}

/** the phone's notification the debug menu put up (core/first-cash.js, push): the card's cash so far after a claim, the cash near $10 */
function PushHost({ s }) {
  const [p, live] = useLinger(s.push);
  if (!p) return null;
  const P = CASH.push, o = onboarding.state, card = cardCash(o), b = cashout.state.balance;
  const goal = p.kind === "goal";
  const time = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return html`<div class="fc-push-layer" role="status"><${CashPush} key=${p.id} layout=${goal ? "Compact" : p.kind === "gift" ? "Gift" : "Expanded"}
    cash=${fmt.cash(goal ? b : card.paid)} goal=${fmt.cash(goal ? GOAL : card.total)} done=${goal ? b / GOAL : card.paid / card.total}
    line=${fill(card.left === 1 ? P.last : P.line, { n: card.left, goal: whole(card.total) })} time=${time} on=${live} onTap=${() => firstCash.hidePush()} /></div>`;
}

/** the layer over the Home: the ask, the phone's ask, the settings opening, Congrats, the first cash out's sheet, and the
    phone's notifications over all of it */
export function FirstCashLayer() {
  const s = useFirstCash(), c = cashout.state;
  if (!s) return null;
  const kind = s.popup || null, off = s.busy;
  return html`<div class="ob-layer fc-layer">
    ${kind === "notify" && html`<${NotifyPopup} off=${off} onTurnOn=${() => firstCash.turnOn()} onClose=${() => firstCash.close()} />`}
    ${kind === "system" && html`<${SystemAsk} off=${off} onAllow=${() => firstCash.allow()} onDeny=${() => firstCash.deny()} />`}
    ${kind === "congrats" && html`<${CashPopup} cash=${c.balance} from=${cardCash(null).total} onAction=${() => firstCash.cashOutNow()} onContinue=${() => firstCash.dismiss()} />`}
    ${s.wait === "settings" && html`<${WaitLine} line=${CASH.alerts.settings} />`}
    <${SheetHost} s=${s} />
    <${PushHost} s=${s} />
  </div>`;
}

/* ---------- Play on the website: what a player taps next ----------
   The onboarding's own story (screens/onboarding-ui.js), and this run's: the tour of the head, the card lit and the coach (a tap
   anywhere), the card's Go! and Claim!, Turn on notifications' Get $0.50, Allow, Cash Out Now!, the sheet's Cashout, and
   on the Cash out sheet Done. Under $10, once the card is done with, the bar once: the Oh no! sheet, read a moment, and Back to Home.
   "done" once the first cash out is made. */
function firstCashStory() {
  const q = (sel) => document.querySelector(sel), ob = onboardingStory();
  let looked = false, seen = 0;   // the bar pressed under $10 once; when the sheet came up
  return () => {
    const s = firstCash.state, c = cashout.state;
    if (!s) return "done";
    if (c.cashing) return null;
    if (c.view === "success") return q(".cx-layer .fc-sheet-wrap.on .fc-sheet-go");
    if (s.paid) return "done";
    if (c.view) return q(".cx-layer .fc-sheet-wrap.on .fc-sheet-go");   // Cashout, or Back to Home under $10
    if (s.sheet) {   // read a moment first
      if (!seen) seen = Date.now();
      return Date.now() - seen > (firstCash.ready ? 1500 : 2500) ? q(".fc-layer .fc-sheet-wrap.on .fc-sheet-go") : null;
    }
    seen = 0;
    if (s.busy || s.wait) return null;
    if (s.popup === "notify") return q(".fc-pop.on .fc-turn");
    if (s.popup === "system") return q(".fc-pop.on .fc-allow");
    if (s.popup === "congrats") return q(".fc-pop.on .fc-cashnow");
    const o = onboarding.state;
    if (o && o.step) return q(".ob-tap");   // the tour, the card lit, the coach on a task, the coach on the bar: a tap anywhere
    const card = o && !o.popup && (o.card === "tasks" || o.card === "complete") && q(".fc-ccard");
    if (card) return o.busy || o.wait || o.flying ? null : card.querySelector(".ob-btn:not(:disabled)");
    const next = ob();
    if (next !== "done") return next;
    if (firstCash.ready) return q(".fc-cbar");
    if (!looked) { const b = q(".fc-cbar"); if (b) looked = true; return b; }
    return s.notif !== "on" && s.asked ? q(".fc-abar") : "done";
  };
}

/* ---------- around the screens: the debug dashboard and the website's web-app page ----------
   "First cash out" in the debug dashboard: be the first-time player at a point of the bar (FLOW.cash.scenarios: none done, a few
   done, nearly there, ready, after the first cash out). While that player plays, four more: the notifications as they would be (not
   asked yet, off: the Turn on alerts bar, on), "make it happen": the Home's coins converting in 3 s (the bar moves) and the app opening
   again (Congrats again while the first cash out waits), the phone's notifications, each shown now (the flow sends none by itself), the
   card's tasks (the start of each set, or Mission complete, with the cash of the tasks before it, while the card is there), and
   "No ad available": no rewarded video loads (as when the ad network has none), so the video icons go and every Claim claims at once. What it returns is how the web-app page runs it (core/embed.js, ?flow=firstcash).
   main.js calls it once. */
export function firstCashFeature(nav) {
  const groups = () => {
    const s = firstCash.state, mine = player.scenario === "first" && !!s;
    debug.set("firstcash", { title: "First cash out", scope: ["/"], items: Object.entries(CASH.scenarios).map(([id, sc]) => ({
      label: sc.name, pick: mine && s.scenario === id, run: () => startAs(nav, "first", id) })) });
    if (!mine) { ["firstcash-alerts", "firstcash-try", "firstcash-push", "firstcash-sets", "firstcash-ads"].forEach((g) => debug.remove(g)); return; }
    debug.set("firstcash-alerts", { title: "First cash out: notifications", scope: ["/"], items: [
      { label: "Not asked yet", pick: s.notif === "ask", run: () => firstCash.setNotif("ask") },
      { label: "Off (Turn on alerts)", pick: s.notif === "off", run: () => firstCash.setNotif("off") },
      { label: "On", pick: s.notif === "on", run: () => firstCash.setNotif("on") }] });
    debug.set("firstcash-try", { title: "First cash out: make it happen", scope: ["/"], items: [
      { label: `${CASH.convert.coins.toLocaleString("en-US")} coins convert in 3 s`, run: () => firstCash.convertSoon() },
      { label: "The app opens again", run: () => firstCash.appOpen() }] });
    debug.set("firstcash-push", { title: "First cash out: phone notifications", scope: ["/"], items: [
      { label: "After a task (expanded)", run: () => firstCash.showPush("tasks") },
      { label: "Near $10 (compact)", run: () => firstCash.showPush("goal") },
      { label: "Locked phone", run: () => firstCash.showPush("gift") }] });
    const o = onboarding.state, on = (k) => o && (k >= SETS ? o.card === "complete" : o.card === "tasks" && Math.floor(o.t / SET) === k);
    if (o && o.card) debug.set("firstcash-sets", { title: "Onboarding: the card's tasks", scope: ["/"], items: [
      ...Array.from({ length: SETS }, (_, k) => ({ label: `Set ${k + 1}`, pick: on(k), run: () => onboarding.jump(k) })),
      { label: "Mission complete", pick: on(SETS), run: () => onboarding.jump(SETS) }] });
    else debug.remove("firstcash-sets");
    debug.set("firstcash-ads", { title: "Onboarding: rewarded video", scope: ["/"], items: [
      { label: "No ad available", pick: onboarding.noAd, run: () => onboarding.setNoAd(!onboarding.noAd) }] });
  };
  groups();
  firstCash.subscribe(groups);
  onboarding.subscribe(groups);
  player.subscribe(groups);
  return { id: "firstcash", name: "First cash out", machine: firstCash, scenario: () => firstCash.state && firstCash.state.scenario,
    setup: () => become("first"), story: firstCashStory };
}
