import { html } from "../../../app/vendor/htm-preact.js";
import { MilestonePath, stepReward } from "../../../app/src/screens/referral-ui.js";
import { FR } from "../../../app/src/core/referral.js";
import { docs } from "../figma.js";
import { PAGE } from "./rf.js";

const STATES = ["Done", "Now", "Ready", "Locked"];
const opt = { control: "inline-radio", options: STATES };

export default {
  title: "Referral/Milestone path",
  parameters: {
    ...docs(
      "A friend's 7 milestones in a row on the Milestone sheet: a Path step each (exposed: its State, its Reward), joined by the Progress " +
        "bar's parts (a Fill up to a milestone reached, Ready up to one to collect, a Track after).",
      "Referral/Milestone path",
    ),
    ...PAGE, stage: { w: 1074, h: 266 },
  },
  argTypes: Object.fromEntries(FR.map((_, i) => ["s" + i, { name: `Step ${i + 1}`, ...opt }])),
  args: { s0: "Done", s1: "Done", s2: "Now", s3: "Locked", s4: "Locked", s5: "Locked", s6: "Locked" },
  render: (a) => {
    const steps = FR.map((m, i) => { const st = a["s" + i].toLowerCase(); return { state: st, reward: stepReward(m, st === "now") }; });
    return html`<div class="sb-white"><${MilestonePath} steps=${steps} /></div>`;
  },
};

export const Default = {};
export const ReadyToCollect = { name: "One ready to collect", args: { s2: "Done", s3: "Ready", s4: "Now" } };
