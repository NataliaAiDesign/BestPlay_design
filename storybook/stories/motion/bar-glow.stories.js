import { html, useRef, useState } from "../../../app/vendor/htm-preact.js";
import { EmeraldBar } from "../../../app/src/ui/emerald-bar.js";
import { play } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

// the event's emerald bar steps on by 250 and glows
function Demo() {
  const box = useRef(null), [n, setN] = useState(1000);
  const go = () => {
    setN((v) => (v >= 2000 ? 250 : v + 250));
    play(box.current.querySelector(".tt-track"), "bar-glow");
  };
  return html`<${Stage} go=${go}>
    <span ref=${box}><${EmeraldBar} x=${294} y=${95} count=${`${n} /  2000`} done=${n / 2000} /></span>
  <//>`;
}

export default {
  title: "Motion/Bar glow",
  parameters: {
    ...about(
      "A progress bar steps forward and glows for a moment, to say it moved: a ring of light inside its edge and a soft glow round it, " +
        "green by default. The fill moves by the bar's own transition (each bar has one); the glow is put on its Track.",
      "`play(track, \"bar-glow\")` in `app/src/ui/motion.js`; `.mo-bar-glow` in `app/motion.css`, the move mo-ring (a layer of glow " +
        "in front of the bar, faded in and out). It uses the bar's `::before`.",
      "`--mo-glow`, the colour (green/100); `--mo-delay`. 1.2 s on `--easing-smooth`.",
    ),
    stage: { w: 1074, h: 300 },
  },
  render: () => html`<${Demo} />`,
};

export const Default = { name: "The emerald bar steps on" };
