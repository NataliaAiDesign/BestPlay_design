import { html } from "../../../app/vendor/htm-preact.js";
import { MissionChip } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Mission chip",
  parameters: {
    ...docs(
      "The mission and how far it is, on the right of the bar in place of the logo (560 × 60): its Mission, then Banner/Progress bar " +
        "with the Count over it. The Fill is as long as the Count says (3/8: 70 of 186).",
      "Banner/Mission chip",
    ),
    stage: { w: 560, h: 60 },
  },
  argTypes: {
    mission: { name: "Mission", control: "text" },
    count: { name: "Count", control: "text" },
  },
  args: { mission: "Win 8 levels", count: "3/8" },
  render: (a) => html`<div class="sb-green"></div><${MissionChip} ...${a} />`,
};

export const Default = {};
export const AlmostDone = { name: "7 of 8", args: { count: "7/8" } };
