import { html } from "../../../app/vendor/htm-preact.js";
import { TutorialBubble } from "../../../app/src/ui/tutorial-bubble.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Tutorial bubble",
  parameters: {
    ...docs(
      "A tip in a white bubble, from the team's library: the words navy/350 on Jakarta/Medium/42 (a bold word on Jakarta/Bold/42), " +
        "the pointer on its top edge towards what it is about and, with Close, the round close mark (blue/100, its cross navy/350). On " +
        "the Treasure Trove page once both boxes are open, under the box and over its -1h: You are out of boxes, play more games to " +
        "collect emeralds. It comes in growing from its pointer (mo-in) and goes on the next tap, wherever it is.",
      "Banner/Tutorial bubble",
    ),
    screen: "tt fig",
    stage: { w: 696, h: 237 },   // the pointer reaches 12 over the bubble's top
  },
  argTypes: {
    close: { name: "Close", control: "boolean" },
    text: { name: "Text", control: "text" },
  },
  args: { close: true, text: "You are out of boxes, play more games to collect" },
  render: ({ close, text }) => html`<${TutorialBubble} x=${0} y=${12} close=${close}>${text} <b>emeralds</b><//>`,
};

export const OutOfBoxes = { name: "Out of boxes (the Trove page)" };
export const NoClose = { name: "No close mark", args: { close: false } };
