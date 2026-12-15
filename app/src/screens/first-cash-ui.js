/* What the first cash out looks like (the logic is core/first-cash.js), for the player of the cash onboarding: the product brief "Min
   cashout progress bar", as the Figma page "Home - First cash out current" draws it, on the Home as the app looks today
   (screens/home-current.js, the only Home for now). On that Home, in its frame's own 1080 Figma pixels (.hc-k gives them --u for it):

     - the bar under the top card (CashBar, "Current UI/First cash out bar", in CurrentCashBar), with its progress bar (CashProgress,
       "Current UI/Progress bar"): First Cash Out, the cash so far out of $10, filling with every cash gain, and the $10 in gold; at $10
       the cash on the bar, full. Pressed, the first cash out's sheet. Gone once the first cash out is made. It stays at the top with the
       head and folds with it as the page scrolls (Size Small)
     - the cash onboarding's card (CashCard, "Current UI/Cash card", with its tasks: CashTask, "Current UI/Cash task")
     - Turn on alerts under the card (AlertsBar, "Current UI/Alerts bar", in CurrentAlerts) while notifications are off

   Over the Home (FirstCashLayer): Earn more with Notifications (NotifyPopup), the phone's own ask (SystemAsk), Attention! when the phone
   will not ask again, the phone's settings opening, Congrats when the first cash out is ready (CashPopup, which also draws the
   onboarding's Welcome Reward in cash), the first cash out's sheet (FirstCashSheet: Well done! from $10, Oh no! under it, in SheetHost)
   and the phone's notifications sliding down over all of it (CashPush, in PushHost).

   Kept for our new Home, hidden for now (Home/Screen in the Storybook): its bar under the top strip (FirstCashBar in FirstCashRow, with
   ProgressBar) and its Turn on alerts card (AlertsCard in AlertsRow), from the earlier page "Home - First cash out".

   Everything is in the Home's own system (home.css): Figma pixels times --u, placed with at(), the type scale and the shared palette. The
   popups are the onboarding's (.ob-pop: the dim, the body that fits the screen, the pop in); their own look is app/first-cash.css. The
   words and amounts are FLOW.cash (design-system/onboarding-flow.json). */
import { html, useRef, useState, useEffect, useLayoutEffect } from "../../vendor/htm-preact.js";
import { firstCash, hooks, CASH, GOAL, progressOf, toGo } from "../core/first-cash.js";
import { hooks as obHooks, onboarding, MISSIONS, payOf, rich, cardCash } from "../core/onboarding.js";
import { FLOW } from "../core/onboarding-flow.js";
import { remaining, hm } from "../core/clock.js";
import { cashout } from "../core/cashout.js";
import { player, become, startAs } from "../core/player.js";
import { fmt } from "../core/format.js";
import { debug } from "../core/debug.js";
import { useStore } from "../core/store.js";
import { press } from "../ui/kit.js";
import { rectOf, flyTo } from "../ui/fly.js";
import { A, H, at, fold, CloseIcon, WaitLine, VideoIcon } from "../ui/onboarding-parts.js";
import { ClockIcon } from "../ui/screen-head.js";
import { useFit, useShown, onboardingStory } from "./onboarding-ui.js";
import { whole } from "./cashout-ui.js";

const BILL = H("cash.webp");
const FC = (f) => "assets/first-cash/" + f, HC = (f) => "assets/home-current/" + f;
// the bills fly to the end of the bar's fill (scrolled out of sight, the page brings it back first: inSight in ui/fly.js)
const toBar = (from, n) => flyTo(from, '[data-fc="bar"]', n, BILL);
hooks.rect = rectOf;
hooks.fly = toBar;
obHooks.flyCash = toBar;   // the onboarding's cash, the same way

const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

export function useFirstCash() {
  useStore(firstCash);
  useStore(cashout);
  return firstCash.state;
}

/* ---------- the components, as Figma would name them ---------- */

/** the bell (Figma "First cash out/Bell"): Look Gold on the card and the ask, Look Phone (look="phone", blue) on the phone's ask and
    the notifications popup, Look White (look="white") on the alerts bar of the Home as it is today */
