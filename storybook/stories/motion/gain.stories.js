import { html, useRef, useState } from "../../../app/vendor/htm-preact.js";
import { gain, Roll } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

function Float({ emerald }) {
  const at = useRef(null);
  return html`<${Stage} go=${() => gain(at.current, "+50", { emerald })}>
    <img ref=${at} src="assets/home/coin.webp" alt="" style="width:calc(200 * var(--u))" />
  <//>`;
}

// the +3 pops beside the figure and slides into it; the figure rolls to its new value and lands where it is
function Into({ emerald }) {
  const at = useRef(null), [n, setN] = useState(124);
  return html`<${Stage} go=${() => gain(at.current, "+3", { into: true, emerald }).then(() => setN((v) => v + 3))}>
    <span class="sb-pill"><img src="assets/trove/emerald.webp" alt="" /><span ref=${at}><${Roll} value=${String(n)} /></span></span>
  <//>`;
}

// from below: a big +50 pops up under the pill and flies up into its figure, which rolls to its new value and lands
function Below({ emerald }) {
  const at = useRef(null), pill = useRef(null), [n, setN] = useState(1200);
  return html`<${Stage} go=${() => gain(at.current, "+50", { into: true, below: pill.current, emerald }).then(() => setN((v) => v + 50))}>
    <span ref=${pill} class="sb-pill"><img src="assets/home/coin.webp" alt="" /><span ref=${at}><${Roll} value=${n.toLocaleString("en-US")} /></span></span>
  <//>`;
}

export default {
  title: "Motion/Gain",
  parameters: {
    ...about(
      "A “+N” for what was just won, in Baloo yellow/200 with an orange/700 outline (Figma's Banner/Gain); for emeralds (Emerald) " +
        "green/100 outlined in green/800. Two ways: it **floats** up from where it was won " +
        "and fades (a tap that wins one, a level done), or it pops **into** a figure: beside it, then it slides into it, the figure " +
        "rolls to its new value (Roll) and lands where it is (Land). Into a figure **from below**, it pops up big under the figure's " +
        "pill or chip and flies up into it (a balance, a count in a bar). Drawn over everything, in the app's overlay.",
      "`gain(at, \"+50\")`, `gain(figure, \"+3\", { into: true })` and `gain(figure, \"+50\", { into: true, below: pill })` in " +
        "`app/src/ui/motion.js` (a promise kept when it has slid in: change the figure then), `emerald: true` for the green; `.mo-gain` " +
        "in `app/motion.css`, the moves mo-rise, mo-in and mo-out.",
      "the words; Emerald. Floating: Baloo 60, 0.9 s. Into a figure: the figure's own size, 0.4 s in, 0.35 s still, 0.25 s into it. From below: " +
        "Baloo 72, 12 px under the pill, rising 48 px as it pops in; the same timing, and it shrinks to 55% as it flies in.",
    ),
    stage: { w: 1074, h: 420 },
  },
  argTypes: {
    way: { name: "Way", control: "inline-radio", options: ["Float", "Into a figure", "From below"] },
    emerald: { name: "Emerald", control: "boolean" },
  },
  args: { way: "Float", emerald: false },
  render: ({ way, emerald }) => {
    const Way = way === "Float" ? Float : way === "From below" ? Below : Into;
    return html`<${Way} key=${way + emerald} emerald=${emerald} />`;
  },
};

export const Floats = { name: "Floats up" };
export const IntoAFigure = { name: "Into a figure", args: { way: "Into a figure" } };
export const FromBelow = { name: "From below", args: { way: "From below" } };
