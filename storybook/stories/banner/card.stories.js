import { html } from "../../../app/vendor/htm-preact.js";
import { Card } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

export default {
  title: "Banner/Card",
  parameters: {
    ...docs(
      "A big moment, as a white card just under the bar (8 dp from the sides, 6 dp below it), 1032 wide. Kind = Mission: one line " +
        "(the check, Title, Reward and the coin) and CLAIM. Kind = Event: the emerald, Event title and Subtitle, and GO, its Pointer at the " +
        "chip in the bar. The check is Referral/Badge (Done), the buttons Onboarding/Button (Size = Card), as the app draws them.",
      "Banner/Card",
    ),
    stage: { w: 1074, h: 240 },
  },
  argTypes: {
    kind: { name: "Kind", control: "inline-radio", options: ["Mission", "Event"] },
    title: { name: "Title", control: "text", if: { arg: "kind", eq: "Mission" } },
    reward: { name: "Reward", control: "text", if: { arg: "kind", eq: "Mission" } },
    eventTitle: { name: "Event title", control: "text", if: { arg: "kind", eq: "Event" } },
    subtitle: { name: "Subtitle", control: "text", if: { arg: "kind", eq: "Event" } },
    pointer: { name: "Pointer", control: "boolean", if: { arg: "kind", eq: "Event" } },
  },
  args: { kind: "Mission", title: "Mission complete!", reward: "+25K", eventTitle: "You’re in!", subtitle: "You qualified for the $4,000 Cashpot.", pointer: true },
  render: (a) => html`<${Card} ...${a} x=${21} y=${40} />`,
};

export const Mission = {};
export const Event = { args: { kind: "Event" } };
