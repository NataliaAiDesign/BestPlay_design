/* The Home as the app looks today (Figma "Home - First cash out current", "Current UI/Home screen": the
   frames of its section "Home screen"): the app's only Home (our new Home, "Home/Screen", is in Figma only), and every flow plays here: the onboarding and the
   first cash out, the Cash out, the Referral, the Treasure Trove (through its banner and the Events tab) and the Help (through the
   Profile tab).

   Top to bottom, as the frame has it, in its own Figma pixels (1080 wide: .hc-k gives these parts --u for that width, app/home.css):
     - the head: the blue with its wave (HeadWave: Figma "wave", its three layers drawn here) and the games drawn on it (the pattern, a
       picture), the top card (TopCard: the coins, the time to the next conversion, Cash out), the first cash out's bar under it for the first-time player (CurrentCashBar, screens/first-cash-ui.js), Double Your Coins and the streak
       (pictures). Without the bar the two move up by its height and the blue with them, so its wave stays 79 under the streak
     - the Treasure Trove's banner (EventBanner: Figma "Home/Event banner"), 105 under the streak, while the event is on (for every
       player in the app, core/trove.js): it opens the event's page
     - the card, 122 under the streak (69 under the event banner): the onboarding's (CashCard, screens/first-cash-ui.js) until its $5
       is collected, or else Shortcut to big money! (a picture); the Referral's banner (InviteBanner, screens/referral-ui.js) above it
       while a friend flow is on
     - Turn on notifications (CurrentAlerts, screens/first-cash-ui.js) while the first-time player has notifications off
     - the rest of the page, the Mission Board to the games (a picture)
   The tabs (TabBar in ui/tab-bar.js, the same bar as Events', the Leaderboard's and the Profile's: Home, Cashout, Events, Leaderboard,
   Profile) stay at the foot, and a blue strip under the phone's status bar stays at the top as the page scrolls under it. The head stays at the top too, under the strip, and folds
   as the page scrolls (Head=Folded, the frame "Home · Scrolled · the head folded"): see CurrentHome.

   The parts that are not live are pictures exported from the frame (app/assets/home-current/, masters in tools/assets/home-current/):
   this UI is not built from our library. What a player can change is live: the coins, the cash, the time, the bar, the card. */
import { html, useRef, useEffect } from "../../vendor/htm-preact.js";
import { press, useEntered } from "../ui/kit.js";
import { soon } from "../ui/toast.js";
import { TabBar } from "../ui/tab-bar.js";
import { reducedMotion } from "../core/platform.js";
import { useRemaining, hm, Countdown, words } from "../core/clock.js";
import { useStore } from "../core/store.js";
import { trove, barOf } from "../core/trove.js";
import { TroveTitle } from "../ui/trove-title.js";
import { EmeraldBar } from "../ui/emerald-bar.js";
import { Qualification } from "../ui/qualification.js";
import { at, fold } from "../ui/onboarding-parts.js";
import { useOnboarding } from "./onboarding-ui.js";
import { CashCard, CurrentCashBar, CurrentAlerts, useFirstCash } from "./first-cash-ui.js";
import { firstCash } from "../core/first-cash.js";

const A = (f) => "assets/home-current/" + f;
const H = (f) => "assets/home/" + f;   // the event banner's forest and box, the Events August card's too
const BAR = 116;   // the first cash out's bar, under the top card: what the parts under it move down by

/** the top card (Figma "Current UI/Top card", on "Current UI/Home screen" at 21, 154): the coins with the coin, Game coins;
    the time to the next conversion, Converts in, on the grey pill with the green arrow; Cash out, the cash on the green button. bar: the
    first cash out's bar is under it (its foot is square, the bar takes the corners). still: drawn only, nothing to press or for the
    coach to point at (the Storybook; the Referral's Cash landed draws one over its dim); mark: names Cash out for the coins that fly
    to it (data-rf). Size Small (the
    Home screen's Head=Folded, the head folded as the page scrolls): 993 wide, the pill and the button lower, the words under the numbers
    gone; it folds there with --hp (0 Full, 1 Small), the card staying where it is. lit: the onboarding's tour has the coins turning into
    cash lit, the pill in gold. Its two halves are the tour's places to light: the coins, and the pill with Cash out */
