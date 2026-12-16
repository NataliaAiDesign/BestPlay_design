import { html } from "../../../app/vendor/htm-preact.js";
import { CashProgress, CardProgress } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

// where each kind sits in the app: its length and height
const ON = { Bar: [461, 53], Sheet: [878, 74], Card: [338, 43] };

export default {
  title: "Current UI/Progress bar",
  parameters: {
    ...docs(
      "Every progress bar of the Home as the app looks today, one component: Part=Track at its full length and Part=Fill as long as " +
        "the progress, never shorter than it is tall, with a variant per kind for its colours. On Bar: in the first cash out's bar (purple " +
        "track with its border, the green fill lit along its top; the bills fly to its end). On Sheet: on the Oh no! sheet's hero (teal " +
        "track, the fill inside it by 2). On Card: the cash card's bar to its $5 (navy track, light green fill; the bills fly to its end " +
        "too). On Push: in the first cash out's push (First cash out/Push, drawn by CashPush). Redesign a Track or a Fill in Figma and " +
        "every bar of that kind follows. Figma's screens show the Fill at one length; the app draws the real progress.",
      "Current UI/Progress bar",
    ),
    stage: { w: 920, h: 114 },
  },
  argTypes: {
    on: { name: "On", control: "inline-radio", options: Object.keys(ON) },
    pct: { name: "Percent", control: { type: "range", min: 0, max: 100 }, description: "The progress, drawn by the app" },
  },
  args: { on: "Bar", pct: 41 },
  render: ({ on, pct }) => {
    const [w, h] = ON[on];
    return html`<div class="hc-k sb-k">${on === "Card" ? html`<${CardProgress} x=${20} y=${20} done=${pct / 100} />`
      : html`<${CashProgress} x=${20} y=${20} w=${w} h=${h} done=${pct / 100} on=${on} />`}</div>`;
  },
};

export const Bar = {};
export const Sheet = { args: { on: "Sheet" } };
export const Card = { args: { on: "Card", pct: 20 } };
