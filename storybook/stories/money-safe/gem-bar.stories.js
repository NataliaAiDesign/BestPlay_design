import { html } from "../../../app/vendor/htm-preact.js";
import { GemBar } from "../../../app/src/screens/tasks.js";
import { docs } from "../figma.js";

export default {
  title: "Money Safe/Gem bar",
  parameters: {
    ...docs(
      "The gems towards opening the safe, on the Money Safe popup's top: the count, the gem and the bar (Money Safe/Progress bar: the " +
        "Track at full length, 324, the Fill 45 + 26.5 x gems long). A small component of its own inside Money Safe/Header, so the header " +
        "is not copied once per count.",
      ["Money Safe/Gem bar", "Money Safe/Progress bar"],
    ),
    screen: "tk fig tk-safe",
    stage: { w: 522, h: 95 },
  },
  argTypes: { gems: { name: "Gems", control: { type: "range", min: 5, max: 10, step: 1 } } },
  args: { gems: 5 },
  render: (a) => html`<div class="f" style="--x:0;--y:0;--w:522;--h:95;background:var(--p-amber-400)"></div><${GemBar} ...${a} />`,
};

export const Gems5 = { name: "Gems=5" };
export const Gems8 = { name: "Gems=8", args: { gems: 8 } };
export const Gems10 = { name: "Gems=10", args: { gems: 10 } };
