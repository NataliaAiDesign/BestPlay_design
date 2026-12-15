import { html } from "../../../app/vendor/htm-preact.js";
import { TabBar } from "../../../app/src/ui/tab-bar.js";
import { docs } from "../figma.js";

// on the Home a tab opens its screen, and Cashout the cash-out sheet; here a tab does nothing
const nav = { go() {}, back() {}, replace() {} };

export default {
  title: "Current UI/Bottom menu",
  parameters: docs(
    "The tabs at the foot of the Home as the app looks today (\"Home - First cash out current\", BOTTOM MENU in the frames homescreen " +
      "49154 and 38588, its Profile shown): Home, Tasks, Cashout, Events with its dot, Profile, the Home's blue, the others grey. The same " +
      "TabBar as the other screens' (bar=\"home\"), drawn the same way: the icons are masks in the tab's colour, each tab's tap area the " +
      "bar's height and half the gap to the next.",
    "BOTTOM MENU",
  ),
  render: () => html`<${TabBar} nav=${nav} on="home" bar="home" run=${{ cashout() {} }} />`,
};

export const Home = {};
