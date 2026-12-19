import { html } from "../../../app/vendor/htm-preact.js";
import { TrovePrize } from "../../../app/src/screens/trove-popups.js";
import { docs } from "../figma.js";

export default {
  title: "Trove/Prize",
  parameters: {
    ...docs(
      "The Treasure Trove's prize: the sack of money tipped in its frame, the prize on a solid plaque over its foot, dark green " +
        "rimmed in gold, the amount in the event's big yellow numbers, and the glows over them: the Reward burst's sparks, lighting " +
        "and fading by turns (the app's animation; Figma shows them still). The plaque grows with a longer prize (never under 560 " +
        "wide). On You won! and on the Claim, in the same place, so it stays put when Claim! is pressed and the money flies from the " +
        "sack. On You won! it celebrates as it comes in: a Reward burst behind the sack, the prize counting up from $0.00, the plaque " +
        "landing, the sack floating.",
      "Trove/Prize",
    ),
    screen: "tp",
    stage: { w: 826, h: 751, dim: true },
  },
  argTypes: { prize: { name: "Prize", control: "text" } },
  args: { prize: "$0.56" },
  render: ({ prize }) => html`<${TrovePrize} prize=${prize} x=${0} y=${0} />`,
};

// You won!'s: as it comes in (reload the story to see it again)
const Celebrating = ({ prize }) => html`<${TrovePrize} prize=${prize} x=${0} y=${0} celebrate />`;

export const Default = {};
export const BigPrize = { name: "A bigger prize", args: { prize: "$125.40" } };
export const OnYouWon = { name: "On You won! (as it comes in)", render: (a) => html`<${Celebrating} key=${a.prize} ...${a} />` };
