/* The tabs at the bottom. Two bars, drawn alike (home.css, .hm-tabs and .tab): each tab its icon, in the tab's colour, over its label,
   and the tab of the screen you are on blue.
     - the Home's (Figma "BOTTOM MENU" on "Home - First cash out current", the Home as the app looks today): Home, Tasks, Cashout,
       Events (with its dot) and Profile. CurrentHome draws it (screens/home-current.js)
     - the one of Events, the Leaderboard and the Profile (Figma "Tab bar"): Home, Events, Leaderboard, Profile. The same sizes on the
       three, so the debug "i" sits above it on each

   The Home's is .hc-tabs as well, with the Home's other parts in home.css.

   Events, the Leaderboard and the Profile open over the Home, so the phone's back goes to the Home from any. From the Home a tab slides
   its screen in; between the other three a tab swaps the screen in place; Home goes back. The tab of the screen you are on takes its list
   to the top. A tab can do something else than open a screen (run: the Home's Cashout opens the cash-out sheet); a tab with neither would
   say it is coming next. */
import { html } from "../../vendor/htm-preact.js";
import { press } from "./kit.js";
import { soon } from "./toast.js";

const A = (f) => "assets/home/" + f;

// every tab: its label, where it goes, and its icon, placed as the design has it: [x, y, w, h], x from the tab's middle, y from its top
const TAB = {
  home: { label: "Home", path: "/", icon: "tab-home.svg", at: [-34.56, 11.52, 69.12, 69.12] },
  tasks: { label: "Tasks", path: "/tasks", icon: "tab-tasks.svg", at: [-34.5, 11.58, 69, 69] },
  cashout: { label: "Cashout", icon: "tab-cashout.svg", at: [-36.92, 11.52, 69.12, 69.12] },
  events: { label: "Events", path: "/events", icon: "tab-events.svg", at: [-42.32, -4.28, 84, 92] },
  leaders: { label: "Leaderboard", path: "/leaders", icon: "tab-leaders.svg", at: [-35.36, 17.28, 69.12, 69.12] },
  profile: { label: "Profile", path: "/profile", icon: "tab-profile.svg", at: [-34.56, 11.52, 69.12, 69.12] },
};

/** the two bars: the Home's, and the one of Events, the Leaderboard and the Profile */
export const BARS = { home: ["home", "tasks", "cashout", "events", "profile"], tab: ["home", "events", "leaders", "profile"] };

const place = ([x, y, w, h]) => `left:calc(50% + ${x} * var(--u));top:calc(${y} * var(--u));width:calc(${w} * var(--u));height:calc(${h} * var(--u))`;

/** <TabBar nav on="events" onTop=${() => list.scrollTo(...)} />; the Home's: bar="home" and run, what a tab does instead of opening a
    screen ({ cashout: () => ... }) */
export function TabBar({ nav, on, onTop, bar = "tab", run = {} }) {
  const open = (id) => {
    const t = TAB[id];
    if (id === on) { if (onTop) onTop(); return; }
    if (run[id]) { run[id](); return; }
    if (!t.path) { soon(t.label)(); return; }
    if (t.path === "/") nav.back();
    else if (on === "home") nav.go(t.path);
    else nav.replace(t.path);
  };
  return html`<nav class=${"hm-tabs" + (bar === "home" ? " hc-tabs" : "")} aria-label="Main">
    ${BARS[bar].map((id) => html`<button class=${"hm-btn tab" + (id === on ? " on" : "")} key=${id} data-tab=${id} aria-current=${id === on ? "page" : null} onClick=${press(() => open(id))}>
      <i style=${`${place(TAB[id].at)};-webkit-mask-image:url(${A(TAB[id].icon)});mask-image:url(${A(TAB[id].icon)})`}></i>
      <span>${TAB[id].label}</span>
      ${bar === "home" && id === "events" && html`<b class="dot" aria-hidden="true"></b>`}
    </button>`)}
  </nav>`;
}
