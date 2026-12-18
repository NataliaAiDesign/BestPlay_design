import { html, useState } from "../../../app/vendor/htm-preact.js";
import { LetterWave } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

function Demo({ from, text }) {
  const [run, setRun] = useState(0);
  return html`<${Stage} go=${() => setRun((n) => n + 1)}>
    <span class="sb-line"><${LetterWave} text=${text} from=${from} run=${run} /></span>
  <//>`;
}

export default {
  title: "Motion/Letter wave",
  parameters: {
    ...about(
      "Each letter of a line hops once, a little bigger, one after another: from the start, like a light passing over the words, or out " +
        "from the middle, after the line has popped. Words never break in the middle; a screen reader reads the line once, as words.",
      "`<LetterWave text=… from=\"start\" | \"middle\" run=… />` in `app/src/ui/motion.js` (a new `run` plays it again); `.mo-wave` in " +
        "`app/motion.css`, the move mo-hop.",
      "From (start, middle); `step`, the time from one letter to the next (35 ms); `--mo-delay`. Each hop 0.27 s.",
    ),
    stage: { w: 1074, h: 300 },
  },
  argTypes: { from: { name: "From", control: "inline-radio", options: ["start", "middle"] }, text: { name: "Words", control: "text" } },
  args: { from: "start", text: "Collect Game Coins!" },
  render: (a) => html`<${Demo} ...${a} />`,
};

export const FromTheStart = { name: "From the start" };
export const FromTheMiddle = { name: "From the middle", args: { from: "middle" } };
