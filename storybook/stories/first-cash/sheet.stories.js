import { html } from "../../../app/vendor/htm-preact.js";
import { FirstCashSheet } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "First cash out/Sheet",
  parameters: {
    ...docs(
      "The sheet the first cash out opens, from the bar on the Home or its Cash out (\"Home - First cash out current\": Progress · Well done! " +
        "and Oh no!). It comes up from the bottom over the dimmed Home: the fox over its top, the hero with the cash, the line about the " +
        "coins turning into cash in the time to the next conversion, and what to do. State Well done (the cash has reached $10): the hero " +
        "in green, Earned and ready to cashout, History, Keep playing and Cashout (the Cash out sheet). State Oh no (under $10): the hero " +
        "in navy with the progress bar (Current UI/Progress bar, On Sheet, its Count on it) and what is left, the games to play and Back to Home. On a " +
        "screen shorter than the design it is drawn smaller, whole.",
      ["First cash out/Sheet", "Current UI/Progress bar"],
    ),
    frame: "screen",
  },
  argTypes: {
    state: { name: "State", control: "inline-radio", options: ["Well done", "Oh no"] },
    cash: { name: "Cash", control: "text" },
    pct: { name: "Percent", control: { type: "range", min: 0, max: 99 }, if: { arg: "state", eq: "Oh no" } },
    left: { name: "Left", control: "text", if: { arg: "state", eq: "Oh no" } },
    time: { name: "Time", control: "text" },
  },
  args: { state: "Well done", cash: "$10.15", pct: 41, left: "$5.90", time: "3h 45m" },
  render: ({ state, cash, pct, left, time }) => html`<${FirstCashSheet} ready=${state === "Well done"} cash=${cash} done=${pct / 100}
    goal="$10" left=${left} time=${time} onCashOut=${() => {}} onHistory=${() => {}} onClose=${() => {}} />`,
};

export const WellDone = { name: "Well done" };
export const OhNo = { name: "Oh no!", args: { state: "Oh no", cash: "$4.10" } };
