import { html } from "../../../app/vendor/htm-preact.js";
import { EventBanner } from "../../../app/src/screens/home-current.js";
import { docs } from "../figma.js";

export default {
  title: "Home/Event banner",
  parameters: {
    ...docs(
      "The Treasure Trove's banner on the Home as the app looks today (Current UI/Home screen, its Event banner: under the head while " +
        "the event is on, the rest of the page moving down by it): the forest, the event's title with the time left on its dark pill " +
        "(Trove/Title: Timer and Time, a live countdown), the mystery box on its shadow (it hops now and then), Get more emeralds and the " +
        "event's emerald bar (Bar: Trove/Emerald bar). It opens the Treasure Trove. Once the event has ended, its reward collected, and " +
        "the next one is not ready yet (Figma Trove 15): Event Ended under the title (Ended: Trove/Qualification), the title's timer off " +
        "and no bar; it opens Previous rewards then.",
      ["Home/Event banner", "Trove/Qualification"],
    ),
    stage: { w: 1080, h: 505 },
  },
  argTypes: {
    ended: { name: "Ended", control: "boolean" },
    bar: { name: "Bar", control: "boolean" },
    timer: { name: "Timer (Trove/Title)", control: "boolean" },
  },
  args: { ended: false, bar: true, timer: true },
  render: (a) => html`<div class="hc-k sb-k"><${EventBanner} onOpen=${() => {}} ...${a} /></div>`,
};

export const Default = {};
export const Ended = { name: "Event ended", args: { ended: true, bar: false, timer: false } };
