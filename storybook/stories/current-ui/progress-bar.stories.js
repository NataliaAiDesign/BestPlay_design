import { html } from "../../../app/vendor/htm-preact.js";
import { CashProgress } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "Current UI/Progress bar",
  parameters: {
    ...docs(
      "The first cash out's progress bar on the Home as the app looks today, two parts: Part=Track at its full length and Part=Fill (the " +
        "green, lit along its top) as long as the cash so far, never shorter than it is tall. On Bar: in the first cash out's bar (purple " +
        "track with its border; the bills fly to the end of the fill). On Sheet: on the Oh no! sheet's hero (teal track, the fill inside " +
        "it by 2). On Push: in the first cash out's push (First cash out/Push, drawn by CashPush). Placed at a step on the bar and the " +
        "sheet as Current UI/Cash progress.",
      "Current UI/Progress bar",
    ),
    stage: { w: 920, h: 114 },
  },
  argTypes: {
    on: { name: "On", control: "inline-radio", options: ["Bar", "Sheet"] },
    pct: { name: "Percent", control: { type: "range", min: 0, max: 100 } },
  },
  args: { on: "Bar", pct: 41 },
  render: ({ on, pct }) => html`<div class="hc-k sb-k"><${CashProgress} x=${20} y=${20} w=${on === "Bar" ? 461 : 878} h=${on === "Bar" ? 53 : 74}
    done=${pct / 100} on=${on} /></div>`,
};

export const Bar = {};
export const Sheet = { args: { on: "Sheet" } };
