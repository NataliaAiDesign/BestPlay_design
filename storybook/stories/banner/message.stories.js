import { html } from "../../../app/vendor/htm-preact.js";
import { Message } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Message",
  parameters: {
    ...docs(
      "One line across the bar's 40 dp row (1080 × 120, at 72 on the bar) when it has nothing else to show. Offline: no internet, " +
        "its Message, after the no-wifi icon (Medium 36). Launch: the first open of a game with BestPlay, the logo and Ready to earn " +
        "with BestPlay (Bold 48, BestPlay in yellow/200).",
      "Banner/Message",
    ),
    stage: { w: 1074, h: 120 },
  },
  argTypes: {
    kind: { name: "Kind", control: "inline-radio", options: ["Offline", "Launch"] },
    message: { name: "Message", control: "text", if: { arg: "kind", eq: "Offline" } },
  },
  args: { kind: "Offline", message: "Connect to the internet to use BestPlay features." },
  render: (a) => html`<div class="sb-green"></div><${Message} ...${a} y=${0} />`,
};

export const Offline = {};
export const Launch = { args: { kind: "Launch" } };
