import { html } from "../../../app/vendor/htm-preact.js";
import { TabBar } from "../../../app/src/ui/tab-bar.js";
import { docs } from "../figma.js";

// the bar moves between screens in the app; here a tab does nothing
const nav = { go() {}, back() {}, replace() {} };

export default {
  title: "Shared/Tab bar",
  parameters: docs(
    "The tabs at the bottom of Events, the Leaderboard and the Profile (Home, Events, Leaderboard, Profile). One bar for the three, the " +
      "same size everywhere; the tab of the screen you are on is blue, the others grey. The icons are masks drawn in the tab's colour. The " +
      "Home as the app looks today has its own bar, Current UI/Bottom menu (the same TabBar, bar=\"home\"); Home here is the new Home's.",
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