export function TopCard({ coins = "236,378", cash = "$99,99", zero = false, bar = false, lit = false, still = false, mark = null, onCash }) {
  const left = useRemaining("convert", 60), time = hm(left).replace(/m$/, "");
  const Cash = still ? "div" : "button", live = (v) => (still ? null : v);   // a still copy carries none of the Home's marks
  return html`<div class=${"f hc-top" + (bar ? " bar" : "") + (lit ? " lit" : "")} style=${fold([21, 154, 1038, 170], [40, 154, 993, 137])} data-home=${live("head")}>
    ${!still && html`<span class="f hc-spot" style=${fold([0, 0, 409, 170], [0, 0, 389, 137])} data-coach="coins"></span>
      <span class="f hc-spot" style=${fold([409, 0, 629, 170], [389, 0, 604, 137])} data-coach="money"></span>`}
    <span class="f hc-pill" style=${fold([409, 8, 204, 153], [389, 8, 204, 115])} data-coach=${live("convert")}></span>
    <svg class="f hc-arrow" style=${fold([481, 16, 66.93, 28.14], [461, 16, 66.93, 28.14])} viewBox="0 0 66.93 28.14" aria-hidden="true">
      <path d="M64.64 16.36L44.99 23.13L48.95 2.72Z M.01 7.94C.01 7.94 14.49 6.35 26 6.98C37.51 7.6 50.03 10.41 50.03 10.41L48.74 14.89C48.74 14.89 37.07 14.16 26.08 15.35C15.09 16.54.12 21.05.12 21.05Z" />
    </svg>
    <span class="t c mid tick hc-time" style=${fold([412, 42, 200, 50], [392, 42, 200, 50], 42)}>${time}</span>
    <span class="t c mid hc-under conv" style=${at(385, 85, 254, 56, 28)}>Converts in</span>
    <span class="f hc-coins" style=${fold([72, 28, 307, 69], [52, 28, 307, 69])}>
      <span class="hc-num" style="--fs:52">${coins}</span>
      <img src="assets/tasks/coin.svg" alt="" data-fly=${still ? null : "balance"} />
    </span>
    <span class="t c mid hc-under" style=${at(76, 99, 254, 56, 36)}>Game coins</span>
    <${Cash} class=${"f hm-btn hc-cash" + (zero ? " zero" : "")} style=${fold([644, 13, 379, 144], [624, 13, 350, 102])} data-home=${live("cash")} data-rf=${mark}
        aria-label=${still ? null : "Cash out " + cash} onClick=${still ? null : press(onCash)}>
      <span class="t c mid" style=${fold([69, 15, 241, 69], [64, 18, 223, 49], 52)}>${cash}</span>
      <span class="t c mid hc-under" style=${at(89, 86, 202, 55, 36)}>Cash out</span>
    </${Cash}>
  </div>`;
}

/** the card under the head: the onboarding's until its $5 is collected (and while the first cash out waits), else Shortcut to big
    money! */
function Card() {
  const o = useOnboarding(), f = useFirstCash();
  if (o && o.card && !firstCash.ready && !(f && f.paid)) return html`<section class="hc-k hc-card" aria-label="Your tasks"><${CashCard} s=${o} /></section>`;
  return html`<button class="hm-btn hc-pic hc-shortcut" aria-label="Shortcut to big money!" onClick=${press(soon("Shortcut to big money!"))}>
    <img src=${A("shortcut.webp")} width="1074" height="404" alt="" loading="lazy" decoding="async" />
  </button>`;
}

/** the Treasure Trove's banner (Figma "Home/Event banner", on "Current UI/Home screen" under the head while the event is on: its
    Event banner): the forest, the event's title with its timer (Trove/Title: TroveTitle, ui/trove-title.js, shared with the Events
    August card and the Trove's header), the mystery box on its shadow and the event's emerald bar (Trove/Emerald bar, ui/emerald-bar.js)
    with Get more emeralds (Bar); it opens the Treasure Trove (onOpen: the first time, the intro comes up before it, core/trove.js ask()). Once the event has ended and the next one is not ready
    (core/trove.js, phase "ended": Figma Trove 15) the title has no timer, Event Ended is under it (Ended: Trove/Qualification,
    ui/qualification.js) and there is no bar: it opens Previous rewards (onRewards). Once the Home is in place (.go) the box hops now
    and then (.box-hop, trove.css) while the event runs; once it has ended (its result up, phase "over", or "ended") it is still.
    ended, bar, timer: the event's unless given (the Storybook's controls: Figma's Ended, Bar and the title's Timer) */
