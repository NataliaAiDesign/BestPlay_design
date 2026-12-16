/* The tabs at the bottom of the Home, Events, the Leaderboard and the Profile: one bar on the four (home.css, .hm-tabs and .tab), the
   Home's as the app looks today (Figma "BOTTOM MENU" on "Home - First cash out current") with the Leaderboard in it and no Tasks: Home,
   Cashout, Events (with its dot), Leaderboard, Profile. Each tab is its icon, in the tab's colour, over its label, and the tab of the
   screen you are on is blue.

   Events, the Leaderboard and the Profile open over the Home, so the phone's back goes to the Home from any. From the Home a tab slides
   its screen in; between the other three a tab swaps the screen in place; Home goes back. Cashout is no screen: it opens the cash out
   over the Home (the first cash out's sheet before the first cash out, else the Cash out sheet), going back to the Home first. The tab of
   the screen you are on takes its list to the top. */
import { html } from "../../vendor/htm-preact.js";
import { press } from "./kit.js";
import { firstCash } from "../core/first-cash.js";

const A = (f) => "assets/home/" + f;

// the tabs: label, where each goes, and its icon, placed as the design has it: [x, y, w, h], x from the tab's middle, y from its top
const TABS = [
  { id: "home", label: "Home", path: "/", icon: "tab-home.svg", at: [-34.56, 11.52, 69.12, 69.12] },
  { id: "cashout", label: "Cashout", icon: "tab-cashout.svg", at: [-36.92, 11.52, 69.12, 69.12] },
  { id: "events", label: "Events", path: "/events", icon: "tab-events.svg", at: [-42.32, -4.28, 84, 92], dot: true },
  { id: "leaders", label: "Leaderboard", path: "/leaders", icon: "tab-leaders.svg", at: [-35.36, 17.28, 69.12, 69.12] },
  { id: "profile", label: "Profile", path: "/profile", icon: "tab-profile.svg", at: [-34.56, 11.52, 69.12, 69.12] },
];

const place = ([x, y, w, h]) => `left:calc(50% + ${x} * var(--u));top:calc(${y} * var(--u));width:calc(${w} * var(--u));height:calc(${h} * var(--u))`;

/** <TabBar nav on="events" onTop=${() => list.scrollTo(...)} /> */
export function TabBar({ nav, on, onTop }) {
  const open = (t) => {
    if (t.id === on) { if (onTop) onTop(); return; }
    if (t.id === "cashout") { if (on !== "home") nav.home(); firstCash.openCash(); return; }
    if (t.path === "/") nav.home();
    else if (on === "home") nav.go(t.path);
    else nav.replace(t.path);
  };
  return html`<nav class="hm-tabs" aria-label="Main">
    ${TABS.map((t) => html`<button class=${"hm-btn tab" + (t.id === on ? " on" : "")} key=${t.id} data-tab=${t.id} aria-current=${t.id === on ? "page" : null} onClick=${press(() => open(t))}>
      <i style=${`${place(t.at)};-webkit-mask-image:url(${A(t.icon)});mask-image:url(${A(t.icon)})`}></i>
      <span>${t.label}</span>
      ${t.dot && html`<b class="dot" aria-hidden="true"></b>`}
    </button>`)}
  </nav>`;
}
