import { html } from "../../../app/vendor/htm-preact.js";
import { HeadTitle } from "../../../app/src/ui/screen-head.js";
import { docs } from "../figma.js";

export default {
  title: "Shared/Screen title",
  parameters: {
    ...docs(
      "The big title on the header picture of Events, the Leaderboard, and the Tasks (Bonus Tasks) and Money Safe popups. Real text, not a " +
        "picture: Baloo 72, white, with Figma's 5 px black stroke outside the letters and a hard navy shadow 4 px down, both in CSS. " +
        "Line 1 and Line 2 are two texts on the same style, 82 apart (Two lines off for a one-line title). Shown on the header " +
        "picture of each, where its screen puts it.",
      "Screen title",
    ),
    screen: "ev fig",
    stage: { w: 1074, h: 553 },
  },
  argTypes: {
    line1: { name: "Line 1", control: "text" },
    line2: { name: "Line 2", control: "text", if: { arg: "two" } },
    two: { name: "Two lines", control: "boolean" },
  },
  args: { line1: "Exclusive", line2: "Events", two: true },
  // where each screen puts it (events.js, leaders.js, tasks.js), on its header picture
  render: ({ line1, line2, two }, { parameters: { head } }) => html`
    <img class="f" style=${`--x:0;--y:0;--w:${head.w};--h:${head.h}`} src=${head.pic} alt="" />
    <${HeadTitle} lines=${two ? [line1, line2] : [line1]} at=${head.at} />`,
};

export const Events = { parameters: { head: { pic: "assets/events/header.webp", w: 1074, h: 507, at: [53, 288, 309] } } };
export const Leaderboard = {
  args: { line1: "Weekly", line2: "Tournament" },
  parameters: { head: { pic: "assets/leaders/header.webp", w: 1080, h: 434, at: [52, 222, 402] }, stage: { w: 1074, h: 434 } },
};
export const BonusTasks = {
  name: "Bonus Tasks",
  args: { line1: "Bonus Tasks", two: false },
  parameters: { head: { pic: "assets/tasks/header-tasks.webp", w: 956, h: 505, at: [35, 366, 490] }, stage: { w: 956, h: 505 } },
};
export const MoneySafe = {
  name: "Money Safe",
  args: { line1: "Money Safe", two: false },
  parameters: {
    head: { pic: "assets/tasks/header-safe.webp", w: 956, h: 540, at: [49, 366, 490] },
    stage: { w: 956, h: 540 },
  },
};
