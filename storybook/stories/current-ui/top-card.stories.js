import { html } from "../../../app/vendor/htm-preact.js";
import { TopCard } from "../../../app/src/screens/home-current.js";
import { at } from "../../../app/src/ui/onboarding-parts.js";
import { docs } from "../figma.js";

export default {
  title: "Current UI/Top card",
  parameters: {
    ...docs(
      "The top of the Home as the app looks today (\"Home - First cash out current\", the frame homescreen 49154, at 21, 154 of its 1080): " +
        "the game coins, Converts in with the time to the next conversion on the grey pill, and Cash out with the cash on the green. With " +
        "the first cash out's bar under it (Bar), its foot is square. Shown here on the Home's head, as the app draws it.",
      "Current UI/Top card",
    ),
    stage: { w: 1074, h: 210 },
  },
  argTypes: {
    coins: { name: "Game coins", control: "text" },
    cash: { name: "Cash", control: "text" },
    zero: { name: "Zero", control: "boolean" },
    bar: { name: "Bar", control: "boolean", description: "The first cash out's bar is under it" },
  },
  args: { coins: "5,900,378", cash: "$2.81", zero: false, bar: false },
  render: ({ coins, cash, zero, bar }) => html`<div class="hc-k sb-k">
    <div class="sb-k" style="top: calc(-134 * var(--u))">
      <img class="f" style=${at(0, 0, 1080, 954)} src="assets/home-current/head.webp" alt="" />
      <${TopCard} coins=${coins} cash=${cash} zero=${zero} bar=${bar} onCash=${() => {}} />
    </div>
  </div>`,
};

export const Default = {};
export const WithBar = { name: "With the first cash out's bar", args: { coins: "0", cash: "$0.00", zero: true, bar: true } };
