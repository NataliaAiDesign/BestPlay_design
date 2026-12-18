import { html } from "../../../app/vendor/htm-preact.js";
import { CashpotChip } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Cashpot chip",
  parameters: {
    ...docs(
      "The event's Cashpot on the right of the bar (720 × 90). State = Progress: the Prize, then the emeralds towards the Goal in the " +
        "light pill and what was just won (Banner/Gain, Green). State = Goal reached: shown once, with the card under the bar " +
        "(Banner/Card, Kind = Event). The emerald is the event's (assets/trove/emerald.webp).",
      "Banner/Cashpot chip",
    ),
    stage: { w: 720, h: 90 },
  },
  argTypes: {
    state: { name: "State", control: "inline-radio", options: ["Progress", "Goal reached"] },
    prize: { name: "Prize", control: "text" },
    emeralds: { name: "Emeralds", control: "text", if: { arg: "state", eq: "Progress" } },
    goal: { name: "Goal", control: "text", if: { arg: "state", eq: "Progress" } },
    gain: { name: "Gain", control: "text", description: "The nested Banner/Gain's Amount; empty for none", if: { arg: "state", eq: "Progress" } },
  },
  args: { state: "Progress", prize: "$4,000", emeralds: "5,595", goal: "/9,999", gain: "+12" },
  render: (a) => html`<div class="sb-green"></div><${CashpotChip} ...${a} />`,
};

export const Progress = {};
export const GoalReached = { name: "Goal reached", args: { state: "Goal reached" } };