export function EventBanner({ onOpen, onRewards = onOpen, ended, bar: withBar, timer }) {
  const root = useRef(null), ready = useEntered(root);
  const left = useRemaining("event", 60);   // the words are kept to the minute; the timer counts the seconds
  useStore(trove);
  const bar = barOf();   // the player's emeralds while the event is live for them
  const over = ended ?? trove.state.phase === "ended", still = ended ?? trove.state.phase !== "on";
  const said = over ? "The $4,000 Treasure Trove: the event has ended. See previous rewards."
    : `The $4,000 Treasure Trove: win the $4,000 prize, get more emeralds, ${bar.said}. Ends in ${words(left)}.`;
  return html`<button ref=${root} class=${"hm-btn hc-k hc-event" + (ready ? " go" : "")} aria-label=${said} onClick=${press(over ? onRewards : onOpen)}>
    <img class="f" style="--x:0;--y:-23;--w:1033;--h:529" src=${H("banner-bg.webp")} alt="" />
    <${TroveTitle} x=${93} y=${69} timer=${timer ?? !over} time=${html`<${Countdown} id="event" />`} />
    ${over && html`<${Qualification} status="ended" x=${78} y=${343} />`}
    <span class="f hc-box-shadow" style="--x:594;--y:330;--w:313;--h:32"></span>
    <span class=${"f box-hop" + (still ? " still" : "")} style="--x:613;--y:104;--w:271;--h:246"><img src=${H("banner-box.webp")} alt="" /></span>
    ${(withBar ?? !over) && html`
      <${EmeraldBar} x=${487} y=${355} count=${bar.count} done=${bar.done} />
      <span class="t hc-more" style="--x:103;--y:381;--w:335;--fs:36">Get more emeralds</span>`}
  </button>`;
}

/** the head's blue with its wave (Figma "wave", on "Home - First cash out current"): the blue (wave_1, blue/550) over two of the deeper
    blue (wave 2 and wave_3, blue/550 at 50% and 45%, turned round), drawn as their shapes, so the page that scrolls under the head goes
    under the wave itself; then the games drawn on the blue (the pattern, a picture: white, faint), from the blue's top. dy: up by the
    bar's height without the bar. Both go up with the page as the head folds (.hc-up). The blue is 1074 wide in Figma: it is drawn the screen's width, so no light line shows at
    its right edge */
export const HeadWave = ({ dy = 0 }) => html`
  <svg class="f hc-wave hc-up" style=${at(0, -10 + dy, 1080, 964)} viewBox="0 -10 1080 964" preserveAspectRatio="none" aria-hidden="true">
    <path class="deep" opacity=".45" transform="translate(1080 -2.5) scale(-1 1)" d="M0 0H1080V935.702C1080 935.702 914.5 956.5 782 956.5C590.036 956.5 382.265 928.182 190.5 935.702C85.1678 939.832 0 955.113 0 955.113V0Z" />
    <path class="deep" opacity=".5" transform="translate(1080 -6) scale(-1 1)" d="M0 0H1080V931.527C1080 931.527 924 953 791.5 953C599.536 953 488.476 927.677 299.5 920.562C117.5 913.708 0 935.182 0 935.182V0Z" />
    <path class="blue" transform="translate(0 -10) scale(1.00559 1)" d="M0 0H1074V936.294C1074 936.294 914.392 907.678 782.628 907.678C591.73 907.678 462.68 939.04 271.981 944.674C167.234 947.768 0 927.848 0 927.848V0Z" />
  </svg>
  <img class="f hc-pattern hc-up" style=${at(-8, -10 + dy, 1095, 813)} src=${A("pattern.webp")} alt="" draggable="false" />`;

const FOLD = 325;   // how far the page scrolls while the head folds: the streak's foot (875) up to the small Double Your Coins' (550)

/** the Home's parts, in the Home's screen (Home in screens/home.js, which adds the layers over it): the status strip, the page that
    scrolls (scroller: its ref, for the coach marks and the Home tab) and the tabs. coins, cash: the balances as the Home shows them;
    zero: no cash yet; invite: the Referral's banner, or nothing (the Treasure Trove's banner is there while the event is on). The
    head stays at the top as the page scrolls under it, and folds as it goes (--hp, 0 to 1 over the first FOLD of the scroll): the top card and the bar to their Size Small, Double Your Coins and the
    streak go up with the page and fade, the small Double Your Coins comes, and the blue with its wave goes up with the page to sit under
    it; the page goes on scrolling under the wave. A scroll the player lets go of with the head half folded ends open or folded,
    whichever is nearer, as a phone's large title does (only the player's own: the coach's and the flying bills' scrolls stop where
    they stop) */
