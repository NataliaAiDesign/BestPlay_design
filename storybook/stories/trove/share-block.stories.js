import { html } from "../../../app/vendor/htm-preact.js";
import { ShareBlock } from "../../../app/src/screens/trove.js";
import { docs } from "../figma.js";

export default {
  title: "Trove/Share block",
  parameters: {
    ...docs(
      "Grow your share: one component wherever it is (the Treasure Trove page once the player has qualified, Keep Going! and " +
        "You won!), moved to fit each. What the player has collected, big (You collected; the emerald and their number in Baloo, " +
        "yellow outlined like the share), and under it, on a pill on two lines, of what all players have collected, the number in a bright lime yellow " +
        "(green/50). A column, centred whatever " +
        "the numbers. On the page the players' count counts up while others collect, and the player's own count counts up as their " +
        "emeralds land on its emerald, which sparkles (the app's animation).",
      "Trove/Share block",
    ),
    screen: "tt fig",
    stage: { w: 853, h: 373 },
  },
  argTypes: {
    all: { name: "All", control: "text" },
    mine: { name: "Mine", control: "text" },
  },
  args: { all: "22,000,000", mine: "3,080" },
  render: (a) => html`<${ShareBlock} ...${a} />`,
};

export const Default = {};
export const JustQualified = { name: "Just qualified", args: { all: "14,402,000", mine: "2,000" } };
