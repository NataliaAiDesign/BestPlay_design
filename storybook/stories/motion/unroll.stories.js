import { html, useRef } from "../../../app/vendor/htm-preact.js";
import { play } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

// the line comes out from behind the logo, stays a moment, and rolls back into it
function Demo() {
  const line = useRef(null);
  const go = () => play(line.current, "unroll").then(() => new Promise((r) => setTimeout(r, 1400))).then(() => play(line.current, "unroll-back"));
  return html`<${Stage} go=${go}>
    <span style="display:flex;align-items:center;gap:calc(24 * var(--u))">
      <img src="assets/home/logo-bsp.webp" alt="" style="position:relative;z-index:1;width:calc(150 * var(--u));height:calc(150 * var(--u));object-fit:contain" />
      <span ref=${line} class="sb-line" style="opacity:0">Collect Game Coins!</span>
    </span>
  <//>`;
}

export default {
  title: "Motion/Unroll",
  parameters: {
    ...about(
      "A line slides out from behind the icon on its left, as if unrolled from it, and later rolls back into it: a short message that " +
        "belongs to the icon, shown for a moment. The icon stays put.",
      "`play(el, \"unroll\")`, then `play(el, \"unroll-back\")`, in `app/src/ui/motion.js`; `.mo-unroll` (and `.mo-back`) in " +
        "`app/motion.css`: one move, mo-unroll, played forwards and backwards.",
      "`--mo-dx`: where it starts, behind the icon (100 Figma pixels to the left); `--mo-delay`. 0.55 s each way.",
    ),
    stage: { w: 1074, h: 320 },
  },
  render: () => html`<${Demo} />`,
};

export const Default = { name: "Out and back" };
