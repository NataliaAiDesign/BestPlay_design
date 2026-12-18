import { html } from "../../../app/vendor/htm-preact.js";
import { Logo } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Logo",
  parameters: {
    ...docs("The BestPlay gamepad, a picture (app/assets/banner/logo.webp): on the right of the bar, and in the Launch message.", "Banner/Logo"),
    stage: { w: 102, h: 66 },
  },
  render: () => html`<div class="sb-green"></div><${Logo} />`,
};

export const Default = {};
