import { html } from "../../../app/vendor/htm-preact.js";
import { TutorialBubble } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Tutorial bubble",
  parameters: {
    ...docs(
      "A tip under what it is about (696 × 225): white, corners 36, the text Medium 42 in navy/350 with its bold run, its pointer " +
        "on its top edge, and the X that closes it (Close). Under the bar it is the first-time tip, its pointer at the coin balance; " +
        "on the Treasure Trove page, once both boxes are open, it says the boxes are out, grows in from its pointer and goes on the " +
        "next tap.",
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
export const OutOfBoxes = {
  name: "Out of boxes (the Trove page)",
  parameters: { screen: "tt fig" },
  render: (a) => html`<${TutorialBubble} ...${a} x=${10} y=${30}>You are out of boxes, play more games to collect <b>emeralds</b><//>`,
};
