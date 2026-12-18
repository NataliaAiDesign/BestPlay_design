# The Storybook

The app's components, drawn by the app's own code, with their Figma links, properties and rules. Live at
https://nataliaaidesign.github.io/BestPlay_design/storybook/ (built by `.github/workflows/pages.yml` into `dist/storybook/`).

## Run it

```bash
cd storybook && npm install && npm run storybook
```

It opens on http://localhost:6006. `npm run build` writes the static site to `../dist/storybook` (run it after
`python3 tools/build.py --site`, which empties `dist/`).

## How it is made

- **Storybook 10** with the HTML renderer (`@storybook/html-vite`) and the docs addon. The app is Preact and htm with no build step; the
  stories render its components with the app's own `render()` (`app/vendor/htm-preact.js`), so there is one copy of Preact.
- `.storybook/preview.js` imports the app's stylesheets in the app's order and draws each story inside a Home frame (`.screen.home`)
  as wide as the toolbar's **Width** says, so `--u` is one Figma pixel as in the app. A part placed with Figma numbers gets a stage of
  its Figma size (`parameters.stage = { w, h, card, dim }`); a part of Events, the Leaderboard, the Treasure Trove, Tasks or the Money
  Safe adds its screen's classes, for its colours and its `--u` (`parameters.screen`: `"ev fig"`, `"ld fig"`, `"tt fig"`, `"tk fig
  tk-tasks"`, `"tk fig tk-safe"`; with `go` its motion plays, as on the screen once it is in place). Each of those screens is drawn from
  exported parts named after their Figma components (`MonthRow`, `EventCard`, `Row`, `Timer`, `Medals`, `Header`, `EmeraldBox`,
  `GameCard`, `TaskCard`, `TasksHeader`, `SafeHeader`, `GemBar` ...), so a story renders the code the screen does.
  A Referral part (`stories/referral/rf.js`) is drawn on a `.screen.rf`, the 1080-wide pages: a part of the pages inside their 44
  margins (`page()`), a part of the layer over everything (the popups, the sheet, the notification) in `.rfx` on a stage (`layer()`).
  A part of the cash-out's History is drawn in points, as the app draws its layer: `parameters.points = { w }` (its width in points: 393 for a
  sheet, 361 for what sits in one) scales it to the Width, as the app scales the layer to the screen.
- The app's pictures are served from `app/assets/` (`staticDirs` in `.storybook/main.js`), at the same relative paths as in the app;
  the cash-out's icons from `tools/assets/icons/`, at `assets/cashout/`, where `tools/build.py` copies the bulb for the app.
- `stories/figma.js` reads `design-system/figma-home/snapshot.json` (the Home page's components) and `cashout-components.json` beside
  it (the cash-out's History, on the page "Home - Cash out"): `docs(text, "Figma name")` writes a page's description, the Figma link, the
  properties and the `code` line.
- `docs/` holds the pages that are not components: Introduction, Rules (`design-system/rules.md`), Colours (from the snapshot), Type,
  Units and placing, and Motion (every animation of the app, by name).
- `stories/motion/` has a page per motion effect (`app/motion.css`, `app/src/ui/motion.js`): it plays on a stage of the app's navy, with
  Play again (`Stage` in `stories/motion/mo.js`). An effect has no Figma component, so its page says what it does, where it is in the
  code and its settings (`about()`), not a Figma link.

## Adding a component

Follow `design-system/rules.md` ("Making a new component"). Its story is `stories/<feature>/<name>.stories.js`:

```js
import { html } from "../../../app/vendor/htm-preact.js";
import { Coins } from "../../../app/src/ui/onboarding-parts.js";
import { docs } from "../figma.js";

export default {
  title: "Onboarding/Coins",                                  // the Figma name (shared parts under Shared/)
  parameters: { ...docs("What it is, in a sentence or two.", "Onboarding/Coins"), stage: { w: 300, h: 135 } },
  argTypes: { n: { name: "Amount", control: "text" } },       // the Figma properties, same names
  args: { n: "1000" },
  render: ({ n }) => html`<${Coins} x=${20} y=${20} n=${n} />`,
};

export const Default = {};
```