export function CurrentHome({ nav, scroller, coins, cash, zero = false, invite = null }) {
  const f = useFirstCash(), o = useOnboarding(), head = useRef(null);
  useStore(trove);   // the event banner is there while the event is on
  const lit = !!o && o.step === "tour" && o.tour === 1;   // the tour's coins turning into cash: the pill in gold
  const bar = !!f && !f.paid, dy = bar ? 0 : -BAR;   // without the bar the double, the streak and the picture move up
  const glide = (top) => scroller.current && scroller.current.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
  const openCash = () => firstCash.openCash();   // the run's sheet before the first cash out, else the Cash out sheet
  useEffect(() => {
    const sc = scroller.current, hd = head.current;
    if (!sc || !hd) return;
    let raf = 0, was = null, fold = 0, user = false, held = false, input = 0, idle = 0;
    const set = () => {
      raf = 0;
      const hp = fold ? Math.max(0, Math.min(1, sc.scrollTop / fold)) : 0, min = hp > 0.5;
      hd.style.setProperty("--hp", hp.toFixed(4));
      // what has faded out takes no tap, no focus and is not read out: the big Double Your Coins and the streak folded, the small one open
      if (min !== was) {
        was = min; hd.classList.toggle("min", min);
        hd.querySelectorAll(":scope > .hc-full").forEach((b) => (b.inert = min));
        hd.querySelectorAll(":scope > .hc-small").forEach((b) => (b.inert = !min));
      }
    };
    const size = () => { fold = (FOLD * hd.offsetWidth) / 1080; set(); };   // the fold in the screen's own pixels
    // the scroll has ended, the finger off: if the player scrolled it (a finger on the page, a wheel, a key) and the head is half
    // folded, the head goes on to the nearer end. A scroll the app made (the coach's, the flying bills') stays where it stops
    const settle = () => {
      if (held) return;
      const mine = user;
      user = false;
      const y = sc.scrollTop;
      if (mine && y > 1 && y < fold - 1) glide(y < fold / 2 ? 0 : fold);
    };
    // the end of a scroll: scrollend where the browser has it, and else (and as a backstop) a short pause in its scroll events
    const wait = () => { clearTimeout(idle); idle = setTimeout(settle, 140); };
    const on = () => {
      if (held || performance.now() - input < 300) user = true;
      if (!raf) raf = requestAnimationFrame(set);
      if (user) wait();
    };
    const evs = [["scroll", on], ["scrollend", settle],
      ["touchstart", () => { held = true; }], ["touchend", () => { held = false; if (user) wait(); }], ["touchcancel", () => { held = false; if (user) wait(); }],
      ["wheel", () => { input = performance.now(); }], ["keydown", () => { input = performance.now(); }]];
    evs.forEach(([e, f]) => sc.addEventListener(e, f, { passive: true }));
    addEventListener("resize", size);
    size();
    return () => {
      evs.forEach(([e, f]) => sc.removeEventListener(e, f));
      removeEventListener("resize", size); cancelAnimationFrame(raf); clearTimeout(idle);
    };
  }, []);
  return html`
    <div class="hc-status"></div>
    <div class="hm-scroll hc-scroll" ref=${scroller}>
      <header class="hc-k hc-head" ref=${head} style=${`--hh:${875 + dy};--fold:${FOLD}`}>
        <${HeadWave} dy=${dy} />
        <button class="f hm-btn hc-pic hc-up hc-full" style=${at(18, 452 + dy, 1045, 202)} aria-label="Double Your Coins!" data-coach="double" onClick=${press(soon("Double Your Coins"))}>
          <img src=${A("double.webp")} alt="" />
        </button>
        <button class="f hm-btn hc-pic hc-up hc-full streak" style=${at(5, 647 + dy, 1051, 228)} aria-label="Streak" onClick=${press(soon("Streak"))}>
          <img src=${A("streak.webp")} alt="" />
        </button>
        <button class="f hm-btn hc-pic hc-small" style=${at(42, 415 + dy, 995, 135)} aria-label="Double Your Coins!" onClick=${press(soon("Double Your Coins"))}>
          <img src=${A("double-small.webp")} alt="" />
        </button>
        <${TopCard} coins=${coins} cash=${cash} zero=${zero} bar=${bar} lit=${lit} onCash=${openCash} />
        <${CurrentCashBar} y=${323} />
      </header>
      ${trove.state.on && html`<${EventBanner} onOpen=${() => trove.ask() || nav.go("/trove")} onRewards=${() => nav.go("/trove/rewards")} />`}
      ${invite}
      <${Card} />
      <${CurrentAlerts} />
      <img class="hc-rest" src=${A("rest.webp")} width="1074" height="5424" alt="" loading="lazy" decoding="async" />
    </div>
    <${TabBar} nav=${nav} on="home" onTop=${() => glide(0)} />`;
}
