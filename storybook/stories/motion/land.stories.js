import { html, useRef } from "../../../app/vendor/htm-preact.js";
import { play } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

function Demo({ src, tilt, here }) {
  const el = useRef(null);
  return html`<${Stage} go=${() => play(el.current, "land")}>
    <img ref=${el} src=${src} alt="" class=${(tilt ? "mo-tilt " : "") + (here ? "mo-here" : "")}
      style="width:calc(220 * var(--u));height:calc(220 * var(--u));object-fit:contain" />
  <//>`;
}

export default {
  title: "Motion/Land",
  parameters: {
    ...about(
      "Something arrives in its slot: it pops a little bigger with a glow round it, dips, and settles. After a flight (a box or a reward " +
        "that lands in the bar), or in place, when a medal's count goes up (Already there). An icon can tilt as it pops. Different from " +
        "the balance's `bump`, which only grows and shrinks back as each coin lands.",
      "`play(el, \"land\")` in `app/src/ui/motion.js`; `.mo-land` (`.mo-here`, `.mo-tilt`) in `app/motion.css`, the moves mo-pop and mo-shadow.",
      "Already there (`.mo-here`), Tilt (`.mo-tilt`); `--mo-glow`, the glow's colour (yellow/200); `--mo-delay`. 0.7 s.",
    ),
    stage: { w: 1074, h: 400 },
  },
  argTypes: {
    src: { name: "Picture", control: "inline-radio", options: ["assets/trove/box.webp", "assets/trove/emerald.webp", "assets/home/coin.webp"], labels: { "assets/trove/box.webp": "Box", "assets/trove/emerald.webp": "Emerald", "assets/home/coin.webp": "Coin" } },
    tilt: { name: "Tilt", control: "boolean" },
    here: { name: "Already there", control: "boolean" },
  },
  args: { src: "assets/trove/box.webp", tilt: false, here: false },
  render: (a) => html`<${Demo} ...${a} />`,
};

export const Arrives = {};
export const Tilts = { name: "An icon that tilts", args: { src: "assets/trove/emerald.webp", tilt: true } };
export const AlreadyThere = { name: "Already there", args: { src: "assets/home/coin.webp", here: true, tilt: true } };
