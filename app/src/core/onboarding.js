/* The onboarding on the real Home: a new player's first minutes, paying real cash (the player "First-time player", core/player.js, whose
   first cash out's run, core/first-cash.js, starts it). It is a small state machine; the screens only draw what it says and call its
   actions: the card on the Home is CashCard (screens/first-cash-ui.js), the dim with its coach lines, the welcome reward and the waits over
   the Home are OnboardingLayer (screens/onboarding-ui.js). A run starts with onboarding.start(at) and ends with stop() (a player of a week
   has none). Everything that waits checks that its run is still the current one, so starting again cancels the old.

   card:    "tasks" | "complete" | null     the card on the Home: the tasks in sets of three (FLOW.cash.card.set), a set all in sight,
                                            the next set once its three are claimed; then Mission complete alone; null once Mission
                                            complete is claimed, the card's $5 collected: the card goes (and Congrats says so: popup)
   t, m[i]: the task the run is on (its set is the one on the card, setOf), and where each is: "next" (it has just come in; the first
            of a set: the whole set is coming in), "go" (Go!), "claim" (played: Claim!, with a video), "claimed" (Claimed!)
   step:    null | "tour" (first: the dim with a part of the Home's head lit, a line, Tap to go NEXT; tour: which of the three,
            FLOW.cash.tour.lines) | "intro" (the card lit until a tap) | "coach" (the task lit, its line, the hand on its button: the first
            and the second task have one) | "bar" (after the welcome reward: the first cash out's bar lit and a line)
   popup:   null | "reward" | "collected"   the welcome reward; Congrats with the card's $5, once Mission complete is claimed and the card
                                            has gone (not when the first cash out is ready then: its own Congrats comes)
   wait:    null | "store" | "ad"           over the dim: the game opening in the App Store, a rewarded video playing
   coins:   the coin balance (the Home's coins turn into cash: core/first-cash.js)
   The welcome reward, the tasks and Mission complete pay cash (FLOW.cash), which flies as bills to the first cash out's bar and to the
   card's own bar (hooks.flyCash) and lands in the wallet (core/cashout.js). After the welcome reward the coach points at the bar (a tap
   anywhere goes on), then the notifications are asked for (hooks.alerts), then Task 2. With no video ready (the debug switch noAd, or offline) every button
   with the video icon loses it and claims at once. */
import { FLOW } from "./onboarding-flow.js";
import { cashout } from "./cashout.js";
import { createStore } from "./store.js";

/* The words, amounts and scenarios are not written here: they are in design-system/onboarding-flow.json, which
   tools/build.py copies into onboarding-flow.js. Change the flow there. This file is what happens, in what order. */
/** a flow string with its emphasis: "Play **10 levels** in *Kitchen Ninja*" is [["Play "], ["10 levels", "strong"], [" in "], ["Kitchen Ninja", "em"]] */
export function rich(str) {
  return str.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).filter(Boolean).map((t) =>
    t.startsWith("**") ? [t.slice(2, -2), "strong"] : t.startsWith("*") ? [t.slice(1, -1), "em"] : [t]);
}

const CASH = FLOW.cash;
/** the card's tasks, by number (0: the welcome bonus), and how many come in at once: a set */
export const TASKS = CASH.card.tasks.map((_, i) => i);
export const SET = CASH.card.set, SETS = TASKS.length / SET;
/** the set the run is on: the tasks on the card */
export const setOf = (s) => { const k = Math.floor(s.t / SET) * SET; return TASKS.slice(k, k + SET); };

let S = null;                       // this run
let runs = 0;
const store = createStore(), emit = store.emit;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const alive = (s) => S === s;

// is a rewarded video ready? Not when the debug switch says the ad network has none, nor offline. Coming back online redraws the card.
let noAd = false;
const videoReady = () => !noAd && navigator.onLine !== false;
addEventListener("online", emit);
addEventListener("offline", emit);

// what only the screen can do: where something is (a rect in the page, or null), flying bills from there to the bars (flyCash), and the
// ask for notifications (alerts: core/first-cash.js answers it, once the player has answered), and whether the first cash out is ready
// (ready: core/first-cash.js)
export const hooks = { rect: () => null, flyCash: () => Promise.resolve(), alerts: () => Promise.resolve(false), ready: () => false };

