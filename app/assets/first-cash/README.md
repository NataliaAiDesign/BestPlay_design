# The first cash out's artwork

The pictures of the first cash out as the app shows it now (Figma page "Home - First cash out current"), drawn by
`app/src/screens/first-cash-ui.js` (the bills that fly: `app/src/ui/fly.js`), exported from the frames at their Figma size and re-encoded as WebP from the masters in
`tools/assets/first-cash/`. They are pictures (shaded art), not vectors, and carry no tokens.

| File | Where it is used |
|---|---|
| `cash-fox.webp` | the fox on the bills over the cash popup's card: Welcome Reward and Congrats (`CashPopup()`) |
| `rays.webp` | the light rays behind it |
| `bills.webp` | the bills by an amount: the cash popup and Earn more with Notifications (the sheet's line about the coins has the stack, `assets/home/cash.webp`, as Figma's Bills) |
| `notify-fox.webp` | the fox with the phone over Earn more with Notifications (`NotifyPopup()`) |
| `sheet-fox-done.webp`, `sheet-fox-ohno.webp` | the fox over the first cash out's sheet: Well done! and Oh no! (`FirstCashSheet()`) |
| `sheet-pattern.webp` | the pattern at the foot of the sheet |
| `games.webp` | the four games under Play now to earn more coins! on Oh no! |
| `bill1.webp`, `bill2.webp` | the bills that fly, one and then the other (Figma `bill1` and `bill2`, each a tilted rectangle with the bill as its image fill over a light grey fill: drawn here from the bill alone, the tilt and size as Figma's, on transparency, so no grey square flies with them): every cash flight in the app, the onboarding's to the bar under the top card and to the card's own bar, the Referral's, the Treasure Trove's and the Cash Roulette's (`BILLS` in `app/src/ui/fly.js`), and the bills in the tour's coins turning into cash |
| `push-logo.webp` | the app's icon on the phone's notifications (`CashPush()`, shown from the debug menu only) |
| `push-art.webp` | the fox with the cash on the notification's purple card |
