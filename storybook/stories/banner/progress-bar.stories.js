import { html } from "../../../app/vendor/htm-preact.js";
import { ProgressBar } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Progress bar",
  parameters: {
    ...docs(
      "The mission's bar, one component with two parts: Part = Track (navy/600, 198 × 54) at its full length and Part = Fill (green/250 " +
        "to green/450) 6 inside it, as long as the share done (Banner/Mission chip sets it from its Count).",
      "Banner/Progress bar",
    ),
    stage: { w: 198, h: 54 },
  },
  argTypes: { part: { name: "Part", control: "inline-radio", options: ["Track", "Fill"] } },
  args: { part: "Track" },
  render: (a) => html`<div class="sb-green"></div><${ProgressBar} ...${a} x=${a.part === "Fill" ? 6 : 0} y=${a.part === "Fill" ? 6 : 0} />`,
};

export const Track = {};
export const Fill = { args: { part: "Fill" } };
