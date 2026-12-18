import { html } from "../../../app/vendor/htm-preact.js";
import { about, Stage } from "./mo.js";

export default {
  title: "Motion/Bob",
  parameters: {
    ...about(
      "Floats gently up and down by a few pixels while it waits, for as long as it is on: a picture or a badge that wants to be noticed " +
        "without calling for a tap. Pictures side by side get a different `--mo-delay`, so they do not move together.",
      "the class `mo-bob` in `app/motion.css`, the move mo-hop, over and over.",
      "`--mo-dy`, how far up (12 Figma pixels); `--mo-delay`. 3 s up and down.",
    ),
    stage: { w: 1074, h: 380 },
  },
  render: () => html`<${Stage}>
    <img class="mo-bob" src="assets/trove/box.webp" alt="" style="width:calc(240 * var(--u));height:calc(240 * var(--u));object-fit:contain" />
    <img class="mo-bob" src="assets/home/coin.webp" alt="" style="--mo-delay:-1.2s;width:calc(160 * var(--u));height:calc(160 * var(--u));object-fit:contain" />
  <//>`,
};

export const Default = {};