function fresh(at) {
  return { id: ++runs, at, coins: CASH.coins, card: "tasks", t: 0, m: TASKS.map(() => "go"), step: null, tour: 0,
    popup: null, wait: null, busy: false, flying: false, next: null };
}

const T = { claimed: 1300, next: 800, store: 2200, video: 1900, collected: 600 };

// the bills fly to the bars, and the wallet has the cash once they have landed
async function flyCash(s, from, amount) {
  s.flying = true; emit();
  await hooks.flyCash(from, CASH.fly);
  if (!alive(s)) return;
  cashout.credit(amount); s.flying = false; emit();
}
/** what a task pays, in dollars; i null: Mission complete's */
export const payOf = (i) => (i == null ? CASH.complete : CASH.missions[i]);
/** the card: what it has paid so far, what it pays in all ($5) and how many of its claims are left (the tasks, then Mission complete) */
export function cardCash(s) {
  const done = !!s && !s.card;   // Mission complete claimed: the card has gone
  const paid = (s ? s.m.reduce((n, st, i) => n + (st === "claimed" ? CASH.missions[i] : 0), 0) : 0) + (done ? CASH.complete : 0);
  const left = s ? s.m.filter((st) => st !== "claimed").length + (done ? 0 : 1) : 0;
  return { paid: Math.round(paid * 100) / 100, total: CASH.missions.reduce((n, x) => n + x, 0) + CASH.complete, left };
}

// a rewarded video stands in for the ad; the reward unlocks when it ends. No video ready: nothing to watch, the reward comes at once
async function video(s) {
  if (!videoReady()) return;
  s.wait = "ad"; emit(); await sleep(T.video);
  if (alive(s)) { s.wait = null; emit(); } await sleep(250);
}

// a task is claimed: Claimed!, then the next comes in (after the welcome reward, the coach on the bar and the ask first); after the last of
// a set the next set comes in, after the last set Mission complete
async function claimed(s, i) {
  s.busy = true; s.m[i] = "claimed"; emit();
  await sleep(T.claimed); if (!alive(s)) return;
  if (i + 1 >= TASKS.length) { s.card = "complete"; s.busy = false; emit(); return; }
  if (i === 0 && !(await barCoach(s))) return;
  arrive(s, i + 1);
}
// after the welcome reward: the coach on the bar (a tap anywhere goes on), then the ask for notifications, answered or not
async function barCoach(s) {
  s.step = "bar"; s.busy = false; emit();
  await new Promise((r) => (s.next = r));
  if (!alive(s)) return false;
  s.step = null; s.busy = true; emit();
  await sleep(250); if (!alive(s)) return false;
  await hooks.alerts();
  return alive(s);
}
// the next task comes in, then Go! (with the coach when it has a line); the first of a set brings the set
async function arrive(s, i) {
  s.busy = true; s.t = i; s.m[i] = "next"; emit();
  await sleep(T.next); if (!alive(s)) return;
  s.m[i] = "go"; s.busy = false;
  if (CASH.card.lines[i]) s.step = "coach";
  emit();
}

// Go! on a game: it opens in the App Store, the player installs it and plays; back on the Home the task is done
async function play(s, i) {
  s.busy = true; s.wait = "store"; emit();
  await sleep(T.store); if (!alive(s)) return;
  s.wait = null; s.m[i] = "claim"; s.busy = false; emit();
}

// a task's Claim!: its video, then the cash
async function claimTask(s, i) {
  s.busy = true; emit();
  await video(s); if (!alive(s)) return;
  await flyCash(s, hooks.rect(`[data-fly="task${i}"]`), CASH.missions[i]);
  if (alive(s)) claimed(s, i);
}

// Mission complete's Claim!: its video, the cash, and the card goes: its $5 is collected, and Congrats says so (unless the first cash
// out is ready by then: its own Congrats comes)
async function bonus(s) {
  s.busy = true; emit();
  await video(s); if (!alive(s)) return;
  await flyCash(s, hooks.rect('[data-fly="complete"]'), CASH.complete);
  if (!alive(s)) return;
  s.card = null; emit();
  await sleep(T.collected); if (!alive(s)) return;
  if (!hooks.ready()) s.popup = "collected";
  s.busy = false; emit();
}

