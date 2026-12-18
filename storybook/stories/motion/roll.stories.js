import { html, useState } from "../../../app/vendor/htm-preact.js";
import { Roll } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

// a figure that goes up by one, or a word that turns into another, each time it plays
function Demo({ kind }) {
  const steps = kind === "word" ? ["Leaderboard", "Events"] : ["124", "125", "126", "127"], [i, setI] = useState(0);
  return html`<${Stage} go=${() => setI((n) => n + 1)}>
    <span class=${kind === "word" ? "sb-line" : "sb-big"}><${Roll} value=${steps[i % steps.length]} /></span>
  <//>`;
}

export default {
  title: "Motion/Roll",
  parameters: {
    ...about(
      "A figure or a word rolls up to its next one: the old one goes up and out, the new one comes up from below and settles with a " +
        "little overshoot. For a count that goes up by a step (medals, a rank, 2/8 to 3/8) or a label that turns into another. It takes " +
        "the room of the wider of the two, so nothing beside it jumps. A count that runs up through many numbers is `useCount` " +
        "(app/src/ui/kit.js), not this.",
      "`<Roll value=… />` in `app/src/ui/motion.js` (a Swap on its upright axis); `.mo-swap.mo-y` in `app/motion.css`, the moves mo-in and mo-out.",
      "the value; a class for its type. In 0.4 s on `--easing-bouncy`, out in 0.25 s.",
    ),
    stage: { w: 1074, h: 320 },
  },
  argTypes: { kind: { name: "What rolls", control: "inline-radio", options: ["figure", "word"] } },
  args: { kind: "figure" },
  render: (a) => html`<${Demo} ...${a} />`,
};

export const Figure = { name: "A figure" };
export const Word = { name: "A word", args: { kind: "word" } };
