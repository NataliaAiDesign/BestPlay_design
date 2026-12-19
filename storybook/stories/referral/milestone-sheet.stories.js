import { html } from "../../../app/vendor/htm-preact.js";
import { MilestoneSheet, stepReward } from "../../../app/src/screens/referral-ui.js";
import { FR } from "../../../app/src/core/referral.js";
import { docs } from "../figma.js";
import { layer, PAGE } from "./rf.js";

export default {
  title: "Referral/Milestone sheet",
  parameters: {
    ...docs(
      "A friend reached a milestone: the sheet comes up from the foot, the fox duo and the bills rising over it (as on the first cash out's " +
        "Well done!). The reward leads (Milestone, the Amount by the cash, the Friend who earned it), the 7 milestones as a path (Referral/" +
        "Milestone path), the Next reward, Collect (the cash flies to the top bar: Referral/Cash landed) and Invite more friends (the cash goes " +
        "to the balance and the share menu opens). In the app it is alive as it comes up (Figma shows it still): the amount counts up from " +
        "$0.00 and the cash drops in by it, then the milestone is reached on the path (the bar into it fills and glows, its dot lands in " +
        "its ring, its reward rises in), and Collect then calls for the tap (Highlight).",
      "Referral/Milestone sheet",
    ),
    ...PAGE, stage: { w: 1080, h: 1931 },
  },
  argTypes: {
    milestone: { name: "Milestone", control: "text" },
    amount: { name: "Amount", control: "text" },
    friend: { name: "Friend", control: "text" },
    nextTitle: { name: "Next title", control: "text" },
    nextAmount: { name: "Next amount", control: "text" },
    showNext: { name: "Show next reward", control: "boolean" },
    invite: { name: "Invite", control: "text" },
    showInvite: { name: "Show invite", control: "boolean" },
    steps: { table: { disable: true } },
    button: { table: { disable: true } },
  },
  args: {
    milestone: "Milestone 3 of 7 reached", amount: "+$0.50", friend: "Friend #1 earned $2 since joining",
    nextTitle: "Friend #1 earns $3", nextAmount: "+$1.50", showNext: true, invite: "Invite more friends", showInvite: true,
  },
  render: ({ nextTitle, nextAmount, showNext, ...a }) => layer(html`<div class="pp-scrim rf-mss on">
    <${MilestoneSheet} ...${a} next=${showNext && { t: nextTitle, v: nextAmount }} />
  </div>`),
};

export const Default = {};
// the seventh: the path all done, the last one ringed, no next reward
const LAST = FR.map((m, i) => ({ state: i < 6 ? "done" : "now", reward: stepReward(m, i === 6) }));
export const LastMilestone = {
  name: "The last milestone",
  args: { milestone: "Milestone 7 of 7 reached", amount: "+$10.00", friend: "Friend #1 earned $20 since joining", showNext: false, steps: LAST, button: "Collect $10.00" },
};
