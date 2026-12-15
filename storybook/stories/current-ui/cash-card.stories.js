import { html } from "../../../app/vendor/htm-preact.js";
import { CashCard } from "../../../app/src/screens/first-cash-ui.js";
import { onboarding } from "../../../app/src/core/onboarding.js";
import { docs } from "../figma.js";

// the card's state, as the onboarding keeps it (core/onboarding.js): the task it is on (t) and where each task is (m)
const STATES = {
  none: { card: "tasks", t: 0, m: ["go", "go", "go"] },
  few: { card: "tasks", t: 1, m: ["claimed", "claim", "go"] },
  all: { card: "complete", t: 2, m: ["claimed", "claimed", "claimed"] },
};

export default {
  title: "Current UI/Cash card",
  parameters: {
    ...docs(
      "The card of the cash onboarding on the Home as the app looks today (\"Home - First cash out current\", the frame homescreen 49154, " +
        "at 20, 997): the fox, the time left, Get your first $5 and the cash so far on its bar, then the three tasks (Current UI/Cash task), " +
        "all of them in sight; once they are claimed, Mission complete alone, and once that is claimed the card goes (Shortcut to big " +
        "money! is in its place). Only the task the onboarding is on can be pressed. The bills it pays fly to the top bar and to its own " +
        "bar.",
      ["Current UI/Cash card", "Current UI/Cash task"],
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
