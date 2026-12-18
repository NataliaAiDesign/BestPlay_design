import { html } from "../../../app/vendor/htm-preact.js";
import { Gain } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Gain",
  parameters: {
    ...docs(
      "What was just earned, beside the number it adds to: Baloo 48 with a 5 px stroke outside the letters. Gold (yellow/200 on " +
        "orange/700) for coins and medals, Green (green/100 on green/800) for emeralds. Still here, as in Figma; the moment it flies in " +
        "from below is the Gain effect (Motion/Gain, gain() with below).",
      "Banner/Gain",
    ),
    stage: { w: 160, h: 76 },
  },
  argTypes: {
    amount: { name: "Amount", control: "text" },
    tone: { name: "Tone", control: "inline-radio", options: ["Gold", "Green"] },
  },
  args: { amount: "+50K", tone: "Gold" },
  render: (a) => html`<div class="sb-green"></div><${Gain} ...${a} x=${10} />`,
};

export const Gold = {};
export const Green = { args: { tone: "Green", amount: "+12" } };
