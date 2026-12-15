import { html } from "../../../app/vendor/htm-preact.js";
import { NotifyPopup } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "First cash out/Notifications popup",
  parameters: {
    ...docs(
      "Earn more with Notifications, in cash, as the frame 46207 of \"Home - First cash out current\" draws it: after the coach on the " +
        "bar in the cash onboarding, and from Turn on alerts. The fox with the phone (a picture) over the green and blue head of the white " +
        "card, what it pays with the bills by it, why (the bulb's note), Turn on notifications with the phone's bell, and Get $0.50. Get: " +
        "the phone asks (First cash out/Phone ask), or, when it was told no before, Attention!. No X: a tap off the card closes it, with " +
        "no cash.",
      ["First cash out/Notifications popup", "First cash out/Reward chip"],
    ),
    frame: "screen",
    layout: "padded",
  },
  argTypes: { amount: { name: "Amount", control: "text" } },
  args: { amount: "$0.50" },
  render: ({ amount }) => html`<${NotifyPopup} amount=${amount} onTurnOn=${() => {}} onClose=${() => {}} />`,
};

export const Default = {};
