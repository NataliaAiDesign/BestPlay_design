import { html } from "../../../app/vendor/htm-preact.js";
import { ToWin } from "../../../app/src/screens/trove-popups.js";
import { docs } from "../figma.js";

export default {
  title: "Trove/To win",
  parameters: {
    ...docs(
      "What the event pays, on the popups' card under its top: To win and the prize (Amount) on the big yellow Baloo with its navy " +
        "outline, and a line under it (Line), centred on the card. On the intro and Get More! (you need to qualify!) and on You’re in! " +
        "(keep growing your share).",
      "Trove/To win",
    ),
    screen: "tp",
    stage: { w: 956, h: 217, dim: true },
  },
  argTypes: {
    amount: { name: "Amount", control: "text" },
    line: { name: "Line", control: "text" },
  },
  args: { amount: "$4,000", line: "you need to qualify!" },
  render: (a) => html`<${ToWin} x=${0} y=${0} ...${a} />`,
};

export const Qualify = { name: "You need to qualify (intro, Get More!)" };
export const Grow = { name: "Keep growing your share (You’re in!)", args: { line: "keep growing your share" } };
