import { html } from "../../../app/vendor/htm-preact.js";
import { ShareBlock } from "../../../app/src/screens/trove.js";
import { docs } from "../figma.js";

export default {
  title: "Trove/Share block",
  parameters: {
    ...docs(
      "Grow your share: one component wherever it is (the Treasure Trove page once the player has qualified, Keep Going! and " +
        "You won!), centred on each. What the player has collected on one line: You collected and, right of it, the emerald and " +
        "their number in Baloo, yellow outlined like the share; under it, on a pill, the pile of emeralds and, on two lines, of what " +
        "all players have collected, the number in a bright lime yellow (green/50). Each part where Figma has it; the numbers grow " +
        "to the right. On the page the players' count counts up while others collect, and the player's own count counts up as their " +
        "emeralds land on its emerald; the emerald and the pile sparkle (the app's animation).",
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
