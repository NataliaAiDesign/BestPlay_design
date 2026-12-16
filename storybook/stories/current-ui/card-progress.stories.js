import { html } from "../../../app/vendor/htm-preact.js";
import { CardProgress } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "Current UI/Card progress",
  parameters: {
    ...docs(
      "The bar of the cash onboarding's card (Current UI/Cash card, exposed as Progress): Current UI/Card bar's Track (navy) and its " +
        "Fill (green) as long as the cash so far of the card's $5, never shorter than it is tall; the bills of a claim fly to its end. In " +
        "Figma Done goes by 10 (a Fill nested in an instance cannot be resized there); the app draws every step between.",
      ["Current UI/Card progress", "Current UI/Card bar"],
    ),
    stage: { w: 378, h: 83 },
  },
  argTypes: { done: { name: "Done", control: { type: "range", min: 0, max: 100, step: 10 } } },
  args: { done: 50 },
  render: ({ done }) => html`<div class="hc-k sb-k"><${CardProgress} x=${20} y=${20} done=${done / 100} /></div>`,
};

export const None = { name: "None done", args: { done: 0 } };
export const Few = { name: "A few done" };
export const All = { name: "All done", args: { done: 100 } };
