/* How the app writes a number, one way everywhere, as Americans write it: coins with commas (5,900,378), cash in the flow's currency with
   its cents ($2.81, $1,234.50), and a short amount where a reward is named (25K, 2M).

     fmt.coins(5900378)   "5,900,378"
     fmt.cash(2.1)        "$2.10"
     fmt.short(250000)    "250K"

   and the flow files' words with their {names} filled: fill("Now Task {n}", { n: 2 }) is "Now Task 2" (a name with no value stays). */
import { FLOW } from "./cashout-flow.js";

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });   // a coin is whole: a count on its way is rounded
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: FLOW.currency });

export const fmt = {
  coins: (n) => number.format(n),
  cash: (n) => money.format(n),
  short: (n) => (n >= 1e6 ? n / 1e6 + "M" : n >= 1e3 ? n / 1e3 + "K" : String(n)),
};

/** $10 for a whole amount, $9.50 otherwise: the first cash out's minimum as people say it */
export const whole = (n) => (n % 1 ? fmt.cash(n) : "$" + n);

/** a flow string with its {names} filled from vars; a name vars has not stays as it is */
export const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
