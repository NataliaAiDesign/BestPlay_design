import { html, useRef } from "../../../app/vendor/htm-preact.js";
import { play } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

// the Events tab's badge shrinks away once seen
function Demo() {
  const dot = useRef(null);
  const go = () => { dot.current.classList.remove("mo-clear"); setTimeout(() => play(dot.current, "clear"), 900); };
  return html`<${Stage} go=${go}>
    <span style="position:relative;display:block;width:calc(160 * var(--u));height:calc(160 * var(--u))">
      <img src="assets/home/tab-events.svg" alt="" style="width:100%;height:100%" />
      <span ref=${dot} style="position:absolute;right:calc(-14 * var(--u));top:calc(-14 * var(--u));width:calc(56 * var(--u));height:calc(56 * var(--u));border-radius:50%;background:var(--p-red-500);box-shadow:0 0 0 calc(6 * var(--u)) var(--p-white)"></span>
    </span>
  <//>`;
}

export default {
  title: "Motion/Badge clear",
  parameters: {
    ...about(
      "A badge shrinks into its own middle and fades once it has been seen: the dot on a tab, after the tab is opened. In the mockup kit " +
        "the badge waits 3 seconds after its tab opens (`--mo-delay: 3s`); the rule is still to be confirmed.",
      "`play(badge, \"clear\")` in `app/src/ui/motion.js`; `.mo-clear` in `app/motion.css`, the move mo-out.",
      "`--mo-delay`. 0.4 s on `--easing-smooth`.",
    ),
    stage: { w: 1074, h: 340 },
  },
  render: () => html`<${Demo} />`,
};

export const Default = {};
