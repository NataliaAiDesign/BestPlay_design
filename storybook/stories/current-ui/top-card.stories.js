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
        "the first cash out's bar under it (Bar), its foot is square. Size Small (the frame homescreen 48551): the head folded as the page " +
        "scrolls, the card 993 wide at 40, the pill and Cash out lower, the words under the numbers gone. Lit: the onboarding's tour on " +
        "the coins turning into cash, the pill in gold (the frames Coins1). Shown here on the Home's head, as the app draws it.",
      "Current UI/Top card",
    ),
    stage: { w: 1074, h: 210 },
  },
  argTypes: {
    coins: { name: "Game coins", control: "text" },
    cash: { name: "Cash", control: "text" },
    zero: { name: "Zero", control: "boolean" },
    bar: { name: "Bar", control: "boolean", description: "The first cash out's bar is under it" },
    size: { name: "Size", control: "inline-radio", options: ["Full", "Small"], description: "Small: the head folded as the page scrolls" },
    lit: { name: "Lit", control: "boolean", description: "The onboarding's tour: the coins turning into cash" },
  },
  args: { coins: "5,900,378", cash: "$2.81", zero: false, bar: false, size: "Full", lit: false },
  render: ({ coins, cash, zero, bar, size, lit }) => html`<div class="hc-k sb-k" style=${`--hp:${size === "Small" ? 1 : 0};--fold:325`}>
    <div class="sb-k" style="top: calc(-134 * var(--u))">
      <img class="f hc-up" style=${at(0, 0, 1080, 954)} src="assets/home-current/head.webp" alt="" />
      <${TopCard} coins=${coins} cash=${cash} zero=${zero} bar=${bar} lit=${lit} onCash=${() => {}} />
    </div>
  </div>`,
};

export const Default = {};
export const WithBar = { name: "With the first cash out's bar", args: { coins: "0", cash: "$0.00", zero: true, bar: true } };
export const Small = { name: "Small", args: { coins: "0", cash: "$0.00", zero: true, bar: true, size: "Small" } };
export const Lit = { name: "Lit (the tour)", args: { coins: "0", cash: "$0.00", zero: true, bar: true, lit: true } };