// the welcome reward's Claim Now!: its video, then the cash
async function claimReward(s) {
  s.busy = true; emit();
  await video(s); if (!alive(s)) return;
  const from = hooks.rect('[data-fly="reward"]');
  s.popup = null; emit();
  await flyCash(s, from, CASH.missions[0]);
  if (alive(s)) claimed(s, 0);
}

export const onboarding = {
  get state() { return S; },
  get on() { return !!S; },
  subscribe: store.subscribe,
  get version() { return store.version; },
  get noAd() { return noAd; },
  setNoAd(on) { noAd = !!on; emit(); },
  get videoReady() { return videoReady(); },

  /** the debug menu's: the card at the start of a set (0, 1, 2: its tasks, the sets before it claimed) or at Mission complete (SETS), the
      cash of the tasks claimed so far in the wallet, as if played */
  jump(k) {
    const s = S; if (!s || !s.card || s.busy || s.popup || s.wait || s.flying) return;
    const before = cardCash(s).paid, first = Math.min(k, SETS) * SET;
    s.step = null; s.next = null;
    s.card = k >= SETS ? "complete" : "tasks"; s.t = Math.min(first, TASKS.length - 1);
    s.m = TASKS.map((i) => (i < first ? "claimed" : "go"));
    cashout.credit(cardCash(s).paid - before); emit();
  },

  /** Start a run. at: "start" (the tour of the head, then the card lit and the first task) or "done" (the card's $5 collected: no card);
      coins: the coin balance it starts with (none: the flow's) */
  start(at = "start", { coins } = {}) {
    if (at !== "start" && at !== "done") throw new Error(`onboarding: no point "${at}" (start or done)`);
    onboarding.stop();
    const s = fresh(at);
    s.coins = coins ?? CASH.coins;
    if (at === "done") { s.card = null; s.t = TASKS.length - 1; s.m = TASKS.map(() => "claimed"); }
    else s.step = "tour";
    S = s; emit();
  },
  stop() {
    const had = !!S; S = null;
    if (had) emit();
  },

  // the task on the card: Go! (the welcome bonus opens its reward, a game opens in the App Store), Claim! (a video, then the cash)
  pressTask() {
    const s = S; if (!s || s.busy || s.popup || s.wait || s.step === "intro" || s.step === "tour" || s.card !== "tasks") return;
    const i = s.t, st = s.m[i];
    if (st === "go") {
      s.step = null;
      if (i === 0) { s.popup = "reward"; emit(); return; }
      play(s, i);
    } else if (st === "claim") { s.step = null; claimTask(s, i); }
  },
  rewardOk() { const s = S; if (s && s.popup === "reward" && !s.busy) claimReward(s); },
  // Congrats with the card's $5: Keep Playing, or a tap off the card, goes back to the Home
  collectedOk() { const s = S; if (s && s.popup === "collected") { s.popup = null; emit(); } },
  // Mission complete's Claim!: a video, then the cash; the card goes, then Congrats with its $5
  claimComplete() { const s = S; if (s && !s.busy && s.card === "complete") bonus(s); },
  // the tour of the head at the start: a tap anywhere goes on to its next part, then to the card lit
  tourNext() { const s = S; if (s && s.step === "tour") { if (++s.tour >= CASH.tour.lines.length) s.step = "intro"; emit(); } },
  // the card lit at the start: a tap anywhere goes on to the first task
  introNext() { const s = S; if (s && s.step === "intro") { s.step = "coach"; s.t = 0; emit(); } },
  // the coach on the bar: a tap anywhere goes on
  barNext() { const s = S; if (s && s.step === "bar" && s.next) { const go = s.next; s.next = null; go(); } },
  // the Home's coins turn into cash (core/first-cash.js): they go to 0, and how many there were is said; topUp: at least n coins (the
  // debug menu's coins to convert)
  convertCoins() { const s = S; if (!s || !s.coins) return 0; const n = s.coins; s.coins = 0; emit(); return n; },
  topUpCoins(n) { const s = S; if (s && s.coins < n) { s.coins = n; emit(); } },
};