export const Bell = ({ x, y, w = 84, look = "gold" }) => html`<svg class=${"f fc-bell" + (look === "gold" ? "" : " " + look)} style=${at(x, y, w, w)} viewBox="0 0 24 24" aria-hidden="true">
  <path class="body" d="M12 2.2a1.6 1.6 0 0 1 1.6 1.6v.5a6.4 6.4 0 0 1 4.9 6.2v3.7l1.8 2.7a.9.9 0 0 1-.75 1.4H4.45a.9.9 0 0 1-.75-1.4l1.8-2.7v-3.7a6.4 6.4 0 0 1 4.9-6.2v-.5A1.6 1.6 0 0 1 12 2.2z" />
  <path class="clap" d="M9.4 19.4h5.2a2.6 2.6 0 0 1-5.2 0z" />
</svg>`;

/** what a notifications ask pays (Figma "First cash out/Reward chip"): Size Card on the Turn on alerts card, Size Big (big) on Earn More
    With Notifications and Attention!; amount: the words, "+$0.50" */
export const RewardChip = ({ x, y, amount, big = false, fc }) => big
  ? html`<span class="f fc-chip big" style=${at(x, y, 300, 110)} data-fc=${fc}><span class="t c" style=${at(0, 21, 300, null, 52)}>${amount}</span></span>`
  : html`<span class="f fc-chip" style=${at(x, y, 214, 80)} data-fc=${fc}><span class="t c" style=${at(0, 15, 214, null, 42)}>${amount}</span></span>`;

/** two sparkles by the $10 (they twinkle) */
const Sparkles = () => html`<span class="fc-sparks" aria-hidden="true">
  <svg class="f" style=${at(998, 4, 30, 30)} viewBox="0 0 10 10"><path d="M5 0C5.4 3.6 6.4 4.6 10 5 6.4 5.4 5.4 6.4 5 10 4.6 6.4 3.6 5.4 0 5 3.6 4.6 4.6 3.6 5 0z" /></svg>
  <svg class="f" style=${at(880, 62, 22, 22)} viewBox="0 0 10 10"><path d="M5 0C5.4 3.6 6.4 4.6 10 5 6.4 5.4 5.4 6.4 5 10 4.6 6.4 3.6 5.4 0 5 3.6 4.6 4.6 3.6 5 0z" /></svg>
</span>`;

/** the progress bar of the first cash out (Figma "First cash out/Progress bar", Part=Track and Part=Fill): the track at its full length,
    the fill as long as the cash so far (never under 6 %, so a start shows), each part with its one colour. The bills fly to the fill's
    end (data-fc="bar", a place, not drawn) */
export const ProgressBar = ({ x, y, w, h, done }) => {
  const d = Math.max(0.06, Math.min(1, done));
  return html`
    <span class="f fc-track" style=${at(x, y, w, h)}></span>
    <span class="f fc-fill" style=${at(x, y, w * d, h)}></span>
    <span class="f fc-tip" style=${at(x + w * d - h, y, h, h)} data-fc="bar"></span>`;
};

/** the bar under the top strip (Figma "First cash out/Bar"). State Progress: First cash out, the bar with its %, the $10; State Ready
    (the cash has reached $10): Ready!, the bar full with Cash out and the amount, the $10. Pressed, it opens the Cash out sheet (locked
    under $10, it says how far there is to go). pct: the % (text), done: 0 to 1, amount: the balance (Ready's), goal: "$10" */
export function FirstCashBar({ ready = false, pct = "0%", done = 0, amount = "$0.00", goal = "$10", bump = 0, onOpen }) {
  const B = CASH.bar;
  // bump: cash has landed (a count), and the bar gives a little: a glow that plays again for each
  return html`<button class=${"hm-btn fc-bar" + (ready ? " ready" : "")} data-fc="row"
      aria-label=${ready ? `${B.ready} ${B.action} ${amount}` : `${B.title}: ${pct} of ${goal}`} onClick=${press(onOpen)}>
    <span class=${"t fc-title" + (ready ? " ok" : "")} style=${at(34, 24, null, null, 36)}>${ready ? B.ready : B.title}</span>
    <${ProgressBar} x=${336} y=${24} w=${540} h=${48} done=${ready ? 1 : done} />
    <span class="t c fc-pct" style=${at(336, 24, 540, 48, 36)}>${ready ? `${B.action} ${amount}` : pct}</span>
    <span class="t c fc-goal" style=${at(890, 0, 130, 96, 60)}>${goal}</span>
    <${Sparkles} />
    ${bump ? html`<i class="fc-glow" key=${bump}></i>` : null}
  </button>`;
}

