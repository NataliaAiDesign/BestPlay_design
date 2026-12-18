import { html } from "../../../app/vendor/htm-preact.js";
import { about, Stage } from "./mo.js";

export default {
  title: "Motion/Highlight",
  parameters: {
    ...about(
      "A gold outline that breathes, slowly and for as long as it is on, to say “this one”: the card to tap, the game that pays most. " +
        "It follows the card's rounded corners.",
      "the class `mo-highlight` in `app/motion.css`, the move mo-ring (a layer of glow in front of the card, faded in and out, over " +
        "and over). It uses the card's `::before`.",
      "`--mo-glow`, the colour (yellow/200; any palette colour); `--mo-delay`. 2.8 s a breath.",
    ),
    stage: { w: 1074, h: 420 },
  },
  argTypes: { glow: { name: "Colour", control: "inline-radio", options: ["yellow-200", "green-150", "cyan-150"] } },
  args: { glow: "yellow-200" },
  render: ({ glow }) => html`<${Stage}>
    <span class="sb-card mo-highlight" style=${`--mo-glow:var(--p-${glow})`}><b>Mission complete</b><span>$1.00</span></span>
  <//>`,
};

export const Gold = {};
export const Green = { args: { glow: "green-150" } };
