import { html, useRef, useState } from "../../../app/vendor/htm-preact.js";
import { flyTo, rectOf } from "../../../app/src/ui/fly.js";
import { Roll, Burst } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

// twelve coins fly from the box to the balance, which goes up as each lands
function Demo({ burst }) {
  const from = useRef(null), to = useRef(null), [n, setN] = useState(12450);
  const go = () => {
    const start = n;
    flyTo(rectOf(from.current), to.current, 12, undefined, { burst, onLand: (k, all) => setN(start + Math.round((500 * k) / all)) });
  };
  return html`<${Stage} go=${go}>
    <img ref=${from} src="assets/trove/box.webp" alt="" style="width:calc(260 * var(--u));height:calc(260 * var(--u));object-fit:contain" />
    <span class="sb-pill"><img ref=${to} src="assets/home/coin.webp" alt="" /><${Roll} value=${n.toLocaleString("en-US")} /></span>
  <//>`;
}

// in place: the light behind a prize that shows where it is (You won!'s sack), drawn under it; Play again draws it anew
function InPlace() {
  const [run, setRun] = useState(0);
  return html`<${Stage} go=${() => setRun((r) => r + 1)}>
    <span style="position:relative;display:block;width:calc(376 * var(--u));height:calc(467 * var(--u))">
      ${run > 0 && html`<${Burst} key=${run} x=${188} y=${233} />`}
      <img src="assets/trove/sack.webp" alt="" style="position:relative;display:block;width:100%;height:100%;object-fit:contain" />
    </span>
  <//>`;
}

export default {
  title: "Motion/Reward burst",
  parameters: {
    ...about(
      "The light round a reward that flies to a balance: a flash where it starts, sparks on the way and where each coin lands, and a " +
        "glow on the balance when the last one lands. The flight is the app's own (the coins' burst, arc and turn); this adds the light, " +
        "and a call as each lands so the figure can fill as they come. Play it on the clean screen, never under a dark overlay. In " +
        "place, for a prize that shows where it is rather than flies (You won!'s sack): the flash and the sparks round it, drawn in " +
        "its card behind it, so they light the card, not the dim.",
      "`flyTo(from, to, n, src, { burst: true, onLand })` in `app/src/ui/fly.js`; the light is `burst()` in `app/src/ui/motion.js`, " +
        "`.mo-fx` in `app/motion.css`, one move (mo-flash) in two looks. Without `burst` a flight is as it always was. In place: " +
        "`<Burst x y d w h delay />` in `app/src/ui/motion.js` (`.mo-burst`).",
      "Burst (on or off), `onLand(k, n)`. A flash of 780 Figma pixels for 0.7 s, twelve sparks, a glow of 210 for 0.6 s. In place: " +
        "where (x, y), the flash's size (d, 780), the ring the sparks light on (w by h, 760 by 640), when it starts (delay, s).",
    ),
    stage: { w: 1074, h: 520 },
  },
  argTypes: { burst: { name: "Burst", control: "boolean" } },
  args: { burst: true },
  render: (a) => html`<${Demo} ...${a} />`,
};

export const WithBurst = { name: "With the burst" };
export const Without = { name: "Without (the app's flight as it is)", args: { burst: false } };
export const InPlaceBehind = { name: "In place, behind a prize", render: () => html`<${InPlace} />` };
