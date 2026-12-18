/* The Motion pages: an effect of app/motion.css (played by app/src/ui/motion.js) on a stage of the app's navy, with Play again (the
   Storybook's own button, not the app's). An effect has no Figma component: Figma shows things still, the motion is the app's. */
import { html, useEffect, useRef } from "../../../app/vendor/htm-preact.js";

/** a Motion page's description: what the effect does, then where it is in the app and its settings */
export const about = (text, code, settings) => ({
  docs: { description: { component: [text, `**In the app:** ${code}`, settings && `**Settings:** ${settings}`].filter(Boolean).join("\n\n") } },
});

/** the stage: its parts centred on the app's navy; go, for a one-shot effect, plays it once on arrival and again on Play again (an effect
    that loops has none) */
export function Stage({ go, children, cls = "" }) {
  const once = useRef(false);
  useEffect(() => { if (go && !once.current) { once.current = true; setTimeout(go, 400); } }, []);
  return html`<div class=${"sb-mo " + cls}>${children}${go && html`<button class="sb-again" onClick=${go}>Play again</button>`}</div>`;
}
