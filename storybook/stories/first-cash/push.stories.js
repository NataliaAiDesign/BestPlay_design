import { html } from "../../../app/vendor/htm-preact.js";
import { CashPush } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "First cash out/Push",
  parameters: {
    ...docs(
      "The phone's notifications of the first cash out (\"Home - First cash out current\", PUSH NOTIFICATIONS). They slide down over " +
        "the app at the moment they would come; a tap puts one away. Layout Expanded: after a task of the cash card pays, the cash so far " +
        "of the card's $5, how many claims are left and its bar, with the app's name and the phone's time. Compact: when the cash nears " +
        "$10, the bar to the first cash out. Gift: as a locked phone shows it, the line alone. The debug menu shows each one.",
      "First cash out/Push",
    ),
    stage: { w: 1074, h: 480, dim: true },
  },
  argTypes: {
    layout: { name: "Layout", control: "inline-radio", options: ["Expanded", "Compact", "Gift"] },
    cash: { name: "Cash", control: "text" },
    goal: { name: "Goal", control: "text" },
    pct: { name: "Percent", control: { type: "range", min: 0, max: 100 }, if: { arg: "layout", neq: "Gift" } },
    line: { name: "Line", control: "text", if: { arg: "layout", eq: "Expanded" } },
    time: { name: "Time", control: "text", if: { arg: "layout", eq: "Expanded" } },
  },
  args: { layout: "Expanded", cash: "$0.30", goal: "$5.00", pct: 6, line: "Just 3 more tasks to collect your first $5!", time: "11:08 AM" },
  render: ({ layout, cash, goal, pct, line, time }) => html`<div class="fc-push-layer"><${CashPush} layout=${layout} cash=${cash}
    goal=${goal} done=${pct / 100} line=${line} time=${time} onTap=${() => {}} /></div>`,
};

export const Expanded = {};
export const Compact = { args: { layout: "Compact", cash: "$8.40", goal: "$10.00", pct: 84 } };
export const Gift = { args: { layout: "Gift", cash: "$0.30", goal: "$5.00" } };
