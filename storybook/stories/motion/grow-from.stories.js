import { html, useRef } from "../../../app/vendor/htm-preact.js";
import { growFrom, shrinkInto } from "../../../app/src/ui/motion.js";
import { about, Stage } from "./mo.js";

// the card grows out of the chip at the top right
function Grow() {
  const chip = useRef(null), card = useRef(null);
  const go = () => { card.current.style.visibility = ""; growFrom(card.current, chip.current); };
  return html`<${Stage} go=${go}>
    <span ref=${chip} class="sb-pill" style="position:absolute;right:calc(40 * var(--u));top:calc(40 * var(--u))"><img src="assets/home/coin.webp" alt="" />3/3</span>
    <span ref=${card} class="sb-card" style="visibility:hidden"><b>Mission complete</b><span>$1.00</span></span>
  <//>`;
}

// the card closes by shrinking into the balance
function Shrink() {
  const pill = useRef(null), card = useRef(null);
  const go = () => { card.current.classList.remove("mo-shrink"); setTimeout(() => shrinkInto(card.current, pill.current), 700); };
  return html`<${Stage} go=${go}>
    <span ref=${pill} class="sb-pill" style="position:absolute;right:calc(40 * var(--u));top:calc(40 * var(--u))"><img src="assets/home/coin.webp" alt="" />5,900</span>
    <span ref=${card} class="sb-card"><b>Mission complete</b><span>$1.00</span></span>
  <//>`;
}

export default {
  title: "Motion/Grow from, shrink into",
  parameters: {
    ...about(
      "A card **grows out of** the thing that made it (a progress that fills to full and becomes the card that says so), and a popup " +
        "**shrinks into** where its reward went when it closes, so the eye follows it there. Both grow or shrink from that thing's middle.",
      "`growFrom(card, from)` and `shrinkInto(popup, to)` in `app/src/ui/motion.js` (a promise kept when it has played); `.mo-grow` and " +
        "`.mo-shrink` in `app/motion.css`, the moves mo-in and mo-out.",
      "the element it grows from, or shrinks into; `--mo-delay`. Grows in 0.5 s on `--easing-bouncy`, shrinks in 0.5 s on `--easing-smooth`.",
    ),
    stage: { w: 1074, h: 520 },
  },
  argTypes: { way: { name: "Way", control: "inline-radio", options: ["Grow from", "Shrink into"] } },
  args: { way: "Grow from" },
  render: ({ way }) => (way === "Grow from" ? html`<${Grow} />` : html`<${Shrink} />`),
};

export const GrowFrom = { name: "Grow from" };
export const ShrinkInto = { name: "Shrink into", args: { way: "Shrink into" } };
