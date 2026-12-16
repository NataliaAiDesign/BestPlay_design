import { html } from "../../../app/vendor/htm-preact.js";
import { CoachLine } from "../../../app/src/ui/onboarding-parts.js";
import { FLOW } from "../../../app/src/core/onboarding-flow.js";
import { docs } from "../figma.js";

export default {
  title: "Onboarding/Coach line",
  parameters: {
    ...docs(
      "The coach's line over the dim, above the lit task, on Jakarta/Bold/52: the accent in green when Accent is on, then the line. " +
        "The words are the flow's (design-system/onboarding-flow.json): over the first and the second task (cash.card.lines), on the " +
        "first cash out's bar (cash.coach). Tour: the tour of the Home's head before the first task (Tutorial 1 to 3 on \"Home - First cash out current\", cash.tour), " +
        "on Jakarta/Bold/72, the gold words in gold, the green in green.",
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
  args: { accent: false, accentText: "Great job!", line: FLOW.cash.card.lines[0], tour: false },
  render: ({ accent, accentText, line, tour }) => html`<${CoachLine} line=${(accent ? `**${accentText}** ` : "") + line} top=${tour ? 190 : 130} tour=${tour} />`,
};

export const First = { name: "First task" };
export const Second = { name: "Second task", args: { line: FLOW.cash.card.lines[1] } };
export const Bar = { name: "First cash out", args: { line: FLOW.cash.coach } };
export const Tour = { name: "Tour", args: { tour: true, line: FLOW.cash.tour.lines[1].replace("{time}", "2h 25m") } };
