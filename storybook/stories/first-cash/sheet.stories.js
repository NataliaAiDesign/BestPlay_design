import { html } from "../../../app/vendor/htm-preact.js";
import { FirstCashSheet } from "../../../app/src/screens/first-cash-ui.js";
import { FLOW } from "../../../app/src/core/cashout-flow.js";
import { docs } from "../figma.js";

const W = FLOW.sheets;

export default {
  title: "First cash out/Sheet",
  parameters: {
    ...docs(
      "The cash out's sheet: the first cash out opens it from the bar on the Home (\"Home - First cash out current\": Progress · Well done! " +
        "and Oh no!), and the Cash out button opens it in every state of the cash out (\"Home - Cash out\"). It comes up from the bottom over " +
        "the dimmed Home, the fox over its top. State Well done: the cash in the green hero, History, the line about the coins turning into " +
        "cash in the time to the next conversion (Info) or the cap's red line in its place (Limit), Keep playing and the button: Cashout, " +
        "Cashing out… with the spinner (Spinner), Done once paid (Eyebrow, Sub and Action say Cash out successful). State Oh no: the cash " +
        "in navy with the bar to the first cash out (Current UI/Progress bar, On Sheet, its Count on it) and what is left (Progress), or " +
        "Play more's line; the games to play and Back to Home. State Please wait: the clock (Wait) in the green hero until the coins have " +
        "turned into cash. State History: the payouts (First cash out/History row), the one just made on top (Today), and Back. On a " +
        "screen shorter than the design it is drawn smaller, whole. In the app it is alive as it comes up (Figma shows it still): the " +
        "amount counts up from $0.00, Oh no!'s bar fills to it and glows, Please wait's clock rolls each figure that changes, the " +
        "History's payouts slide in one after another, the cap's red mark grows in, and Cashout or Done then shines and bounces " +
        "(Highlight); once paid (Cash out successful) the light bursts behind the amount (Reward burst).",
      ["First cash out/Sheet", "Current UI/Progress bar"],
    ),
    frame: "screen",
  },
  argTypes: {
    state: { name: "State", control: "inline-radio", options: ["Well done", "Oh no", "Please wait", "History"] },
    cash: { name: "Cash", control: "text", if: { arg: "state", neq: "History" } },
    time: { name: "Time", control: "text", if: { arg: "state", neq: "History" } },
    eyebrow: { name: "Eyebrow", control: "text", if: { arg: "state", eq: "Well done" } },
    sub: { name: "Sub", control: "text", if: { arg: "state", eq: "Well done" } },
    action: { name: "Action", control: "text", if: { arg: "state", eq: "Well done" } },
    history: { name: "History", control: "boolean", if: { arg: "state", eq: "Well done" } },
    info: { name: "Info", control: "boolean", if: { arg: "state", eq: "Well done" } },
    limit: { name: "Limit", control: "boolean", if: { arg: "state", eq: "Well done" } },
    keep: { name: "Keep playing", control: "boolean", if: { arg: "state", eq: "Well done" } },
    spinner: { name: "Spinner", control: "boolean", if: { arg: "state", eq: "Well done" } },
    progress: { name: "Progress", control: "boolean", if: { arg: "state", eq: "Oh no" } },
    pct: { name: "Percent", control: { type: "range", min: 0, max: 99 }, if: { arg: "state", eq: "Oh no" } },
    left: { name: "Left", control: "text", if: { arg: "state", eq: "Oh no" } },
    playMore: { name: "Play more", control: "boolean", if: { arg: "state", eq: "Oh no" } },
    wait: { name: "Wait", control: "text", if: { arg: "state", eq: "Please wait" } },
    today: { name: "Today", control: "boolean", if: { arg: "state", eq: "History" } },
  },
  args: { state: "Well done", cash: "$10.15", time: "3h 45m", eyebrow: W.earned.eyebrow, sub: W.earned.sub, action: W.earned.primary, history: true,
    info: true, limit: false, keep: true, spinner: false, progress: true, pct: 41, left: "$5.90", playMore: false, wait: "03h:14m:03s", today: true },
  render: ({ pct, today, ...a }) => html`<${FirstCashSheet} ...${a} done=${pct / 100} goal="$10" today=${today ? "$2.81" : null}
    onAction=${() => {}} onHistory=${() => {}} onClose=${() => {}} />`,
};

export const WellDone = { name: "Well done" };
export const OhNo = { name: "Oh no!", args: { state: "Oh no", cash: "$4.10" } };
export const AtTheCap = { name: "Well done · at the cap", args: { cash: "$2.81", info: false, limit: true } };
export const CashingOut = { name: "Well done · cashing out", args: { cash: "$2.81", spinner: true, action: FLOW.cashing } };
export const Successful = { name: "Well done · cash out successful",
  args: { cash: "$2.81", eyebrow: W.success.eyebrow, sub: W.success.sub, action: W.success.primary, history: false, keep: false } };
export const NothingYet = { name: "Oh no! · nothing earned yet", args: { state: "Oh no", cash: "$0.00", progress: false, playMore: true } };
export const PleaseWait = { name: "Please wait", args: { state: "Please wait" } };
export const History = { name: "History" };
History.args = { state: "History" };
