/* The event's title (Figma "Trove/Title", Show = Prize, Share or Timer): "Win the $4,000 Prize" on Baloo (drawn with Baloo 2 ExtraBold,
   yellow/100 over a navy/600 outline) and, with Timer on, the clock and the time left beside Prize, on Prize's baseline; once the player
   has qualified (Show = Share, on the Events August card), "Grow your share" and the share in dollars, its cents big and three decimals
   after them small, the timer under it; on the intro and Get More! (Show = Timer), "Before timer runs out" and the timer under it;
   on the Home's head folded (Show = Line), "Win the $4,000 Prize" on one line, the prize bigger, the timer on its pill after it.
   Beside Prize and under Before timer runs out the timer sits on a dark pill (Figma "Timer pill", alpha/black 40%), so it reads on the
   forest. One component for the Home's event head (EventHead, screens/home-current.js), the Events August
   card (events.js), the Treasure Trove's header (trove.js) and the intro and Get More! (trove-popups.js), as in Figma, so they cannot drift apart; the styles are .trt in trove.css. x, y: where its top left sits, in Figma pixels of the picture it is on (--u is
   the screen's). */
import { html } from "../../vendor/htm-preact.js";
import { ClockIcon } from "./screen-head.js";
import { LetterWave } from "./motion.js";

/** show: "Prize", "Share", "Timer" or "Line" (Figma Show); amount: the prize (Figma "Amount"); cents, more: the share, its cents and the decimals after
    them (Figma "Cents" and "More"); timer: the clock and the time (Figma "Timer"); time: words, or a countdown (Figma "Time"); ends: the
    time left in words, for a screen reader, when the title is not inside a button that says it already; wave: the prize's letters hop
    (Letter wave) each time it changes, from 1 (the Home's event head and the event's page, as they come into view; 0: still); children: Show = Line
    only, what follows the title on its line (the folded head's Event Ended) */
export function TroveTitle({ x = 0, y = 0, show = "Prize", amount = "$4,000", cents = "$0.02", more = "678", timer = true, time = "04:15:25", ends = "", wave = 0, children = null }) {
  const share = show === "Share", hurry = show === "Timer";
  if (show === "Line") return html`<span class="trt line" style=${`--x:${x};--y:${y}`}>
    <span class="prize" style="--fs:60">Win the</span><span class="prize" style="--fs:72">${amount}</span><span class="prize" style="--fs:60">Prize</span>
    ${timer && html`<span class="trt-pill trt-time" role=${ends ? "timer" : null} aria-label=${ends ? `Ends in ${ends}` : null}>
      <${ClockIcon} /><span class="tick" aria-hidden=${ends ? "true" : null}>${time}</span>
    </span>`}
    ${children}
  </span>`;
  // where the timer sits (Figma Timer): beside Prize, under the share, under Before timer runs out
  const [tx, ty] = hurry ? [9, 144] : [share ? 58 : 183, 206];
  return html`<span class=${"trt" + (hurry ? " hurry" : "")} style=${`--x:${x};--y:${y}`}>
    ${hurry ? html`
      <span class="t trt-words" style="--x:9;--y:0;--w:323;--fs:48">Before timer runs out</span>`
    : share ? html`
      <span class="t prize" style="--x:0;--y:1;--fs:60">Grow your share</span>
      <span class="t trt-share" style="--x:0;--y:55" aria-label=${"Your share: " + cents + more}><span class="prize" style="--fs:100">${cents}</span><span class="prize" style="--fs:60">${more}</span></span>`
    : html`
      <span class="t prize" style="--x:0;--y:0;--fs:60">Win the</span>
      <span class="t prize" style="--x:0;--y:55.2;--fs:100">${wave ? html`<${LetterWave} text=${amount} run=${wave} step=${55} />` : amount}</span>
      <span class="t prize" style="--x:0;--y:174.9;--fs:60">Prize</span>`}
    ${timer && html`<span class="f" style=${`--x:${tx};--y:${ty};--w:212;--h:45`} role=${ends ? "timer" : null} aria-label=${ends ? `Ends in ${ends}` : null}>
      ${!share && html`<span class="f trt-pill" style="--x:-9;--y:-2;--w:240;--h:49"></span>`}
      <${ClockIcon} cls="f" style="--x:0;--y:0;--w:45;--h:45" />
      <span class="t tick" style="--x:55;--y:0;--fs:36" aria-hidden=${ends ? "true" : null}>${time}</span>
    </span>`}
  </span>`;
}
