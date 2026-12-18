import { html, useRef } from "../../../app/vendor/htm-preact.js";
import { play } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

function Demo({ top }) {
  const bar = useRef(null);
  return html`<${Stage} go=${() => play(bar.current, "edge")}>
    <span ref=${bar} class=${"sb-line" + (top ? " mo-top" : "")}
      style="display:flex;align-items:center;justify-content:center;width:100%;height:calc(180 * var(--u));background:var(--p-blue-550)">Collect Game Coins!</span>
  <//>`;
}

export default {
  title: "Motion/Edge light",
  parameters: {
    ...about(
      "A light runs along a bar's edge, from left to right, then fades: the bar has just arrived, or something in it changed. It goes " +
        "well with the shine that sweeps over a button (the app's `ev-shine`, `tt-open-shine`, `ob-hint-shine`).",
      "`play(el, \"edge\")` in `app/src/ui/motion.js`; `.mo-edge` (`.mo-top`) in `app/motion.css`, the move mo-edge. It uses the bar's `::after`.",
      "Top edge (`.mo-top`; the bottom edge otherwise); `--mo-glow`, the colour (blue/150); `--mo-delay`. 2.2 s.",
    ),
    stage: { w: 1074, h: 340 },
  },
  argTypes: { top: { name: "Top edge", control: "boolean" } },
  args: { top: false },
  render: (a) => html`<${Demo} ...${a} />`,
};

export const BottomEdge = { name: "Bottom edge" };
export const TopEdge = { name: "Top edge", args: { top: true } };
