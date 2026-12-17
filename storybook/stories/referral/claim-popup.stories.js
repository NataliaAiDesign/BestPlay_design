import { html } from "../../../app/vendor/htm-preact.js";
import { ClaimPopup } from "../../../app/src/screens/referral-ui.js";
import { docs } from "../figma.js";
import { layer, PAGE } from "./rf.js";

export default {
  title: "Referral/Claim popup",
  parameters: {
    ...docs(
      "A friend's code accepted, over the dim: the title, the onboarding's Coin pile, the coins it gives at once, the gifts still to " +
        "open and See my rewards; the coins then fly to the header's balance. A milestone reached is Referral/Milestone sheet.",
      "Referral/Claim popup",
    ),
    ...PAGE, stage: { w: 1080, h: 1760 },
  },
  argTypes: {
    title: { name: "Title", control: "text" },
    amount: { name: "Amount", control: "text" },
    message: { name: "Message", control: "text" },
  },
  args: { title: "Code accepted!", amount: "+200,000", message: "Keep playing to open 7 gifts, 2,000,000 coins in all." },
  render: (a) => layer(html`<div class="pp-scrim on"><${ClaimPopup} ...${a} /></div>`),
};

export const CodeAccepted = { name: "Code accepted" };