/** the Turn on alerts card (Figma "First cash out/Alerts card"): the bell, the words, what it pays and a red dot; pressed, the ask */
export function AlertsCard({ amount = "+$0.50", onOpen }) {
  return html`<button class="hm-btn hm-sec fc-alerts" data-fc="alerts" aria-label=${`${CASH.alerts.card}: ${amount}`} onClick=${press(onOpen)}>
    <${Bell} x=${34} y=${22} w=${84} />
    <span class="t fc-alerts-word" style=${at(142, 34, null, null, 48)}>${CASH.alerts.card}</span>
    <${RewardChip} x=${782} y=${24} amount=${amount} />
    <i class="f fc-dot" style=${at(1004, -12, 40, 40)}></i>
  </button>`;
}

/** what a popup pays, with the bills right after it (the cash popup's gold, the notifications popup's blue): the two in one row across
    the card, centred, so the bills keep their place by the words however wide they are (Figma: 25 after the text, 1.27 times as
    tall as the figures, centred on them; app/first-cash.css). cls: the amount's look; fc: its data-fc */
const Amount = ({ y, cls, fc, children }) => html`<p class="t fc-amount" style=${at(59, y, 956, 176, 100)} data-fc=${fc}>
  <span class=${cls}>${children}</span><img class="fc-amount-bills" src=${FC("bills.webp")} alt="" />
</p>`;

/** Earn more with Notifications (Figma "First cash out/Notifications popup", the frame 46207 on "Home - First cash out current"): the fox
    with the phone over the green and blue head of the white card, what it pays (the bills by it), why (the bulb's note), Turn on
    notifications with the phone's bell, and Get $0.50. No X: the dim round it is the way out (a tap off the card, onClose). Placed in a
    body 1790 Figma pixels tall, from the fox's top (the frame's y 311) */
