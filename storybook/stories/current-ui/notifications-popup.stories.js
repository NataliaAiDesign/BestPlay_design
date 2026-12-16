import { html } from "../../../app/vendor/htm-preact.js";
import { NotifyPopup } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "Current UI/Notifications popup",
  parameters: {
    ...docs(
      "Earn more with Notifications, in cash, on the Home as the app looks today (\"Home - First cash out current\": Tutorial · 9 and " +
        "Progress · Earn more with Notifications): after the coach on the bar in the cash onboarding, and from Turn on alerts. The fox " +
        "with the phone (a picture) over the green and blue head of the white card, what it pays with the bills by it, why (the bulb's " +
        "note), Turn on notifications with the phone's bell, and Get $0.50 (Action). Get: the phone asks (First cash out/Phone ask), or, " +
        "when it was told no before, its settings open straight away. No X: a tap off the card closes it, with no cash. The new Home's " +
        "popup, with an X, is First cash out/Notifications popup, in Figma only.",
      "Current UI/Notifications popup",
    ),
    frame: "screen",
    layout: "padded",
  },
  argTypes: { amount: { name: "Amount", control: "text", description: "The Action button says Get and the same amount" } },
  args: { amount: "$0.50" },
  render: ({ amount }) => html`<${NotifyPopup} amount=${amount} onTurnOn=${() => {}} onClose=${() => {}} />`,
};

export const Default = {};
