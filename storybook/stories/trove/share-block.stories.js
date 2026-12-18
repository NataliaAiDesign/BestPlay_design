import { html } from "../../../app/vendor/htm-preact.js";
import { ShareBlock } from "../../../app/src/screens/trove.js";
import { docs } from "../figma.js";

export default {
  title: "Trove/Share block",
  parameters: {
    ...docs(
      "Grow your share: the designer's block, one component wherever it is (the Treasure Trove page once the player has qualified, " +
        "Keep Going! and You won!). What all players have collected and what the player has (in yellow), each on its box. On the " +
        "page All Emeralds collected counts up while others collect, and the player's own count counts up as their emeralds land on " +
        "its small emerald, which sparkles (the app's animation). This is Version = Current, the one the app draws; Tiles, Rows and " +
        "Hero are in Figma to choose from, and the one picked comes here.",
      "Trove/Share block",
    ),
    screen: "tt fig",
    stage: { w: 853, h: 331 },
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
