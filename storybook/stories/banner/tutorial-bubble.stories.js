import { html } from "../../../app/vendor/htm-preact.js";
import { TutorialBubble } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Tutorial bubble",
  parameters: {
    ...docs(
      "The first-time tip under the bar, its pointer at the coin balance (696 × 225): white, corners 36, the text Medium 42 in navy/350 " +
        "with its bold run, and the X that closes it (Close).",
      "Banner/Tutorial bubble",
    ),
    stage: { w: 716, h: 270 },
  },
  argTypes: { close: { name: "Close", control: "boolean" } },
  args: { close: true },
  render: (a) => html`<${TutorialBubble} ...${a} x=${10} y=${30} />`,
};

export const Default = {};
export const NoClose = { name: "Without the close", args: { close: false } };
