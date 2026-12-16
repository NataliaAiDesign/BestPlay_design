import { html } from "../../../app/vendor/htm-preact.js";
import { CashProgress } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

// where each Size sits: the bar's progress, Full and Small (the head folded), and the Oh no! sheet's
const SIZE = { Full: [461, 53, "Bar"], Small: [383, 53, "Bar"], Sheet: [878, 74, "Sheet"] };

export default {
  title: "Current UI/Cash progress",
  parameters: {
    ...docs(
      "The first cash out's progress as the bar and the sheet place it: Current UI/Progress bar's Track at its full length and its Fill " +
        "as long as Done, never shorter than it is tall. Size Full and Small: in the first cash out's bar (Current UI/First cash out bar; " +
        "Small, the head folded), Size Sheet: on the Oh no! sheet's hero. In Figma Done goes by 5 (a Fill nested in an instance cannot be " +
        "resized there); the app draws every step between. The Count over it is drawn by what holds it: the % (or the cash, once ready) " +
        "on the bar, the cash of the goal on the sheet.",
      ["Current UI/Cash progress", "Current UI/Progress bar"],
    ),
    stage: { w: 920, h: 114 },
  },
  argTypes: {
    size: { name: "Size", control: "inline-radio", options: Object.keys(SIZE) },
    done: { name: "Done", control: { type: "range", min: 0, max: 100, step: 5 } },
  },
  args: { size: "Full", done: 50 },
  render: ({ size, done }) => {
    const [w, h, on] = SIZE[size];
    return html`<div class="hc-k sb-k"><${CashProgress} x=${20} y=${20} w=${w} h=${h} done=${done / 100} on=${on} /></div>`;
  },
};

export const Full = {};
export const Small = { args: { size: "Small" } };
export const Sheet = { args: { size: "Sheet", done: 40 } };
