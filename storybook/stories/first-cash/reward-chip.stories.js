import { html } from "../../../app/vendor/htm-preact.js";
import { RewardChip } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "First cash out/Reward chip",
  parameters: {
    ...docs(
      "What turning notifications on pays, in the yellow chip, Size Big: on Attention! (Jakarta/Bold/52, with its amber shadow). (Size " +
        "Card, Jakarta/Bold/42, is the new Home's Turn on alerts card, in Figma only.)",
      "First cash out/Reward chip",
    ),
    stage: { w: 340, h: 150 },
  },
  argTypes: { amount: { name: "Amount", control: "text" } },
  args: { amount: "+$0.50" },
  render: ({ amount }) => html`<${RewardChip} x=${20} y=${20} amount=${amount} />`,
};

export const Big = {};
