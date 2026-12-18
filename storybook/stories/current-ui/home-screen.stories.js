import { html } from "../../../app/vendor/htm-preact.js";
import { Home } from "../../../app/src/screens/home.js";
import { become } from "../../../app/src/core/player.js";
import { trove } from "../../../app/src/core/trove.js";
import { docs } from "../figma.js";

// the parts open other screens in the app; here they do nothing
const nav = { go() {}, back() {}, replace() {}, home() {} };

const PLAYERS = {
  week: ["week"],
  start: ["first", "start"],
  few: ["first", "few"],
  almost: ["first", "almost"],
  ready: ["first", "ready"],
};

export default {
  title: "Current UI/Home screen",
  parameters: {
    ...docs(
      "The Home as the app looks today, the app's only Home (our new one, Home/Screen, is in Figma only): \"Home - First cash out current\", " +
        "its section Home screen (None done, A few done, Nearly there, Ready, After the first cash out; Scrolled, Head Folded; Treasure Trove, the event banner). The blue strip, then the page scrolling under it: the head (the top card, Current UI/Top " +
        "card, with the first cash out's bar under it while there is one, then Double Your Coins and the streak), the Treasure Trove's " +
        "banner while the event is on (Event banner: Home/Event banner, for every player in the app), the Referral's banner " +
        "for a player of a week, the card (the onboarding's, Current UI/Cash card, until its $5 is collected; or else Shortcut to big " +
        "money!), Turn on alerts while it is wanted, and the rest of the page; the tabs at the foot (Shared/Tab bar: Home, Cashout, " +
        "Events, Leaderboard, Profile). The pictures are the frame's own. " +
        "What shows follows the player.",
      ["Current UI/Home screen", "Current UI/Top card", "Home/Event banner"],
    ),
    frame: "screen",
    ratio: 2394 / 1074,
  },
  argTypes: {
    player: {
      name: "Player", control: "select", options: Object.keys(PLAYERS),
      labels: { week: "A player of a week", start: "First cash out: none done", few: "First cash out: a few done", almost: "First cash out: nearly there", ready: "First cash out: ready" },
    },
    event: { name: "Event banner", control: "boolean", description: "The Treasure Trove is on: its banner under the head" },
  },
  args: { player: "week", event: true },
  render: ({ player, event }) => {
    become(...PLAYERS[player]);
    trove.reset(event);   // the app has the event on for every player (screens/trove.js); here the control says
    return html`<${Home} nav=${nav} ask=${false} />`;
  },
};

export const Week = { name: "A player of a week" };
export const NoEvent = { name: "A player of a week, no event", args: { event: false } };
export const Few = { name: "First cash out: a few done", args: { player: "few" } };
export const Ready = { name: "First cash out: ready", args: { player: "ready" } };
