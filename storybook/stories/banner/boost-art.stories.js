import { html } from "../../../app/vendor/htm-preact.js";
import { BoostArt, ART } from "../../../app/src/ui/banner.js";
import { docs } from "../figma.js";

const NAMES = Object.keys(ART);

export default {
  title: "Banner/Boost art",
  parameters: {
    ...docs(
      "Each boost's picture on its 212 × 178 canvas, centred on the boost's disc: the Art of Banner/Boost icon, a swap in Figma. " +
        "Pictures (`app/assets/banner/<art>.webp`); drawn smaller where the icon is smaller.",
      NAMES.map((n) => "Banner/Boost art/" + n),
    ),
    stage: { w: 212, h: 178 },
  },
  argTypes: { art: { name: "Art", control: "select", options: NAMES } },
  args: { art: "Coin Boost" },
  render: (a) => html`<${BoostArt} ...${a} />`,
};

export const CoinBoost = { name: "Coin Boost" };
export const Stars = { args: { art: "Stars" } };
export const Pinata = { name: "Piñata", args: { art: "Piñata" } };
export const Roulette = { args: { art: "Roulette" } };
export const Coins = { args: { art: "Coins" } };
