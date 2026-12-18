import { html } from "../../../app/vendor/htm-preact.js";
import { about, Stage } from "./mo.js";

export default {
  title: "Motion/Highlight",
  parameters: {
    ...about(
      "Says “this one”, slowly and for as long as it is on: the card to tap, the game that pays most, the button the flow wants pressed. " +
        "A gold outline that breathes, following the card's rounded corners; on a blue button, where gold sits badly, a light runs " +
        "across it and it bounces a little instead (Shine).",
      "the class `mo-highlight` in `app/motion.css`, the move mo-ring (a layer of glow in front of the card, faded in and out, over " +
        "and over); with `mo-shine`, the moves mo-sweep (the light, on the same layer) and mo-nudge (the bounce). It uses the card's `::before`.",
      "Look: Glow (`--mo-glow`, the colour: yellow/200, any palette colour) or Shine (`mo-shine`, for a blue button); `--mo-delay`. " +
        "2.8 s a breath; the shine every 3.4 s, from 0.6 s after it shows.",
    ),
    stage: { w: 1074, h: 420 },
  },
  argTypes: {
    look: { name: "Look", control: "inline-radio", options: ["glow", "shine"], labels: { glow: "Glow", shine: "Shine (blue button)" } },
    glow: { name: "Colour", control: "inline-radio", options: ["yellow-200", "green-150", "cyan-150"], if: { arg: "look", eq: "glow" } },
  },
  args: { look: "glow", glow: "yellow-200" },
  render: ({ look, glow }) => html`<${Stage}>
    ${look === "shine"
      ? html`<button type="button" class="ob-btn go mo-highlight mo-shine"
          style="width:calc(817 * var(--u));height:calc(184 * var(--u));border-radius:calc(116 * var(--u));font-size:calc(60 * var(--u))"><span class="lbl">Get $0.50</span></button>`
      : html`<span class="sb-card mo-highlight" style=${`--mo-glow:var(--p-${glow})`}><b>Mission complete</b><span>$1.00</span></span>`}
  <//>`,
};

export const Gold = {};
export const Green = { args: { glow: "green-150" } };
export const Shine = { name: "Shine (a blue button)", args: { look: "shine" } };
