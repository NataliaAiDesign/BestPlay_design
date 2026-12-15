import { html } from "../../../app/vendor/htm-preact.js";
import { CashPopup } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "First cash out/Cash popup",
  parameters: {
    ...docs(
      "The cash popup of \"Home - First cash out current\" (the frames Congrats_cash 42618 and 44418): the light rays, the fox on the " +
        "bills (a picture) over the purple card, the title, the amount in gold with the bills by it, a line and the green button. Kind " +
        "Welcome: the cash onboarding's welcome reward (Welcome Reward, the +$0.50 counting up, Claim Now!, with the video tag when a " +
        "video plays first). Kind Congrats: the first cash out is ready (Congrats, the balance, Cash Out Now!, which opens the first cash " +
        "out's sheet; a tap off the card goes back to the Home). It replaces First cash out/Unlocked popup, which the app no longer draws.",
      "First cash out/Unlocked popup",
    ),
    frame: "screen",
    layout: "padded",
  },
  argTypes: {
    kind: { name: "Kind", control: "inline-radio", options: ["Welcome", "Congrats"] },
    amount: { name: "Amount", control: "text" },
    ad: { name: "Video", control: "boolean", if: { arg: "kind", eq: "Welcome" } },
  },
  args: { kind: "Congrats", amount: "$10.15", ad: false },
  render: ({ kind, amount, ad }) => html`<${CashPopup} kind=${kind} amount=${amount} ad=${kind === "Welcome" && ad}
    onAction=${() => {}} onContinue=${kind === "Congrats" ? () => {} : undefined} />`,
};

export const Congrats = {};
export const Welcome = { name: "Welcome Reward", args: { kind: "Welcome", amount: "+$0.50", ad: true } };
