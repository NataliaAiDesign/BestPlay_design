import { html } from "../../../app/vendor/htm-preact.js";
import { BoostIcon, ART } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Boost icon",
  parameters: {
    ...docs(
      "A boost waiting to be used: its art (Banner/Boost art) over the navy disc with its cyan/200 rim, and its value on a Banner/Tag. " +
        "Size = Large (212 × 200): in the game, as it flies to the bar. Bar (146 × 138): docked in the bar, over its bottom edge, with " +
        "the Small tag. Mini (93 × 78): the others when three or more wait; no tag.",
      "Banner/Boost icon",
    ),
    stage: { w: 212, h: 200 },
  },
  argTypes: {
    size: { name: "Size", control: "inline-radio", options: ["Large", "Bar", "Mini"] },
    art: { name: "Art", control: "select", options: Object.keys(ART) },
    tag: { name: "Tag", control: "boolean", if: { arg: "size", neq: "Mini" } },
    label: { name: "Label", control: "text", description: "The nested Banner/Tag's Label", if: { arg: "size", neq: "Mini" } },
    tone: { name: "Tone", control: "inline-radio", options: ["Red", "Green", "Blue"], description: "The nested Banner/Tag's Tone", if: { arg: "size", neq: "Mini" } },
  },
  args: { size: "Large", art: "Coin Boost", tag: true, label: "+50%", tone: "Red" },
  render: (a) => html`<${BoostIcon} ...${a} />`,
};

export const Large = {};
export const Bar = { args: { size: "Bar", art: "Piñata" } };
export const Mini = { args: { size: "Mini", art: "Stars" } };
