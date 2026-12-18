import { html, useRef } from "../../../app/vendor/htm-preact.js";
import { play } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

function Demo({ src }) {
  const el = useRef(null);
  return html`<${Stage} go=${() => play(el.current, "spin")}>
    <img ref=${el} src=${src} alt="" style="width:calc(220 * var(--u));height:calc(220 * var(--u));object-fit:contain" />
  <//>`;
}

export default {
  title: "Motion/Coin spin",
  parameters: {
    ...about(
      "Turns once all the way round on its upright axis, like a tossed coin, fast at first and slowing to a stop: a logo as it " +
        "appears, a medal or a coin that was just won.",
      "`play(el, \"spin\")` in `app/src/ui/motion.js`; `.mo-spin` in `app/motion.css`, the move mo-spin.",
      "`--mo-delay`. 0.55 s on `--easing-snappy`.",
    ),
    stage: { w: 1074, h: 360 },
  },
  argTypes: { src: { name: "Picture", control: "inline-radio", options: ["assets/home/coin.webp", "assets/home/logo-bsp.webp"], labels: { "assets/home/coin.webp": "Coin", "assets/home/logo-bsp.webp": "Logo" } } },
  args: { src: "assets/home/coin.webp" },
  render: (a) => html`<${Demo} ...${a} />`,
};

export const Coin = {};
export const Logo = { args: { src: "assets/home/logo-bsp.webp" } };
