import { html } from "../../../app/vendor/htm-preact.js";
import { Bar } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Bar",
  parameters: {
    ...docs(
      "The BestPlay bar on top of a partner game, 1080 × 192: a 24 dp camera row (colour only) and the 40 dp row, green/450 to green/500 " +
        "with a hard shadow under it. The coin balance on the left (Referral/Balance, white with the navy number here: Balance with light), " +
        "the logo on the right; a chip takes the logo's place when there is news (Banner/Mission chip, Leaderboard chip, Cashpot chip), " +
        "and the boosts dock over its bottom edge (Banner/Boost icon, Size = Bar). Not on a screen of the app yet.",
      "Banner/Bar",
    ),
    stage: { w: 1074, h: 200 },
  },
  argTypes: {
    balance: { name: "Balance", control: "boolean" },
    logo: { name: "Logo", control: "boolean" },
    coins: { name: "Coins", control: "text", description: "The nested Referral/Balance's Balance" },
  },
  args: { balance: true, logo: true, coins: "236,378" },
  render: (a) => html`<${Bar} ...${a} />`,
};

export const Default = {};
export const NoLogo = { name: "Without the logo", args: { logo: false } };