export function NotifyPopup({ amount = "$0.50", live = true, off = false, onTurnOn, onClose }) {
  const W = CASH.alerts, on = useShown(), k = useFit(1790);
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
      <${Amount} y=${994} cls="fc-notify-amount" fc="notify">+${amount}</${Amount}>
      <span class="f fc-note-box" style=${at(129, 1228, 817, 170)}></span>
      <${Bulb} x=${161} y=${1255} />
      <p class="t mid fc-note" style=${at(308, 1255, 624, 115, 42)}>${W.note}</p>
      <${Bell} x=${196} y=${1420} w=${80} look="phone" />
      <p class="t c mid fc-turn-line" style=${at(196, 1410, 780, 100, 60)}>${W.line}</p>
      <button class=${"f ob-btn pop-btn go fc-turn" + (off ? "" : " hint")} style=${at(129, 1551, 817, 184)} disabled=${off} onClick=${press(onTurnOn)}>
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
      <${Bell} x=${497} y=${56} w=${80} look="phone" />
      <p class="t c fc-sys-title" style=${at(179, 170, 716, null, 48)}>${W.title}</p>
      <button class="f fc-sys-btn fc-allow" style=${at(179, 420, 716, 130)} disabled=${off} onClick=${press(onAllow)}><span class="t c" style=${at(0, 37, 716, null, 42)}>${W.allow}</span></button>
      <button class="f fc-sys-btn" style=${at(179, 575, 716, 130)} disabled=${off} onClick=${press(onDeny)}><span class="t c" style=${at(0, 37, 716, null, 42)}>${W.deny}</span></button>
    </div>
  </div>`;
}

/** Attention! (Figma "First cash out/Attention"): the phone was told no, so it will not ask again; the way is its settings. The reward
    line says what turning them on pays. Open Settings and the X */
export function Attention({ amount = "$0.50", live = true, off = false, onSettings, onClose }) {
  const W = CASH.alerts.attention, on = useShown(), k = useFit(1000);
  return html`<div class=${"ob-pop fc-pop" + (on && live ? " on" : "")} role="dialog" aria-modal="true" aria-label=${W.title}>
    <div class="ob-pop-body" style=${`--k:${k};--bh:1000`}>
      <span class="f fc-card" style=${at(59, 0, 956, 1000)} data-fc="attention"></span>
      <button class="f ob-x fc-x" style=${at(925, 35, 62, 62)} aria-label=${CASH.alerts.close} disabled=${off} onClick=${press(onClose)}><${CloseIcon} /></button>
      <h2 class="t c fc-warn" style=${at(59, 70, 956, null, 100)}>${W.title}</h2>
      <p class="t c fc-text" style=${at(139, 260, 796, null, 42)}>${W.text}</p>
      <${RewardChip} big x=${387} y=${520} amount=${"+" + amount} />
      <button class=${"f ob-btn pop-btn go fc-settings" + (off ? "" : " hint")} style=${at(129, 740, 817, 160)} disabled=${off} onClick=${press(onSettings)}>
        <span class="lbl">${W.action}</span>
      </button>
    </div>
  </div>`;
}

/** the cash popup (Figma "First cash out/Cash popup", the frames "Congrats_cash" 42618 and 44418): the light rays, the fox on the bills
    over the purple card, the title, the amount in gold with the bills by it, a line and the green button. Kind Welcome: the onboarding's
    welcome reward in cash (Welcome Reward, +$0.50 counting up, Claim Now!, a video first when one is ready: ad); Kind Congrats: the first
    cash out is ready (Congrats, the balance, Cash Out Now!; a tap off the card goes back to the Home). A body 1766 Figma pixels tall, from
    the fox's top (the frame's y 335); the rays go up from it */
export function CashPopup({ kind = "Congrats", amount = "$10.15", live = true, off = false, ad = false, fly, onAction, onContinue }) {
  const welcome = kind === "Welcome", W = welcome ? CASH.reward : CASH.unlocked, on = useShown(), k = useFit(1766);
  return html`<div class=${"ob-pop fc-pop fc-cpop" + (on && live ? " on" : "")} role="dialog" aria-modal="true" aria-label=${W.title}
      onClick=${(e) => { if (onContinue && !e.target.closest(".fc-cpop-card, button")) onContinue(); }}>
    <div class="ob-pop-body" style=${`--k:${k};--bh:1766`}>
      <img class="f fc-rays" style=${at(-3, -335, 1080, 911)} src=${FC("rays.webp")} alt="" />
      <span class="f fc-cpop-card" style=${at(59, 360, 956, 1406)}></span>
      <img class="f fc-art" style=${at(124, 0, 832, 720)} src=${FC("cash-fox.webp")} alt="" data-fly=${fly} />
      <h2 class="t c fc-cpop-title" style=${at(59, 750, 956, 142, 100)}>${W.title}</h2>
      <${Amount} y=${970} cls="fc-gold">${amount}</${Amount}>
      <p class="t c fc-cpop-text" style=${at(139, 1211, 803, 138, 52)}>${W.text}</p>
      <button class=${"f ob-btn pop-btn claim fc-cpop-btn" + (welcome ? "" : " fc-cashnow") + (ad ? " ad" : "") + (off ? "" : " hint")} style=${at(132, 1497, 817, 184)}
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

/** the first cash out's progress bar on the Home as it is today (Figma "Current UI/Progress bar", Part=Track and Part=Fill): the Track at
    its full length, the Fill (the green, lit along its top) as long as the cash so far, never shorter than it is tall. On Bar (the bar on
    the Home: the bills fly to the Fill's end, data-fc="bar") or Sheet (the Oh no! sheet's, the Fill inside the Track by 2). to: [x, w],
    where it goes and how long it is in the head folded (the bar's Size=Small: it folds with --hp) */
export const CashProgress = ({ x, y, w, h, done, on = "Bar", to = null }) => {
  const bar = on === "Bar", i = bar ? 0 : 2;
  const parts = (x, w) => { const fw = w - 2 * i, d = Math.max(h / w, Math.min(1, done));
    return [[x, y, w, h], [x + i, y + i, fw * d, h - 2 * i], [x + fw * d - h, y, h, h]]; };
  const a = parts(x, w), b = to ? parts(to[0], to[1]) : a, place = (k) => (to ? fold(a[k], b[k]) : at(...a[k]));
  return html`
    <span class=${"f fc-ctrack" + (bar ? "" : " on-sheet")} style=${place(0)}></span>
    <span class="f fc-cfill" style=${place(1)}></span>
    ${bar ? html`<span class="f fc-tip" style=${place(2)} data-fc="bar"></span>` : null}`;
};

/** the bar to the first cash out under the top card (Figma "Current UI/First cash out bar", in the frame "homescreen" 49154 at 21, 323):
    First Cash Out, the progress bar with the % (the cash, once ready: State Ready) and the $10 in gold. Pressed, it opens the first cash
    out's sheet. x, y: where it is on the Home. Size Small (the frame "homescreen" 48551, the head folded as the page scrolls): 993 wide,
    under the small top card, its parts closer; it folds there with --hp (0 Full, 1 Small) from where it is to small: [x, y] */
export function CashBar({ x = 21, y = 323, small = [40, 291], ready = false, pct = "0%", done = 0, amount = "$0.00", goal = "$10", bump = 0, onOpen }) {
  const B = CASH.bar;
  return html`<button class=${"f hm-btn fc-cbar" + (ready ? " ready" : "")} style=${fold([x, y, 1038, 116], [small[0], small[1], 993, 116])} data-fc="row"
      aria-label=${ready ? `${B.current}: ${amount}, ${B.action}` : `${B.current}: ${pct} of ${goal}`} onClick=${press(onOpen)}>
    <span class="t mid fc-cbar-title" style=${fold([48, 30, null, 53], [46, 30, null, 53], 42)}>${B.current}</span>
    <${CashProgress} x=${367} y=${30} w=${461} h=${53} done=${ready ? 1 : done} to=${[376, 383]} />
    <span class="t c mid fc-cbar-count" style=${fold([503.7, 30, 236, 53], [449.5, 30, 236, 53], 42)}>${ready ? amount : pct}</span>
    <span class="t c mid fc-gold" style=${fold([857, 3, 141, 91], [827, 3, 120, 91], 72)}>${goal}</span>
    ${bump ? html`<i class="fc-glow" key=${bump}></i>` : null}
  </button>`;
}

const words = (str) => rich(str).map(([t, b]) => (b ? html`<b>${t}</b>` : t));

/** a task on the card (Figma "Current UI/Cash task"): what it pays on its light green panel, what to do, and Go! (blue) or Claim! (green,
    with the video tag when it plays one first); Claimed (Claimed! over the green veil) once claimed. Only the task the onboarding is on
    can be pressed. i: the task, or null for Mission complete (the bonus); y: where on the card; lit: the coach is on it */
export function CashTask({ s, i, y, lit }) {
  const C = CASH.card, bonus = i == null, st = bonus ? "claim" : s.m[i];
  const done = st === "claimed", claim = st === "claim", now = bonus || i === s.t;
  const ad = claim && onboarding.videoReady, hint = claim && now && !s.busy;
  const press_ = () => (bonus ? onboarding.claimComplete() : onboarding.pressTask());
  return html`<div class=${"f fc-task" + (done ? " done" : "")} style=${at(36, y, 964, 140)} data-ob=${lit ? "lit" : null}>
    <span class="f fc-task-panel" style=${at(0, 0, 190, 140)}></span>
    <span class="t c mid fc-task-pay" style=${at(0, 0, 190, 140, 60)} data-fly=${bonus ? "complete" : "task" + i}>${fmt.cash(payOf(s, bonus ? undefined : i))}</span>
    <span class="t mid fc-task-what" style=${at(224, 0, 470, 140, 42)}><span>${words(bonus ? FLOW.complete.title : C.tasks[i])}</span></span>
    ${done ? html`
      <span class="f fc-task-veil" style=${at(0, 0, 964, 140)}></span>
      <span class="t c mid fc-task-claimed" style=${at(700, 0, 240, 140, 42)} role="status">${C.claimed}</span>`
    : html`<button class=${"f ob-btn fc-task-btn " + (claim ? "claim" : "go") + (ad ? " ad" : "") + (hint ? " hint" : "")} style=${at(713, 20, 227, 102)}
        data-coach=${lit ? "go" : null} disabled=${!now || s.busy || st === "next"} aria-label=${(claim ? C.claim : C.go) + (ad ? ", watch a video" : "")} onClick=${press(press_)}>
        <span class="lbl">${claim ? C.claim : C.go}</span>${ad ? html`<${VideoIcon} x=${168} y=${-4} />` : null}
      </button>`}
  </div>`;
}

/** the card of the cash onboarding (Figma "Current UI/Cash card", in "homescreen" 49154 at 20, 997): the fox, the time left, Get your
    first $5 and the cash so far on its bar, then the three tasks (CashTask), all of them in sight; once they are claimed, Mission
    complete alone. s: the onboarding's state */
export function CashCard({ s }) {
  const C = CASH.card, { paid, total } = cardCash(s), bonus = s.card === "complete";
  const rows = bonus ? [null] : MISSIONS.map((_, i) => i), h = 344 + rows.length * 157 + 35;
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
    <span class="f fc-ccard-track" style=${at(462, 238, 338, 43)}></span>
    <span class="f fc-ccard-fill" style=${at(462, 238, Math.max(43, 338 * Math.min(1, paid / total)), 43)}></span>
    <span class="t c mid fc-ccard-paid" style=${at(820, 222, 160, 60, 42)}>${fmt.cash(paid)}</span>
    ${rows.map((i, k) => html`<${CashTask} key=${i == null ? "bonus" : i} s=${s} i=${i} y=${361 + 157 * k} lit=${i === lit} />`)}
  </div>`;
}

/** Turn on alerts on the Home as it is today (Figma "Current UI/Alerts bar", in "homescreen" 38588 under the card): the bell, the words
    and what it pays; pressed, the ask */
export function AlertsBar({ amount = "+$0.50", onOpen }) {
  return html`<button class="hm-btn fc-abar" data-fc="alerts" aria-label=${`${CASH.alerts.card}: ${amount}`} onClick=${press(onOpen)}>
    <${Bell} x=${44} y=${18} w=${80} look="white" />
    <span class="t mid" style=${at(162, 0, null, 116, 42)}>${CASH.alerts.card}</span>
    <span class="f fc-abar-chip" style=${at(749, 15, 227, 85)}><span class="t c mid" style=${at(0, 0, 227, 85, 42)}>${amount}</span></span>
  </button>`;
}

/* ---------- the first cash out's sheet (Figma "Home - First cash out current": Well done! 50453, Oh no! 52903) ----------
   It comes up from the bottom over the dimmed Home: the fox over its top, the hero (the cash, in green from $10 as Well done!, in navy
   under it as Oh no! with the bar and what is left), the line about the coins turning into cash, and what to do. Placed in the frame's own
   Figma pixels (1074 wide, 2394 tall), anchored at the bottom: on a shorter screen it is drawn smaller, whole; the light sheet behind it
   runs to the screen's edges. */
const SHEET_TOP = 653;
export function FirstCashSheet({ ready = false, cash = "$4.10", done = 0.41, goal = "$10", left = "$5.90", time = "3h 45m", live = true, onCashOut, onHistory, onClose }) {
  const S = CASH.sheet, W = ready ? S.done : S.short, on = useShown(), k = useSheetFit();
  const info = S.info.split(/(\{coin\}|\{bills\})/).map((p) => p === "{coin}" ? html`<img class="fc-inline" src=${H("top-coin.png")} alt="coins" />`
    : p === "{bills}" ? html`<img class="fc-inline bills" src=${FC("bills.webp")} alt="cash" />` : words(fill(p, { time })));
  const iy = ready ? 1633 : 1473;   // the line about the coins
  return html`<div class=${"fc-sheet-wrap" + (on && live ? " on" : "")} role="dialog" aria-modal="true" aria-label=${W.eyebrow}>
    <div class="fc-sheet-dim" onClick=${press(onClose)}></div>
    <div class="fc-sheet-bg" style=${`--top:${(2394 - SHEET_TOP) * k}`}></div>
    <div class="fc-sheet-body" style=${`--k:${k}`}>
      <img class="f fc-sheet-pattern" style=${at(0, 1904, 1074, 490)} src=${FC("sheet-pattern.webp")} alt="" />
      ${ready ? html`<img class="f fc-art" style=${at(38, 47, 960, 684)} src=${FC("sheet-fox-done.webp")} alt="" />`
        : html`<img class="f fc-art" style=${at(138, 157, 790, 579)} src=${FC("sheet-fox-ohno.webp")} alt="" />`}
      <span class="f fc-grab" style=${at(455, 692, 165, 19)}></span>
      <span class=${"f fc-hero" + (ready ? " done" : "")} style=${at(23, 783, 1029, 651)}></span>
      <p class="t c mid fc-sheet-w" style=${at(23, 885, 1029, 65, 48)}>${W.eyebrow}</p>
      <p class="t c mid fc-sheet-cash" style=${at(23, 1040, 1029, 106, 100)}>${cash}</p>
      ${ready ? html`<p class="t c mid fc-sheet-w" style=${at(23, 1254, 1029, 65, 48)}>${W.sub}</p>
        <button class="f fc-history" style=${at(401, 1462, 273, 95)} onClick=${press(onHistory)}>
          <svg class="f" style=${at(27, 26, 43, 43)} viewBox="0 0 43 43" aria-hidden="true"><path d="M7 5H31.36L38 11.56V40H7Z M15 16.29H29 M15 23.29H29 M15 30.29H24" /></svg>
          <span class="t c mid" style=${at(95, 19, 160, 57, 36)}>${W.history}</span>
        </button>`
      : html`<${CashProgress} x=${98} y=${1191} w=${878} h=${74} done=${done} on="Sheet" />
        <p class="t c mid fc-sheet-w" style=${at(98, 1191, 878, 74, 48)}>${cash} / ${goal}</p>
        <p class="t c mid fc-sheet-w" style=${at(23, 1301, 1029, 57, 48)}>${fill(W.left, { left })}</p>`}
      <span class="f fc-info" style=${ready ? at(26, iy, 1026, 212) : at(23, iy, 1029, 523)}></span>
      <${Bulb} x=${78} y=${iy + 48} />
      <p class="t mid fc-info-t" style=${at(222, iy + 30, 798, 152, 42)}><span>${info}</span></p>
      ${ready ? html`<button class="t c mid fc-keep" style=${at(237, 1945, 600, 100, 52)} onClick=${press(onClose)}>${W.secondary}</button>
        <button class="f ob-btn pop-btn go fc-sheet-go" style=${at(129, 2086, 817, 184)} onClick=${press(onCashOut)}><span class="lbl">${W.primary}</span></button>`
      : html`<p class="t c mid fc-info-h" style=${at(23, 1695, 1029, 57, 42)}>${W.play}</p>
        <img class="f" style=${at(145, 1790, 784, 170)} src=${FC("games.webp")} alt="" />
        <button class="f ob-btn pop-btn go fc-sheet-go" style=${at(129, 2086, 817, 184)} onClick=${press(onClose)}><span class="lbl">${W.primary}</span></button>`}
    </div>
  </div>`;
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
   bar), Compact (the cash nears $10: the bar to the first cash out), Gift (as a locked phone shows it: the line alone). They slide down
   over the app; a tap puts one away. Drawn 1481 Figma pixels wide, as the design, scaled to the screen less 2 x 19 */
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

/** the bar as the run says (Home/Screen puts it under the top strip); null when there is none (another player, or after the first cash out) */
export function FirstCashRow() {
  const s = useFirstCash(), c = cashout.state;
  const last = useRef(c.balance), bump = useRef(0);
  if (c.balance > last.current) bump.current++;   // cash has landed: the bar gives a little (.fc-bar's pulse plays again)
  last.current = c.balance;
  if (!s || s.paid) return null;
  const done = progressOf();
  return html`<div class="fc-row"><${FirstCashBar} ready=${firstCash.ready} pct=${Math.floor(done * 100) + "%"} done=${done}
    amount=${fmt.cash(c.balance)} goal=${whole(GOAL)} bump=${bump.current} onOpen=${() => cashout.open()} /></div>`;
}

/** the Turn on alerts card while it is wanted: the run asked once, notifications are not on, no first cash out yet */
export function AlertsRow() {
  const s = useFirstCash();
  if (!s || s.paid || !s.asked || s.notif === "on") return null;
  return html`<${AlertsCard} amount=${"+" + fmt.cash(CASH.alerts.amount)} onOpen=${() => firstCash.ask("card")} />`;
}

/** the bar on the Home as it is today (screens/home-current.js puts it under the top card, at y): null when there is none (another
    player, or after the first cash out). Pressed, the first cash out's sheet */
export function CurrentCashBar({ y }) {
  const s = useFirstCash(), c = cashout.state;
  const last = useRef(c.balance), bump = useRef(0);
  if (c.balance > last.current) bump.current++;   // cash has landed: the bar gives a little (.fc-glow plays again)
  last.current = c.balance;
  if (!s || s.paid) return null;
  const done = progressOf();
  return html`<${CashBar} y=${y} ready=${firstCash.ready} pct=${Math.floor(done * 100) + "%"} done=${done} amount=${fmt.cash(c.balance)}
    goal=${whole(GOAL)} bump=${bump.current} onOpen=${() => firstCash.openCash()} />`;
}

/** Turn on alerts on the Home as it is today, while it is wanted: the run asked once, notifications are not on, no first cash out yet */
export function CurrentAlerts() {
  const s = useFirstCash();
  if (!s || s.paid || !s.asked || s.notif === "on") return null;
  return html`<section class="hc-k hc-alerts"><${AlertsBar} amount=${"+" + fmt.cash(CASH.alerts.amount)} onOpen=${() => firstCash.ask("card")} /></section>`;
}

// what is shown stays a moment after it goes, so it can slide or fade out: [the value to draw, whether it is still on]
function useLinger(value, ms = 350) {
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
  return html`<${FirstCashSheet} ready=${firstCash.ready} cash=${fmt.cash(b)} done=${progressOf()} goal=${whole(GOAL)} left=${fmt.cash(toGo())}
    time=${hm(remaining("convert"))} live=${live} onCashOut=${() => firstCash.sheetCashOut()} onHistory=${() => firstCash.sheetHistory()} onClose=${() => firstCash.closeSheet()} />`;
}

/** the phone's notification as the run says (core/first-cash.js, push): the card's cash so far after a claim, the cash near $10 */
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

/** the layer over the Home: the ask, the phone's ask, Attention!, the settings opening, Congrats, the first cash out's sheet, and the
    phone's notifications over all of it */
export function FirstCashLayer() {
  const s = useFirstCash(), c = cashout.state, amount = fmt.cash(CASH.alerts.amount);
  if (!s) return null;
  const kind = s.popup || null, off = s.busy;
  return html`<div class="ob-layer fc-layer">
    ${kind === "notify" && html`<${NotifyPopup} amount=${amount} off=${off} onTurnOn=${() => firstCash.turnOn()} onClose=${() => firstCash.close()} />`}
    ${kind === "system" && html`<${SystemAsk} off=${off} onAllow=${() => firstCash.allow()} onDeny=${() => firstCash.deny()} />`}
    ${kind === "attention" && html`<${Attention} amount=${amount} off=${off} onSettings=${() => firstCash.openSettings()} onClose=${() => firstCash.close()} />`}
    ${kind === "congrats" && html`<${CashPopup} amount=${fmt.cash(c.balance)} onAction=${() => firstCash.cashOutNow()} onContinue=${() => firstCash.dismiss()} />`}
    ${s.wait === "settings" && html`<${WaitLine} line=${CASH.alerts.attention.wait} />`}
    <${SheetHost} s=${s} />
    <${PushHost} s=${s} />
  </div>`;
}

/* ---------- Play on the website: what a player taps next ----------
   The onboarding's own story (screens/onboarding-ui.js), and this run's: the tour of the head, the card lit and the coach (a tap
   anywhere), the card's Go! and Claim!, Turn on notifications' Get $0.50, Allow, Open Settings, Cash Out Now!, the sheet's Cashout, and
   on the Cash out sheet Done. Under $10, once the card is done with, the bar once: the Oh no! sheet, read a moment, and Back to Home.
   "done" once the first cash out is made. */
function firstCashStory() {
  const q = (sel) => document.querySelector(sel), ob = onboardingStory();
  let looked = false, seen = 0;   // the bar pressed under $10 once; when the sheet came up
  return () => {
    const s = firstCash.state, c = cashout.state;
    if (!s) return "done";
    if (c.cashing) return null;
    if (c.view === "success") return q(".cox.on .co-btn-filled");
    if (s.paid) return "done";
    if (c.view) return firstCash.ready ? q(".cox.on .co-btn-filled") : q(".cox.on .co-btn:not(.co-btn-filled)");
    if (s.sheet) {   // read a moment first
      if (!seen) seen = Date.now();
      return Date.now() - seen > (firstCash.ready ? 1500 : 2500) ? q(".fc-sheet-wrap.on .fc-sheet-go") : null;
    }
    seen = 0;
    if (s.busy || s.wait) return null;
    if (s.popup === "notify") return q(".fc-pop.on .fc-turn");
    if (s.popup === "system") return q(".fc-pop.on .fc-allow");
    if (s.popup === "attention") return q(".fc-pop.on .fc-settings");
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
   "First cash out" in the debug dashboard: be the cash onboarding's player at a point of the bar (FLOW.cash.scenarios: none done, a few
   done, nearly there, ready, after the first cash out). While that player plays, three more: the notifications as they would be (not
   asked yet, off: the Turn on alerts bar, on), "make it happen": the Home's coins converting in 3 s (the bar moves) and the app opening
   again (Congrats again while the first cash out waits), and the phone's notifications, each shown now. What it returns is how the web-app page runs it (core/embed.js, ?flow=firstcash).
   main.js calls it once. */
export function firstCashFeature(nav) {
  const groups = () => {
    const s = firstCash.state, mine = player.scenario === "cash" && !!s;
    debug.set("firstcash", { title: "First cash out", scope: ["/"], items: Object.entries(CASH.scenarios).map(([id, sc]) => ({
      label: sc.name, pick: mine && s.scenario === id, run: () => startAs(nav, "cash", id) })) });
    if (!mine) { debug.remove("firstcash-alerts"); debug.remove("firstcash-try"); debug.remove("firstcash-push"); return; }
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
  };
  groups();
  firstCash.subscribe(groups);
  player.subscribe(groups);
  return { id: "firstcash", name: "First cash out", machine: firstCash, scenario: () => firstCash.state && firstCash.state.scenario,
    setup: () => become("cash"), story: firstCashStory };
}
