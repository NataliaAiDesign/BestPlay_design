import { html } from "../../../app/vendor/htm-preact.js";
import { Bulb } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "First cash out/Bulb",
  parameters: {
    ...docs(
      "The tips' mark: the bulb on its green disc, by the note of Earn more with Notifications and by the line about the coins on the " +
        "first cash out's sheet.",
      "First cash out/Bulb",
    ),
    stage: { w: 155, h: 155 },
  },
  render: () => html`<${Bulb} x=${20} y=${20} />`,
};

export const Default = {};
