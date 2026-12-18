import { html, useState } from "../../../app/vendor/htm-preact.js";
import { Swap } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

// the logo and the balance take turns in one spot
function Demo() {
  const [at, setAt] = useState(0);
  return html`<${Stage} go=${() => setAt((i) => 1 - i)}>
    <${Swap} at=${at}>
      <img src="assets/home/logo-bsp.webp" alt="BestPlay" style="display:block;width:calc(150 * var(--u));height:calc(150 * var(--u));object-fit:contain" />
      <span class="sb-pill"><img src="assets/home/coin.webp" alt="" />5,900,378</span>
    <//>
  <//>`;
}

export default {
  title: "Motion/Swap",
  parameters: {
    ...about(
      "Two or more things take turns in one spot: the one there slides out sideways and fades while the next slides in from the same " +
        "side, with a tiny overshoot. A logo that gives its place to a progress for a moment, then comes back; a slot that shows one " +
        "offer at a time. The spot is as big as the biggest of them, so nothing around it moves.",
      "`<Swap at={i}>…</Swap>` in `app/src/ui/motion.js` (one child at a time, the `at`-th); `.mo-swap.mo-x` in `app/motion.css`, the " +
        "moves mo-in and mo-out.",
      "`at`, which child shows; `--mo-dx`, how far they slide (120 Figma pixels). In 0.4 s on `--easing-bouncy`, out in 0.25 s.",
    ),
    stage: { w: 1074, h: 320 },
  },
  render: () => html`<${Demo} />`,
};

export const Default = { name: "Logo and balance" };
