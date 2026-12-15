import { html } from "../../../app/vendor/htm-preact.js";
import { CashTask } from "../../../app/src/screens/first-cash-ui.js";
import { onboarding } from "../../../app/src/core/onboarding.js";
import { docs } from "../figma.js";

export default {
  title: "Current UI/Cash task",
  parameters: {
    ...docs(
      "A task on the cash card: what it pays on its light green panel, what to do, and Go! (blue) or Claim! (green, with the video tag " +
        "when it plays one first); Claimed! over the green veil once claimed. Task Mission complete is the bonus, once the three are " +
        "claimed. Only the task the onboarding is on can be pressed (Now).",
      "Current UI/Cash task",
    ),
    stage: { w: 1074, h: 180 },
  },
  argTypes: {
    task: { name: "Task", control: "inline-radio", options: ["1", "2", "3", "Mission complete"] },
    state: { name: "State", control: "inline-radio", options: ["go", "claim", "claimed"], labels: { go: "Go!", claim: "Claim!", claimed: "Claimed" }, if: { arg: "task", neq: "Mission complete" } },
    now: { name: "Now", control: "boolean", if: { arg: "task", neq: "Mission complete" } },
    video: { name: "Video ready", control: "boolean" },
  },
  args: { task: "1", state: "go", now: true, video: false },
  render: ({ task, state, now, video }) => {
    onboarding.setNoAd(!video);
    const i = task === "Mission complete" ? null : +task - 1;
    const m = ["go", "go", "go"];
    if (i != null) m[i] = state;
    const s = { cash: true, busy: false, step: null, card: i == null ? "complete" : "tasks", t: i == null ? 2 : now ? i : (i + 1) % 3, m };
    return html`<div class="hc-k sb-k"><${CashTask} s=${s} i=${i} y=${20} /></div>`;
  },
};

export const Go = { name: "Go!" };
export const Claim = { name: "Claim!", args: { state: "claim" } };
export const ClaimVideo = { name: "Claim!, with a video", args: { state: "claim", video: true } };
export const Claimed = { args: { state: "claimed", now: false } };
export const Bonus = { name: "Mission complete", args: { task: "Mission complete" } };
