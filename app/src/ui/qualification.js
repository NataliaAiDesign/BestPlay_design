/* Where the player is with the Treasure Trove (Figma "Trove/Qualification", Status = Passed, Missed or Ended): Qualification Passed,
   white with the check mark before it (the tasks' check, app/assets/tasks/check.webp), on You're in!; Qualification Missed, a red pill,
   on Oh, no!; and Event Ended, red and smaller, under the event's title once it has ended: on Previous rewards (Trove/Header's Ended) and
   on the Home's event head (Current UI/Event head's Ended, EventHead in screens/home-current.js). One component for the three, as in
   Figma; the styles are .tp-qual in trove.css. x, y: where its top left sits, in Figma pixels of the picture it is on (--u is the
   screen's). */
import { html } from "../../vendor/htm-preact.js";

/** status: "passed", "missed" or "ended" (Passed 556 x 99, Missed 549 x 99, Ended 331 x 79) */
export const Qualification = ({ status = "passed", x = 0, y = 0 }) => {
  if (status === "passed") return html`<span class="f tp-qual passed" style=${`--x:${x};--y:${y};--w:556;--h:99`}>
    <img class="f" style="--x:0;--y:19.5;--w:60;--h:60" src="assets/tasks/check.webp" alt="" />
    <span class="t" style="--x:78;--y:20;--w:478;--h:initial;--fs:48">Qualification Passed</span>
  </span>`;
  const ended = status === "ended", w = ended ? 331 : 549, h = ended ? 79 : 99;
  return html`<span class=${"f tp-qual " + status} style=${`--x:${x};--y:${y};--w:${w};--h:${h}`}>
    <span class="t c" style=${`--x:0;--y:${ended ? 17 : 20};--w:${w};--fs:${ended ? 36 : 48}`}>${ended ? "Event Ended" : "Qualification Missed"}</span>
  </span>`;
};
