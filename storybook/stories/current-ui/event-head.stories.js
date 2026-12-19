import { html } from "../../../app/vendor/htm-preact.js";
import { EventHead } from "../../../app/src/screens/home-current.js";
import { docs } from "../figma.js";

export default {
  title: "Current UI/Event head",
  parameters: {
    ...docs(
      "The Treasure Trove in the Home's head while the event is on (Current UI/Home screen, Event = On, at the head's top: the top card " +
        "and all under it 160 lower, over the head's teal): the forest, the event's title with the time left on its dark pill (Trove/Title, " +
        "Show = Prize: Timer, a live countdown) and the fox with his sack. It opens the Treasure Trove, the intro coming up the first " +
        "time. Once the event has ended, its reward dealt with, and the next one is not ready yet (Figma Trove 15): Event Ended beside " +
        "Prize (Ended: Trove/Qualification), the title's timer off; it opens Previous rewards then. Head = Folded, the Home's head folded " +
        "as the page scrolls: it stays in the head, 160 up, the forest behind the folded head (its foot under the top card) and the title " +
        "on one line above the top card (Trove/Title, Show = Line), Event Ended after it once ended; the fox is gone. In the app it is " +
        "alive (Figma shows it still): the light rays breathe, gold motes drift up, the emeralds glint, the fox heaves his sack and bills " +
        "pop out, and the prize ripples (Letter wave) as the Home comes into view; none of it with reduced motion.",
      ["Current UI/Event head", "Trove/Title", "Trove/Qualification"],
    ),
    stage: { w: 1080, h: 553 },
  },
  argTypes: {
    head: { name: "Head", control: "inline-radio", options: ["Open", "Folded"] },
    ended: { name: "Ended", control: "boolean" },
    timer: { name: "Timer (Trove/Title)", control: "boolean" },
  },
  args: { head: "Open", ended: false, timer: true },
  // folded as the Home folds it: --hp 1 (CurrentHome sets it as the page scrolls)
  render: ({ head, ...a }) => html`<div class="hc-k sb-k" style=${`--hp:${head === "Folded" ? 1 : 0};--ev:160`}><${EventHead} onOpen=${() => {}} ...${a} /></div>`,
};

export const Default = {};
export const Ended = { name: "Event ended", args: { ended: true, timer: false } };
export const Folded = { name: "Folded (the Home scrolled)", args: { head: "Folded" }, parameters: { stage: { w: 1080, h: 393 } } };
export const FoldedEnded = { name: "Folded, event ended", args: { head: "Folded", ended: true, timer: false }, parameters: { stage: { w: 1080, h: 393 } } };
