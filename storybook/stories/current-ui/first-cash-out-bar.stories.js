import { html } from "../../../app/vendor/htm-preact.js";
import { CashBar } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "Current UI/First cash out bar",
  parameters: {
    ...docs(
      "The bar to the first cash out on the Home as the app looks today (\"Home - First cash out current\", on Current UI/Home screen " +
        "at 21, 323): First Cash Out, its progress (Current UI/Progress bar, On Bar) with its Count (the %) and the $10 in " +
        "gold (Goal). It fills with every cash gain, the bills flying to the end of the fill (Figma's screens show the fill at one length; " +
        "Done here is the app's progress). At Done 100 the cash has reached $10: the Count is the cash, and the bar calls for the tap. Pressed, it opens the first cash out's sheet (First cash out/Sheet). Gone " +
        "once the first cash out is made. Size Small (the Home screen's Head Folded): the head folded as the page scrolls, 993 wide, the " +
        "progress shorter and the $10 smaller.",
      ["Current UI/First cash out bar", "Current UI/Progress bar"],
    ),
    stage: { w: 1074, h: 116 },
  },
  argTypes: {
    size: { name: "Size", control: "inline-radio", options: ["Full", "Small"], description: "Small: the head folded as the page scrolls" },
    goal: { name: "Goal", control: "text" },
    done: { name: "Done", control: { type: "range", min: 0, max: 100 }, description: "The cash so far, in % of the goal, as the app draws it" },
    count: { name: "Count", control: "text", description: "The %, or the cash once Done is 100" },
  },
  args: { size: "Full", goal: "$10", done: 41, count: "41%" },
  render: ({ size, goal, done, count }) => html`<div class="hc-k sb-k" style=${`--hp:${size === "Small" ? 1 : 0}`}><${CashBar} x=${0} y=${0}
    small=${[0, 0]} ready=${done >= 100} pct=${count} done=${done / 100} amount=${count} goal=${goal} onOpen=${() => {}} /></div>`,
};

export const Start = { name: "None done", args: { done: 0, count: "0%" } };
export const Few = { name: "A few done" };
export const Ready = { args: { done: 100, count: "$10.15" } };
export const Small = { args: { size: "Small" } };
