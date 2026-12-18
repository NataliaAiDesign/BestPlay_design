import { html } from "../../../app/vendor/htm-preact.js";
import { CashCard } from "../../../app/src/screens/first-cash-ui.js";
import { onboarding, TASKS, SET } from "../../../app/src/core/onboarding.js";
import { docs } from "../figma.js";

// the card's state, as the onboarding keeps it (core/onboarding.js): the task it is on (t) and where each task is (m). A few done: the
// second set, its first task played (Claim!); all done: every set claimed, Mission complete
const upTo = (n, st = "go") => TASKS.map((i) => (i < n ? "claimed" : i === n ? st : "go"));
const STATES = {
  none: { card: "tasks", t: 0, m: upTo(0) },
  few: { card: "tasks", t: SET, m: upTo(SET, "claim") },
  all: { card: "complete", t: TASKS.length - 1, m: upTo(TASKS.length) },
};

export default {
  title: "Current UI/Cash card",
  parameters: {
    ...docs(
      "The card of the cash onboarding on the Home as the app looks today (\"Home - First cash out current\", on Current UI/Home " +
        "screen at 20, 997): the fox, the time left, Get your first $5 and the cash so far on its bar (Current UI/Progress bar, On Card), then a set of three tasks (Current UI/Cash task), " +
        "all of them in sight; once they are claimed the next set slides in, and after the last set Mission complete alone; once that " +
        "is claimed the card goes (Shortcut to big money! is in its place) and Congrats shows its $5 (First cash out/Cash popup, Collected). A few done is the second set. Only the task the onboarding is on can be pressed. The bills it pays fly to the top bar and to its own " +
        "bar.",
      ["Current UI/Cash card", "Current UI/Cash task", "Current UI/Task button"],
    ),
  },
  argTypes: {
    state: { name: "State", control: "inline-radio", options: Object.keys(STATES), labels: { none: "None done", few: "A few done", all: "All done" } },
    video: { name: "Video ready", control: "boolean" },
  },
  args: { state: "few", video: false },
  render: ({ state, video }) => {
    onboarding.setNoAd(!video);
    const s = { busy: false, step: null, ...STATES[state], m: [...STATES[state].m] };
    return html`<section class="hc-k hc-card"><${CashCard} s=${s} /></section>`;
  },
};

export const None = { name: "None done", args: { state: "none" } };
export const Few = { name: "A few done" };
export const All = { name: "All done", args: { state: "all" } };
