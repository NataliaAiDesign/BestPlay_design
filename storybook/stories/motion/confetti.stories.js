import { html, useState } from "../../../app/vendor/htm-preact.js";
import { Confetti } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

// a shower over a prize, as on You won!; Play again showers it anew
function Demo({ n, spread }) {
  const [run, setRun] = useState(1);
  return html`<${Stage} go=${() => setRun((r) => r + 1)}>
    <img src="assets/trove/sack.webp" alt="" style="width:calc(376 * var(--u));height:calc(467 * var(--u));object-fit:contain" />
    <span class="sb-big">You won!</span>
    <${Confetti} n=${n} spread=${spread} run=${run} />
  <//>`;
}

export default {
  title: "Motion/Confetti",
  parameters: {
    ...about(
      "A shower of paper from the top of the screen for a win: rectangles, ribbons and dots in the palette's golds and greens, with a " +
        "little pink, cyan and white, each falling and drifting aside, swinging and turning over as it falls, lit and shaded as it " +
        "turns. Once, more at first; over everything in its layer (the dim and the card), with nothing to press. None with reduced motion.",
      "`<Confetti n spread delay seed run />` in `app/src/ui/motion.js`, `.mo-confetti` in `app/motion.css`: two moves, mo-shower (the " +
        "fall) and mo-flutter (the swing and the turn). You won! plays it over its popup (`app/src/screens/trove-popups.js`).",
      "How many scraps (n, 100); over how long they start (spread, 2.6 s), from when (delay, s); the same shower for the same seed; a " +
        "new run plays it again. Each falls in 2.6 to 4.2 s.",
    ),
    stage: { w: 1074, h: 1400 },
  },
  argTypes: {
    n: { name: "Scraps", control: { type: "range", min: 20, max: 200, step: 10 } },
    spread: { name: "Spread (s)", control: { type: "range", min: 0.5, max: 5, step: 0.1 } },
  },
  args: { n: 100, spread: 2.6 },
  render: (a) => html`<${Demo} ...${a} />`,
};

export const Default = {};
