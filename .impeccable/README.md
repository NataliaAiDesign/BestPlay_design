# Impeccable detector configuration

`config.json` turns off six rules and one rule/value pair. Each one was checked against the
rendered page before it was switched off, and each is here because this repository renders two
different kinds of thing on one page: the **website's own chrome**, which the rules apply to, and
**the app it frames**, which they mostly do not.

Nothing here is a blanket "we disagree". If you add a rule to this file, add the reason with it.

| Rule | Why it is off | What to watch |
|---|---|---|
| `undersized-ui-text` | Its only hits were the TabBar specimen's four 10px labels (10px like the iOS system tab bar), on the website's Components page. That page is gone, so nothing should trip this now: turn it back on after the next scan comes back clean. | This also silences genuinely tiny text in site chrome. The swatch labels that used to fire here were real and were fixed (10px → 11px), not ignored. Re-check by hand when adding site chrome. |
| `cramped-padding` | Fired on the TabBar specimen, whose children sat flush against the bottom of their container. That specimen is gone with the Components page: turn it back on after the next clean scan. | Site chrome panels are not exempt in spirit; check new ones by eye. |
| `nested-cards` | Fires where an app card (a pop-up, a mission card) is shown inside the website panel that frames it. The nesting is the gallery, not the app. | If the *website* starts nesting its own panels, that is a real finding this will hide. |
| `ai-color-palette` | The violet → indigo gradient is the game's mission art, in the palette as `purple/500` to `blue/750` (the Referral's How it works), and drawn with the fox mascot. It is brand, not a generated tell. | Any *new* purple gradient in site chrome would be the real thing. |
| `text-occlusion` | All nine hits are the pop-up scrims in the boost and onboarding prototypes, which open on load and are supposed to dim what is behind them. Verified by dismissing the modal: the strip underneath is exposed again. | — |
| `buried-raster` | Its one hit was the cash-out prototype's mascot at `opacity: 0` (its resting state before `mascot-in` ran). That prototype is retired, so nothing should trip this now: turn it back on after the next scan comes back clean. | — |
| `overused-font` = *Plus Jakarta Sans* | The brand typeface, set in Figma and carried in `design-system/tokens.css` as `--font-sans`. | — |

## Known findings that are left on, and why

These still report. They were checked and judged false, but suppressing them would cost more than
reading past them.

- **`low-contrast` on the boost pop-up body text.** Reported as 1.6:1. The copy is `--ink`
  (`#02266e`) on white, about 13:1. The sampler attributed the header's gradient to a body child.
- **`bounce-easing`** (advisory). `--easing-bouncy` in `design-system/tokens.css`, for "a moment of
  success". It is the success spring, not decoration.
- **`straggler`** (advisory). Line-breaking is width-dependent; these come and go with the viewport.

## Re-running

```bash
python3 tools/build.py --site
```

```bash
python3 -m http.server 4177 --directory dist
```

```bash
.claude/skills/impeccable/scripts/impeccable detect --no-advisory http://localhost:4177/
```

Scan each route separately (`#firstcash`, `#referral` and the other flows) and the pages under
`/prototype/`. The detector does not follow hash routes' content into iframes, so
`webapp.html?flow=onboarding`, `?flow=cashout` and `?flow=referral` need their own scans (and
`/app/index.html?flow=onboarding&scenario=first`, `?flow=cashout&scenario=earned` and `?flow=referral&scenario=invite`, the live app
the web-app page frames).
