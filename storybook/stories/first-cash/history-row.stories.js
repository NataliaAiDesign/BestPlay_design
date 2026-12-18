import { html } from "../../../app/vendor/htm-preact.js";
import { HistoryRow } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "First cash out/History row",
  parameters: {
    ...docs(
      "A payout in the cash out's History (First cash out/Sheet, State History), on the white list: its Date and Amount in navy, its " +
        "Status under the date, Paid in green, Pending in the inactive tabs' grey, Failed in red. Line: the rule under it, off on the last row.",
      "First cash out/History row",
    ),
    stage: { w: 1029, h: 190 },
  },
  argTypes: {
    status: { name: "Status", control: "inline-radio", options: ["Paid", "Pending", "Failed"] },
    date: { name: "Date", control: "text" },
    amount: { name: "Amount", control: "text" },
    line: { name: "Line", control: "boolean" },
  },
  args: { status: "Paid", date: "April 26", amount: "$1.30", line: true },
  render: (a) => html`<div class="fc-list f" style="--x:0;--y:0;--w:1029;--h:190"><${HistoryRow} ...${a} /></div>`,
};

export const Paid = {};
export const Pending = { args: { status: "Pending", date: "Today", amount: "$2.81" } };
export const Failed = { args: { status: "Failed", date: "March 14", amount: "$1.12", line: false } };
