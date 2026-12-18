import { html } from "../../../app/vendor/htm-preact.js";
import { Tag } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Tag",
  parameters: {
    ...docs(
      "The ribbon under a boost icon, with the boost's value (+50%) or the time left (2h:45m), Baloo 48 in white. Size = Large (180 × 63, " +
        "on the big icon) or Small (132 × 48, docked in the bar); Tone = Red (a boost on), Green, Blue (a timer). The ribbon is a picture " +
        "(`app/assets/banner/tag-<size>-<tone>.svg`) until its Figma fills are palette colours.",
      "Banner/Tag",
    ),
    stage: { w: 200, h: 80 },
  },
  argTypes: {
    label: { name: "Label", control: "text" },
    size: { name: "Size", control: "inline-radio", options: ["Large", "Small"] },
    tone: { name: "Tone", control: "inline-radio", options: ["Red", "Green", "Blue"] },
  },
  args: { label: "+50%", size: "Large", tone: "Red" },
  render: (a) => html`<${Tag} ...${a} x=${10} y=${10} />`,
};

export const LargeRed = { name: "Large, Red" };
export const LargeGreen = { name: "Large, Green", args: { tone: "Green", label: "+100%" } };
export const LargeBlue = { name: "Large, Blue", args: { tone: "Blue", label: "2h:45m" } };
export const SmallRed = { name: "Small, Red", args: { size: "Small" } };
