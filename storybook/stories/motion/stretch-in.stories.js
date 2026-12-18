import { html, useRef } from "../../../app/vendor/htm-preact.js";
import { EmeraldBar } from "../../../app/src/ui/emerald-bar.js";
import { play } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

function Demo() {
  const box = useRef(null);
  return html`<${Stage} go=${() => play(box.current.querySelector(".emb"), "stretch")}>
    <span ref=${box}><${EmeraldBar} x=${294} y=${95} count="1250 /  2000" done=${0.625} /></span>
  <//>`;
}

export default {
  title: "Motion/Stretch in",
  parameters: {
    ...about(
      "A bar unfolds from its middle to its full width as it appears, settling with a little overshoot: a bar or a strip that arrives.",
      "`play(el, \"stretch\")` in `app/src/ui/motion.js`; `.mo-stretch` in `app/motion.css`, the move mo-in.",
      "`--mo-delay`. 0.4 s on `--easing-bouncy`.",
    ),
    stage: { w: 1074, h: 300 },
  },
  render: () => html`<${Demo} />`,
};

export const Default = {};
