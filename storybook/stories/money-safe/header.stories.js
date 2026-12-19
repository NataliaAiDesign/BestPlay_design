import { html } from "../../../app/vendor/htm-preact.js";
import { SafeHeader } from "../../../app/src/screens/tasks.js";
import { docs } from "../figma.js";

export default {
  title: "Money Safe/Header",
  parameters: {
    ...docs(
      "The top of the Money Safe popup, 956 x 580: the safe and its money on the card's orange, Money Safe, and its line with the Gem " +
        "bar (Money Safe/Gem bar). At 10 of 10 it says the safe is ready. The tasks scroll under it. The safe is its own picture: " +
        "it lands on its feet, then wiggles every 2.6 s (mo-in, mo-bell at --mo-swing 0.2; still with reduced motion).",
      "Money Safe/Header",
    ),
    screen: "tk fig go tk-safe",
    stage: { w: 956, h: 580 },
  },
  argTypes: {
    label: { name: "Label", control: "text" },
    gems: { name: "Gems", control: { type: "range", min: 5, max: 10, step: 1 }, description: "The Gem bar's variant (Gems = 5 to 10)" },
  },
  args: { label: "Open a safe", gems: 5 },
  render: (a) => html`<${SafeHeader} ...${a} />`,
};

export const NoneDone = { name: "None done" };
export const AFewDone = { name: "A few done", args: { gems: 7 } };
export const Ready = { args: { label: "Safe is ready", gems: 10 } };
