import { html } from "../../../app/vendor/htm-preact.js";
import { Bell } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "First cash out/Bell",
  parameters: {
    ...docs(
      "The bell of the notifications ask: Look Phone (the phone's blue, flat) on the phone's own ask and on Earn more with Notifications; " +
        "Look White on Turn on alerts on the Home (Current UI/Alerts bar). It rings every 2.6 s wherever it is drawn, as every bell of " +
        "the app does (mo-bell); still with reduced motion. (Look Gold is the new Home's, in Figma only.)",
      "First cash out/Bell",
    ),
    stage: { w: 124, h: 124 },
  },
  argTypes: { look: { name: "Look", control: "inline-radio", options: ["Phone", "White"] } },
  args: { look: "Phone" },
  render: ({ look }) => html`${look === "White" ? html`<span class="sb-blue"></span>` : null}<${Bell} x=${20} y=${20} w=${84} look=${look.toLowerCase()} />`,
};

export const Phone = {};
export const White = { args: { look: "White" } };
