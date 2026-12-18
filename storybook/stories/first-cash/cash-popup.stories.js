import { html } from "../../../app/vendor/htm-preact.js";
import { CashPopup } from "../../../app/src/screens/first-cash-ui.js";
import { docs } from "../figma.js";

export default {
  title: "First cash out/Cash popup",
  parameters: {
    ...docs(
      "The cash popup of \"Home - First cash out current\" (Tutorial · 6 Welcome Reward, Progress · CONGRATS): the light rays, the " +
        "fox on the bills (a picture) over the purple card, the Title, the Amount in gold with the bills by it, a Line and the green " +
        "button. The Amount counts up from $0.00 as the popup comes in, whatever its Title. Welcome: the cash onboarding's welcome " +
        "reward (Welcome Reward, +$0.50, Claim Now!, with the video tag " +
        "when a video plays first: Video). Congrats: the first cash out is ready (Congrats, the balance, Cash Out Now!, which opens the " +
        "first cash out's sheet; a tap off the card goes back to the Home). Collected: once Mission complete is claimed and the card " +
        "goes, Congrats with the card's $5, You collected your first $5! and Keep Playing, back to the Home, as a tap off " +
        "the card is. The Title and the Line go together, the flow's words for " +
        "each. It replaces First cash out/Unlocked popup, which the app no longer draws.",
      "First cash out/Cash popup",
    ),
    frame: "screen",
    layout: "padded",
  },
  argTypes: {
    kind: { name: "Title", control: "inline-radio", options: ["Welcome", "Congrats", "Collected"], labels: { Welcome: "Welcome Reward", Congrats: "Congrats", Collected: "Congrats, the card's $5" },
      description: "With its Line" },
    cash: { name: "Amount", control: { type: "number", min: 0.05, step: 0.05 }, description: "In dollars: it counts up to it (with a + on the welcome reward)" },
    ad: { name: "Video", control: "boolean", if: { arg: "kind", eq: "Welcome" } },
  },
  args: { kind: "Congrats", cash: 10.15, ad: false },
  render: ({ kind, cash, ad }) => html`<${CashPopup} key=${kind + cash} kind=${kind} cash=${cash} ad=${kind === "Welcome" && ad}
    onAction=${() => {}} onContinue=${kind !== "Welcome" ? () => {} : undefined} />`,
};

export const Congrats = {};
export const Welcome = { name: "Welcome Reward", args: { kind: "Welcome", cash: 0.5, ad: true } };
export const Collected = { name: "Congrats, the card's $5", args: { kind: "Collected", cash: 5 } };
