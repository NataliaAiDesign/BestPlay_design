import { html } from "../../../app/vendor/htm-preact.js";
import { InfoRow } from "../../../app/src/screens/referral-ui.js";
import { docs } from "../figma.js";
import { page, PAGE } from "./rf.js";

export default {
  title: "Referral/Info row",
  parameters: {
    ...docs("The note under a Pass card once all 7 are done: the first cash out's Bulb and a line.", "Referral/Info row"),
    ...PAGE,
  },
  argTypes: { text: { name: "Text", control: "text" } },
  args: { text: "All 7 milestones done. $20 earned from Friend #4." },
  render: ({ text }) => page(html`<${InfoRow}>${text}</${InfoRow}>`),
};

export const FriendPass = {};
export const WelcomeBonus = { args: { text: "All 7 rewards claimed. 2,000,000 coins are in your balance." } };
