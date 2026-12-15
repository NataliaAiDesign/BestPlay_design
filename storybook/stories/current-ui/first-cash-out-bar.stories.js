import { html } from "../../../app/vendor/htm-preact.js";
import { CashBar } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "Current UI/First cash out bar",
  parameters: {
    ...docs(
      "The bar to the first cash out on the Home as the app looks today, under the top card (\"Home - First cash out current\", the frame " +
        "homescreen 49154, at 21, 323): First Cash Out, its progress bar (Current UI/Progress bar, On Bar) with the %, and the $10 in gold. " +
        "It fills with every cash gain, the bills flying to the end of the fill. State Ready (the cash has reached $10): the cash on the " +
        "bar, full, and it calls for the tap. Pressed, it opens the first cash out's sheet (First cash out/Sheet). Gone once the first " +
        "cash out is made. Size Small (the frame homescreen 48551): the head folded as the page scrolls, 993 wide, the bar shorter and " +
        "the $10 smaller.",
      ["Current UI/First cash out bar", "Current UI/Progress bar"],
    ),
    stage: { w: 1074, h: 116 },
  },
  argTypes: {
    state: { name: "State", control: "inline-radio", options: ["Progress", "Ready"] },
    pct: { name: "Percent", control: { type: "range", min: 0, max: 99 }, if: { arg: "state", eq: "Progress" } },
    amount: { name: "Cash", control: "text", if: { arg: "state", eq: "Ready" } },
    goal: { name: "Goal", control: "text" },
    size: { name: "Size", control: "inline-radio", options: ["Full", "Small"], description: "Small: the head folded as the page scrolls" },
  },
  args: { state: "Progress", pct: 41, amount: "$10.15", goal: "$10", size: "Full" },
  render: ({ state, pct, amount, goal, size }) => html`<div class="hc-k sb-k" style=${`--hp:${size === "Small" ? 1 : 0}`}><${CashBar} x=${0} y=${0}
    small=${[0, 0]} ready=${state === "Ready"} pct=${pct + "%"} done=${pct / 100} amount=${amount} goal=${goal} onOpen=${() => {}} /></div>`,
};

export const Start = { name: "None done", args: { pct: 0 } };
export const Few = { name: "A few done", args: { pct: 41 } };
export const Ready = { args: { state: "Ready" } };
export const Small = { args: { pct: 41, size: "Small" } };
