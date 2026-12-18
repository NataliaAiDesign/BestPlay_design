import { html } from "../../../app/vendor/htm-preact.js";
import { NotifyPopup } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "Current UI/Notifications popup",
  parameters: {
    ...docs(
      "Earn more with Notifications, in cash, on the Home as the app looks today (\"Home - First cash out current\": Tutorial · 9 and " +
        "Progress · Earn more with Notifications): after the coach on the bar in the cash onboarding, and from Turn on alerts. The fox " +
        "with the phone (a picture) over the green and blue head of the white card, what it pays with the bills by it (the figure counts up from $0.00 as the popup comes in, the bills drop in " +
        "as it gets there), why (the bulb's note), Turn on notifications with the phone's bell, and Get $0.50 (Action: blue, so it calls for the tap with a light running across it and a little " +
        "bounce, Highlight's shine, not the gold, once the figure has counted and the bills have dropped in). Get: the phone asks (First cash out/Phone ask), or, " +
        "when it was told no before, its settings open straight away. No X: a tap off the card closes it, with no cash. The new Home's " +
        "popup, with an X, is First cash out/Notifications popup, in Figma only.",
      "Current UI/Notifications popup",
    ),
    frame: "screen",
    layout: "padded",
  },
  argTypes: { cash: { name: "Amount", control: { type: "number", min: 0.05, step: 0.05 }, description: "What it pays, in dollars: the figure counts up to it, and the Action button says Get and the same amount" } },
  args: { cash: 0.5 },
  render: ({ cash }) => html`<${NotifyPopup} key=${cash} cash=${cash} onTurnOn=${() => {}} onClose=${() => {}} />`,
};

export const Default = {};
