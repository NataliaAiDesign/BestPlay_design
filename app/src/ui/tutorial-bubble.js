/* A tip in a white bubble (Figma "Banner/Tutorial bubble", 696 x 225, from the team's library: Close): white, rounded 36, its shadow
   navy/350 at 40%, the pointer on its top edge (a square turned 45 degrees, rounded 6), the words navy/350 on Jakarta/Medium/42 (a bold
   word on Jakarta/Bold/42) and, with Close, the round close mark (blue/100, its cross navy/350). On the Treasure Trove page when the
   boxes are out (screens/trove.js); the styles are .tut in trove.css. x, y: where its top left sits, in Figma pixels of the screen it
   is on; pointer: the middle of the pointer, from the bubble's left. It comes in growing from the pointer (mo-in). */
import { html } from "../../vendor/htm-preact.js";
import { press } from "./kit.js";

export const TutorialBubble = ({ x = 0, y = 0, pointer = 167.7, close = true, onClose, children }) => html`<div class="f tut"
    style=${`--x:${x};--y:${y};--w:696;--h:225;--tip:${pointer}`} role="status">
  <span class="f tut-pointer" style=${`--x:${pointer - 21};--y:-12;--w:42;--h:42`}></span>
  <span class="f tut-bubble" style="--x:0;--y:0;--w:696;--h:225"></span>
  <p class="t tut-text" style="--x:39;--y:33;--w:555;--h:initial;--fs:42">${children}</p>
  ${close && html`<button class="f tut-close" style="--x:615;--y:21;--w:60;--h:60" aria-label="Close the tip" onClick=${press(onClose)}>
    <svg viewBox="0 0 60 60" aria-hidden="true"><path d="M23 23 L37 37 M37 23 L23 37" /></svg>
  </button>`}
</div>`;
