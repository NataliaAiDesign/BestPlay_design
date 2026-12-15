import { html } from "../../../app/vendor/htm-preact.js";
import { Dim } from "../../../app/src/ui/onboarding-parts.js";
import { docs } from "../figma.js";

export default {
  title: "Onboarding/Dim",
  parameters: {
    ...docs(
      "The dim over the Home while the coach shows a task (alpha/black 90%): one place is lit, the card or a task on it (its corners " +
        "32), and what is dim cannot be pressed. The waits for the App Store and a video (Onboarding/Wait line) are on the same dim.",
      "Onboarding/Dim",
    ),
    stage: { w: 1074, h: 700 },
  },
  render: () => html`<div class="sb-clip"><div class="sb-home"></div><${Dim} x=${18} y=${180} w=${1038} h=${342} W=${1074} H=${700} /></div>`,
};

export const CardLit = { name: "Card lit" };
