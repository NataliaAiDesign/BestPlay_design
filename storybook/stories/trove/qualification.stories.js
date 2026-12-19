import { html } from "../../../app/vendor/htm-preact.js";
import { Qualification } from "../../../app/src/ui/qualification.js";
import { docs } from "../figma.js";

const SIZE = { Passed: [556, 99], Missed: [549, 99], Ended: [331, 79] };

export default {
  title: "Trove/Qualification",
  parameters: {
    ...docs(
      "Where the player is with the Treasure Trove: Qualification Passed, white with the check mark before it, on You’re in! " +
        "(2000 emeralds), Qualification Missed on a red pill on Oh, no!, and Event Ended, smaller, under the event's title once it has ended: on Previous " +
        "rewards (Trove/Header's Ended).",
      "Trove/Qualification",
    ),
    screen: "tp",
    stage: { w: 556, h: 99, dim: true },   // Passed is white, as on the card
  },
  argTypes: { status: { name: "Status", control: "inline-radio", options: Object.keys(SIZE) } },
  args: { status: "Passed" },
  render: ({ status }) => html`<${Qualification} status=${status.toLowerCase()} />`,
};

export const Passed = {};
export const Missed = { args: { status: "Missed" } };
export const Ended = { name: "Event Ended", args: { status: "Ended" } };
