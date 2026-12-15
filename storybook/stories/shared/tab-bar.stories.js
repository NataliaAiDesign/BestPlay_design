import { html } from "../../../app/vendor/htm-preact.js";
import { TabBar } from "../../../app/src/ui/tab-bar.js";
import { docs } from "../figma.js";

// the bar moves between screens in the app; here a tab does nothing
const nav = { go() {}, back() {}, replace() {}, home() {} };

export default {
  title: "Shared/Tab bar",
  parameters: docs(
    "The tabs at the bottom of the Home, Events, the Leaderboard and the Profile: one bar for the four, the look of the Home's BOTTOM " +
      "MENU (\"Home - First cash out current\") with Home, Cashout, Events (with its dot), Leaderboard and Profile. The tab of the screen " +
      "you are on is blue, the others grey; the icons are masks drawn in the tab's colour. Cashout is no screen: it opens the cash out " +
      "over the Home. Neither Figma bar has these five tabs yet (Tab bar has no Cashout, BOTTOM MENU has Tasks and no Leaderboard).",
    "Tab bar",
  ),
  argTypes: {
    on: { name: "Current", control: "inline-radio", options: ["home", "events", "leaders", "profile"], labels: { home: "Home", events: "Events", leaders: "Leaderboard", profile: "Profile" } },
  },
  args: { on: "home" },
  render: ({ on }) => html`<${TabBar} nav=${nav} on=${on} />`,
};

export const Home = {};
export const Events = { args: { on: "events" } };
export const Leaderboard = { args: { on: "leaders" } };
export const Profile = { args: { on: "profile" } };
