import { html } from "../../../app/vendor/htm-preact.js";
import { FirstCashSheet } from "../../../app/src/screens/first-cash-ui.js";
import { FLOW } from "../../../app/src/core/cashout-flow.js";
import { fill } from "../../../app/src/core/format.js";
import { docs } from "../figma.js";

/* The cash-out's words for a state (design-system/cashout-flow.json), as Sheet() in app/src/screens/cashout-ui.js gives them; the first
   cash out's are the sheet's own (null) */
const words = (state, progress, success) => success ? FLOW.sheets.success
  : state === "Please wait" ? FLOW.sheets.pending
  : state === "Oh no" && !progress ? FLOW.sheets.empty
  : null;

export default {
  title: "First cash out/Sheet",
  parameters: {
    ...docs(
      "The sheet the first cash out and the cash out open, from the bar on the Home or its Cash out (\"Home - First cash out current\": " +
        "Progress · Well done! and Oh no!; \"Home - Cash out\": Well done!, Oh no! and Please wait). It comes up from the bottom over the " +
        "dimmed Home: the fox over its top, the hero, the line about the coins turning into cash in the time to the next conversion, and " +
        "what to do. State Well done: the hero in green, Earned and ready to cashout, History, Keep playing and Cashout. State Oh no: the " +
        "hero in navy, with the progress bar to the first cash out's $10 (Current UI/Progress bar, On Sheet, its Count on it) and what is " +
        "left, or, in the cash out, Looks like you need to play more; the games to play and Back to Home. State Please wait (the cash " +
        "out, right after a payout): the timer and the clock counting down to the next conversion, and Back to Home. At the cap, the " +
        "limit's message (in red, with the alert) takes the line's place; while it cashes out, the button spins. On a screen shorter " +
        "than the design it is drawn smaller, whole.",
      ["First cash out/Sheet", "First cash out/Bulb", "Current UI/Progress bar"],
    ),
    frame: "screen",
  },
  argTypes: {
    state: { name: "State", control: "inline-radio", options: ["Well done", "Oh no", "Please wait"] },
    cash: { name: "Cash", control: "text", if: { arg: "state", neq: "Please wait" } },
    progress: { name: "Progress", control: "boolean", if: { arg: "state", eq: "Oh no" } },
    pct: { name: "Percent", control: { type: "range", min: 0, max: 99 }, if: { arg: "state", eq: "Oh no" } },
    left: { name: "Left", control: "text", if: { arg: "state", eq: "Oh no" } },
    clock: { name: "Clock", control: "text", if: { arg: "state", eq: "Please wait" } },
    time: { name: "Time", control: "text" },
    limit: { name: "Limit message", control: "boolean", if: { arg: "state", eq: "Well done" } },
    cashing: { name: "Cashing", control: "boolean", if: { arg: "state", eq: "Well done" } },
    success: { table: { disable: true } },
  },
  args: { state: "Well done", cash: "$10.15", progress: true, pct: 41, left: "$5.90", clock: "03h:14m:03s", time: "3h 45m", limit: false,
    cashing: false, success: false },
  render: ({ state, cash, progress, pct, left, clock, time, limit, cashing, success }) => {
    const W = words(state, progress, success);
    return html`<${FirstCashSheet} state=${state} cash=${cash} progress=${progress} done=${pct / 100} goal="$10" left=${left} time=${time}
      clock=${clock} copy=${W && { ...W, history: FLOW.historyPill }} info=${success ? false : W ? fill(FLOW.info, { convert: time }) : null}
      history=${!success} limit=${limit ? FLOW.limit : null} cashing=${cashing ? FLOW.cashing : null}
      onAction=${() => {}} onKeep=${() => {}} onHistory=${() => {}} onClose=${() => {}} />`;
  },
};

export const WellDone = { name: "Well done" };
export const OhNo = { name: "Oh no!", args: { state: "Oh no", cash: "$4.10" } };
export const CashOutOhNo = { name: "Cash out · Oh no!", args: { state: "Oh no", cash: "$0.00", progress: false } };
export const PleaseWait = { name: "Cash out · Please wait", args: { state: "Please wait" } };
export const AtTheCap = { name: "Cash out · At the cap", args: { cash: "$2.81", limit: true } };
export const CashingOut = { name: "Cash out · Cashing out", args: { cash: "$2.81", cashing: true } };
export const Success = { name: "Cash out · Successful", args: { cash: "$2.81", success: true } };
