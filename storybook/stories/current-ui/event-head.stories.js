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
        "Prize (Ended: Trove/Qualification), the title's timer off; it opens Previous rewards then. On the Home the title and the fox fade " +
        "as the head folds.",
      ["Current UI/Event head", "Trove/Title", "Trove/Qualification"],
    ),
    stage: { w: 1080, h: 553 },
  },
  argTypes: {
    ended: { name: "Ended", control: "boolean" },
    timer: { name: "Timer (Trove/Title)", control: "boolean" },
  },
  args: { ended: false, timer: true },
  render: (a) => html`<div class="hc-k sb-k"><${EventHead} onOpen=${() => {}} ...${a} /></div>`,
};

export const Default = {};
export const Ended = { name: "Event ended", args: { ended: true, timer: false } };
