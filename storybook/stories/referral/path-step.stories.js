import { html } from "../../../app/vendor/htm-preact.js";
import { PathStep } from "../../../app/src/screens/referral-ui.js";
import { docs } from "../figma.js";
import { page, PAGE } from "./rf.js";

export default {
  title: "Referral/Path step",
  parameters: {
    ...docs(
      "One milestone of the Milestone path: its Badge and its Reward under it. Done: reached and paid. Now: the one just reached, ringed, " +
        "its reward in green. Ready: reached, still to collect (the amber badge). Locked: still to come.",
      "Referral/Path step",
    ),
    ...PAGE,
  },
  argTypes: { state: { name: "State", control: "inline-radio", options: ["Done", "Now", "Ready", "Locked"] }, reward: { name: "Reward", control: "text" } },
  args: { state: "Now", reward: "+$0.50" },
  render: ({ state, reward }) => page(html`<div class="rf-card sb-pad sb-row"><${PathStep} n="3" state=${state.toLowerCase()} reward=${reward} /></div>`),
};

export const Done = { args: { state: "Done", reward: "50K" } };
export const Now = {};
export const Ready = { args: { state: "Ready", reward: "$1.50" } };
export const Locked = { args: { state: "Locked", reward: "$3" } };
