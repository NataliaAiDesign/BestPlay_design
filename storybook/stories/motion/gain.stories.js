import { html, useRef, useState } from "../../../app/vendor/htm-preact.js";
import { gain, Roll } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

function Float() {
  const at = useRef(null);
  return html`<${Stage} go=${() => gain(at.current, "+50")}>
    <img ref=${at} src="assets/home/coin.webp" alt="" style="width:calc(200 * var(--u))" />
  <//>`;
}

// the +3 pops beside the figure and slides into it; the figure rolls to its new value and lands where it is
function Into() {
  const at = useRef(null), [n, setN] = useState(124);
  return html`<${Stage} go=${() => gain(at.current, "+3", { into: true }).then(() => setN((v) => v + 3))}>
    <span class="sb-pill"><img src="assets/trove/emerald.webp" alt="" /><span ref=${at}><${Roll} value=${String(n)} /></span></span>
  <//>`;
}

export default {
  title: "Motion/Gain",
  parameters: {
    ...about(
      "A “+N” for what was just won, in Baloo yellow/200 with an amber/650 outline. Two ways: it **floats** up from where it was won " +
        "and fades (a tap that wins one, a level done), or it pops **into** a figure: beside it, then it slides into it, the figure " +
        "rolls to its new value (Roll) and lands where it is (Land). Drawn over everything, in the app's overlay.",
      "`gain(at, \"+50\")` and `gain(figure, \"+3\", { into: true })` in `app/src/ui/motion.js` (a promise kept when it has slid in: " +
        "change the figure then); `.mo-gain` in `app/motion.css`, the moves mo-rise, mo-in and mo-out.",
      "the words. Floating: Baloo 60, 0.9 s. Into a figure: the figure's own size, 0.4 s in, 0.35 s still, 0.25 s into it.",
    ),
    stage: { w: 1074, h: 420 },
  },
  argTypes: { way: { name: "Way", control: "inline-radio", options: ["Float", "Into a figure"] } },
  args: { way: "Float" },
  render: ({ way }) => (way === "Float" ? html`<${Float} />` : html`<${Into} />`),
};

export const Floats = { name: "Floats up" };
export const IntoAFigure = { name: "Into a figure", args: { way: "Into a figure" } };
