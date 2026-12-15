/* The Home as the app looks today (Figma "Home - First cash out current", the frames "homescreen" 49154 and 38588; "Current UI/Home
   screen"): the only Home for now. Our new Home (NewHome and HomePage in screens/home.js) is kept in code and not shown, and every flow
   plays here: the onboarding with its coins, the cash onboarding and the first cash out, the Cash out, the Referral, the Treasure Trove
   (through the Events tab) and the Help (through the menu).

   Top to bottom, as the frame has it, in its own Figma pixels (1080 wide: .hc-k gives these parts --u for that width, app/home.css):
     - the head: the blue picture with the games drawn on it and its wave (head.webp), the menu (to the Profile), the top card (TopCard:
       the coins, the time to the next conversion, Cash out), the first cash out's bar under it for the cash player (CurrentCashBar,
       screens/first-cash-ui.js), Double Your Coins and the streak (pictures). Without the bar the two move up by its height and the
       picture with them, so its wave stays 79 under the streak
     - the card, 122 under the streak: the cash onboarding's (CashCard, screens/first-cash-ui.js), the coins onboarding's and its 2x coins
       (MissionCard, screens/onboarding-ui.js: our design, for now), or else Shortcut to big money! (a picture); the Referral's banner
       (InviteBanner, screens/referral-ui.js) above it while a friend flow is on
     - Turn on notifications (CurrentAlerts, screens/first-cash-ui.js) while the cash player has notifications off
     - the rest of the page, the Mission Board to the games (a picture)
   The tabs (a picture: Home, Tasks, Cashout, Events) stay at the foot, with a tap area on each quarter, and a blue strip under the
   phone's status bar stays at the top as the page scrolls under it.

   The parts that are not live are pictures exported from the frame (app/assets/home-current/, masters in tools/assets/home-current/):
   this UI is not built from our library. What a player can change is live: the coins, the cash, the time, the bar, the card. */
import { html } from "../../vendor/htm-preact.js";
import { press } from "../ui/kit.js";
import { soon } from "../ui/toast.js";
import { useRemaining, hm } from "../core/clock.js";
import { at } from "../ui/onboarding-parts.js";
import { MissionCard, useOnboarding } from "./onboarding-ui.js";
import { CashCard, CurrentCashBar, CurrentAlerts, useFirstCash } from "./first-cash-ui.js";
import { firstCash } from "../core/first-cash.js";
import { cashout } from "../core/cashout.js";

const A = (f) => "assets/home-current/" + f;
const BAR = 116;   // the first cash out's bar, under the top card: what the parts under it move down by

/** the top card (Figma "Current UI/Top card", the frame "cash out" in "homescreen" 49154 at 21, 154): the coins with the coin, Game coins;
    the time to the next conversion, Converts in, on the grey pill with the green arrow; Cash out, the cash on the green button. bar: the
    first cash out's bar is under it (its foot is square, the bar takes the corners). still: drawn only (the Storybook) */
export function TopCard({ coins = "236,378", cash = "$99,99", zero = false, bar = false, still = false, onCash }) {
  const left = useRemaining("convert", 60), time = hm(left).replace(/m$/, "");
  const Cash = still ? "div" : "button";
  return html`<div class=${"f hc-top" + (bar ? " bar" : "")} style=${at(21, 154, 1038, 170)} data-home="head">
    <span class="f hc-pill" style=${at(409, 8, 204, 153)} data-coach="convert"></span>
    <svg class="f hc-arrow" style=${at(481, 16, 66.93, 28.14)} viewBox="0 0 66.93 28.14" aria-hidden="true">
      <path d="M64.64 16.36L44.99 23.13L48.95 2.72Z M.01 7.94C.01 7.94 14.49 6.35 26 6.98C37.51 7.6 50.03 10.41 50.03 10.41L48.74 14.89C48.74 14.89 37.07 14.16 26.08 15.35C15.09 16.54.12 21.05.12 21.05Z" />
    </svg>
    <span class="t c mid tick hc-time" style=${at(412, 42, 200, 50, 42)}>${time}</span>
    <span class="t c mid hc-under" style=${at(385, 85, 254, 56, 28)}>Converts in</span>
    <span class="f hc-coins" style=${at(72, 28, 307, 69)}>
      <span class="hc-num" style="--fs:52">${coins}</span>
      <img src="assets/tasks/coin.svg" alt="" data-fly=${still ? null : "balance"} />
    </span>
    <span class="t c mid hc-under" style=${at(76, 99, 254, 56, 36)}>Game coins</span>
    <${Cash} class=${"f hm-btn hc-cash" + (zero ? " zero" : "")} style=${at(644, 13, 379, 144)} data-home="cash"
        aria-label=${still ? null : "Cash out " + cash} onClick=${still ? null : press(onCash)}>
      <span class="t c mid" style=${at(69, 15, 241, 69, 52)}>${cash}</span>
      <span class="t c mid hc-under" style=${at(89, 86, 202, 55, 36)}>Cash out</span>
    </${Cash}>
  </div>`;
}

