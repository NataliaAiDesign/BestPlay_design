import { html } from "../../../app/vendor/htm-preact.js";
import { AlertsBar } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "Current UI/Alerts bar",
  parameters: {
    ...docs(
      "Turn on alerts on the Home as the app looks today (\"Home - First cash out current\", on Current UI/Home screen with Alerts on, under the card), " +
        "once the run has asked and while notifications are off: the white bell (First cash out/Bell, Look White, ringing now and then), " +
        "the words and what it pays. Pressed, Earn more with Notifications.",
      ["Current UI/Alerts bar", "First cash out/Bell"],
    ),
  },
  argTypes: { amount: { name: "Amount", control: "text" } },
  args: { amount: "+$0.50" },
  render: ({ amount }) => html`<section class="hc-k hc-alerts" style="margin-top: 0"><${AlertsBar} amount=${amount} onOpen=${() => {}} /></section>`,
};

export const Default = {};
