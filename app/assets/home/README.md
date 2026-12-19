# Home artwork

Exported from the Figma file `xx3Wl01iiG5MWSoqtC0vz8` ("test"), page "home", where our new Home is drawn (it is in Figma only, not in
the code). What is left here is what the other screens use. The pictures are re-encoded here (WebP for the big ones, about 1.5x the size
they are shown at), and anything that has to sit on art is cut out to transparent: Figma exports a node on an opaque light background,
so the background is keyed back out and the soft edge is un-mixed from it.

| File | Figma node | Used by |
|---|---|---|
| `banner-bg.webp` | `31775:11053` in `Home/Event banner` (`31504:1058`), and `32093:7699` in `Trove/Header`: the emerald forest, the whole picture at 1200 x 614, placed with Figma's numbers (the Events August card and the Trove header crop it differently; the Home's event head, `Current UI/Event head`, shows it whole at 1080 x 553) | Events, the Treasure Trove, the Home's event head |
| `banner-box.webp` | `31775:11090`, the mystery box, at twice its size (it hops) | Events |
| `top-coin.png` | `31486:6001`, the coin of the top strip | the onboarding, the first cash out, the Referral |
| `coin.webp`, `cash.webp` | the coin and the cash picture used all over the app (the coins and the bills that fly) | everywhere |
| `tab-*.svg` | the tab icons, drawn as masks in the tab's colour: home and profile from `31486:5869`, the trophy (`tab-events.svg`) and the star (`tab-leaders.svg`) from the tab bar of the Events frame (`31658:115485`), which gave Events the trophy and the Leaderboard the star; Cashout (`tab-cashout.svg`) from the Home's bar on "Home - First cash out current", now the `Tab - Cashout` of the `Tab bar` set | the tab bar of the Home, Events, the Leaderboard and the Profile (`ui/tab-bar.js`) |
| `game-1..7.webp`, `logo-bsp.webp` | the seven game cards in `31486:6916` (art only) and the Ball Sort logo | the Treasure Trove's games (`GAMES` in `app/src/screens/trove.js`) |
