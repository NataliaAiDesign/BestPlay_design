import { html } from "../../../app/vendor/htm-preact.js";
import { CoachLine } from "../../../app/src/ui/onboarding-parts.js";
import { FLOW } from "../../../app/src/core/onboarding-flow.js";
import { docs } from "../figma.js";

export default {
  title: "Onboarding/Coach line",
  parameters: {
    ...docs(
      "The coach's line over the dim, above the lit card, on Jakarta/Bold/52: the accent in green (Great job!) when Accent is on, then " +
        "the line. The words are the flow's (coach in design-system/onboarding-flow.json): Task 1: Claim your reward, then Great job! " +
        "Now Task 2 and 3. Tour: the first cash out's tour on the Home (the frames Coins1, cash.tour in the flow), on Jakarta/Bold/72, " +
        "the gold words in gold, the green in green.",
      "Onboarding/Coach line",
    ),
    stage: { w: 1074, h: 200, dim: true },
  },
  argTypes: {
    accent: { name: "Accent", control: "boolean" },
    accentText: { name: "Accent text", control: "text", if: { arg: "accent" } },
    line: { name: "Line", control: "text" },
    tour: { name: "Tour", control: "boolean" },
  },
  args: { accent: true, accentText: "Great job!", line: "Now Task 2", tour: false },
  render: ({ accent, accentText, line, tour }) => html`<${CoachLine} line=${(accent ? `**${accentText}** ` : "") + line} top=${tour ? 190 : 130} tour=${tour} />`,
};

export const Next = { name: "Great job! Now Task 2" };
export const First = { name: "Task 1", args: { accent: false, line: FLOW.coach.first } };
export const Tour = { name: "Tour", args: { accent: false, tour: true, line: FLOW.cash.tour.lines[1].replace("{time}", "2h 25m") } };