/** the card under the head: the cash onboarding's, the coins onboarding's (or its 2x coins), else Shortcut to big money! */
function Card() {
  const o = useOnboarding(), f = useFirstCash();
  const cash = !!o && o.cash && (o.card === "tasks" || o.card === "complete");
  if (cash && !firstCash.ready && !(f && f.paid)) return html`<section class="hc-k hc-card" aria-label="Your tasks"><${CashCard} s=${o} /></section>`;
  if (o && o.card && !cash) return html`<${MissionCard} />`;
  return html`<button class="hm-btn hc-pic hc-shortcut" aria-label="Shortcut to big money!" onClick=${press(soon("Shortcut to big money!"))}>
    <img src=${A("shortcut.webp")} alt="" loading="lazy" />
  </button>`;
}

// the four tabs of the picture, a quarter of its width each
const TABS = [["home", "Home"], ["tasks", "Tasks"], ["cashout", "Cashout"], ["events", "Events"]];

/** the Home's parts, in the Home's screen (Home in screens/home.js, which adds the layers over it): the status strip, the page that
    scrolls (scroller: its ref, for the coach marks and the Home tab) and the tabs. coins, cash: the balances as the Home shows them;
    zero: no cash yet; invite: the Referral's banner, or nothing */
export function CurrentHome({ nav, scroller, coins, cash, zero = false, invite = null }) {
  const f = useFirstCash();
  const bar = !!f && !f.paid, dy = bar ? 0 : -BAR;   // without the bar the double, the streak and the picture move up
  const top = () => scroller.current && scroller.current.scrollTo({ top: 0, behavior: "smooth" });
  const openCash = () => (f ? firstCash.openCash() : cashout.open());
  const tab = (id) => () => (id === "home" ? top() : id === "cashout" ? openCash() : nav.go("/" + id));
  return html`
    <div class="hc-status"></div>
    <div class="hm-scroll hc-scroll" ref=${scroller}>
      <header class="hc-k hc-head" style=${`--hh:${875 + dy}`}>
        <img class="f" style=${at(0, dy, 1080, 954)} src=${A("head.webp")} alt="" />
        <button class="f hm-btn hc-menu" style=${at(903, 56, 109, 73)} aria-label="Menu" data-home="menu" onClick=${press(() => nav.go("/profile"))}>
          <img src=${A("menu.webp")} alt="" />
        </button>
        <${TopCard} coins=${coins} cash=${cash} zero=${zero} bar=${bar} onCash=${openCash} />
        <${CurrentCashBar} y=${323} />
        <button class="f hm-btn hc-pic" style=${at(18, 452 + dy, 1045, 202)} aria-label="Double Your Coins!" onClick=${press(soon("Double Your Coins"))}>
          <img src=${A("double.webp")} alt="" />
        </button>
        <button class="f hm-btn hc-pic" style=${at(5, 647 + dy, 1051, 228)} aria-label="Streak" onClick=${press(soon("Streak"))}>
          <img src=${A("streak.webp")} alt="" />
        </button>
      </header>
      ${invite}
      <${Card} />
      <${CurrentAlerts} />
      <img class="hc-rest" src=${A("rest.webp")} alt="" loading="lazy" />
    </div>
    <nav class="hc-tabs" aria-label="Main">
      <img src=${A("tabs.webp")} alt="" />
      ${TABS.map(([id, label], i) => html`<button class="hc-hit" key=${id} style=${"--i:" + i} data-tab=${id} aria-label=${label}
        aria-current=${id === "home" ? "page" : null} onClick=${press(tab(id))}></button>`)}
    </nav>`;
}
