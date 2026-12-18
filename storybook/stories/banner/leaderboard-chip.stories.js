import { html } from "../../../app/vendor/htm-preact.js";
import { LeaderboardChip } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Leaderboard chip",
  parameters: {
    ...docs(
      "The leaderboard on the right of the bar (660 × 90). State = Medals: the medal count (Leaderboard/Medals, as on the Leaderboard) " +
        "and what was just won beside it (Banner/Gain, Gold). State = Rank up: after the medals update, the green arrow and Rank up!, " +
        "then the logo comes back.",
      "Banner/Leaderboard chip",
    ),
    stage: { w: 660, h: 90 },
  },
  argTypes: {
    state: { name: "State", control: "inline-radio", options: ["Medals", "Rank up"] },
    label: { name: "Label", control: "text" },
    medals: { name: "Medals", control: "text", description: "The nested Leaderboard/Medals' Medals", if: { arg: "state", eq: "Medals" } },
    gain: { name: "Gain", control: "text", description: "The nested Banner/Gain's Amount; empty for none", if: { arg: "state", eq: "Medals" } },
  },
  args: { state: "Medals", label: "Leaderboard", medals: "124", gain: "+3" },
  render: (a) => html`<div class="sb-green"></div><${LeaderboardChip} ...${a} />`,
};

export const Medals = {};
export const RankUp = { name: "Rank up", args: { state: "Rank up" } };
