/* Coins that fly from where a reward is to a balance, the way the referral prototype flew them: a burst, an arc, a
   turn, and a bump of the balance as each one lands. They are drawn in #overlay, above every screen, and take themselves away; the returned
   promise is kept when the last has landed. With reduced motion nothing flies. rectOf(selector or element) says where an element is, as a
   rect in the page.

     fly(from, n)                          to the Home's balance in the top bar (the element marked data-fly="balance")
     flyTo(from, to, n, src)               to any element (or selector), with any small picture: the Referral's coins, the Treasure
                                           Trove's gems; cash flies as BILLS (src a list: its pictures by turns, each fluttering like
                                           paper as it goes, not spinning like a coin)
     flyTo(from, to, n, src, { burst, onLand })   the same, with the Reward burst's light round it (burst: a flash where it starts,
                                           sparks on the way and where each lands, a glow on the target when the last lands; burst() in
                                           ui/motion.js), and onLand(k, n) as each one lands, so a figure can fill as they come. Without
                                           them a flight is as it always was. */
import { tick, reducedMotion } from "../core/platform.js";
import { burst as burstLight } from "./motion.js";

const COIN = "assets/home/coin.webp";
/** the bills that fly when cash is won (Figma bill1 and bill2, on "Home - First cash out current"), by turns: every cash flight */
export const BILLS = ["assets/first-cash/bill1.webp", "assets/first-cash/bill2.webp"];

export function rectOf(sel) {
  const e = typeof sel === "string" ? document.querySelector(sel) : sel;
  if (!e) return null;
  const b = e.getBoundingClientRect();
  return { x: b.left, y: b.top, w: b.width, h: b.height };
}

/* where a target will be once it is in sight: a target on the page (the onboarding card's bar) may have scrolled up out of sight, or
   under the Home's head, which stays at the top (its blue with the wave); then the page goes back to it as the coins set off, and they fly
   to where it will be. What is in the head (the balance, Cash out, the first cash out's bar) is always in sight */
function inSight(target) {
  const b = target.getBoundingClientRect(), sc = target.closest(".hm-scroll");
  if (!sc) return b;
  const r = sc.getBoundingClientRect(), pad = r.height * .05;
  const head = sc.querySelector(".hc-head"), wave = head && !head.contains(target) ? head.querySelector(".hc-wave") : null;
  const top = wave ? Math.max(r.top, wave.getBoundingClientRect().bottom) : r.top;
  let to = sc.scrollTop;
  if (b.top < top) to = sc.scrollTop - (top - b.top) - pad;
  else if (b.bottom > r.bottom) to = sc.scrollTop + (b.bottom - r.bottom) + pad;
  to = Math.max(0, Math.min(sc.scrollHeight - sc.clientHeight, to));
  const dy = sc.scrollTop - to;
  if (!dy) return b;
  sc.scrollTo({ top: to, behavior: "smooth" });
  return { left: b.left, top: b.top + dy, width: b.width, height: b.height };
}

export function flyTo(from, to, n = 12, src = COIN, { burst = false, onLand } = {}) {
  // the app's frame (the Storybook has only its overlay)
  const target = typeof to === "string" ? document.querySelector(to) : to, layers = document.getElementById("layers") || document.getElementById("overlay");
  const reduce = reducedMotion();
  if (!from || !target || !layers || reduce) return new Promise((r) => setTimeout(() => { if (onLand) onLand(n, n); r(); }, reduce ? 300 : 0));
  const dest = inSight(target), host = document.getElementById("overlay"), bills = Array.isArray(src);
  // the prototype's coin is 30 px on its 393 px screen (the Home is at most 560 wide); a bill a little bigger
  const frame = Math.min(layers.getBoundingClientRect().width, 560), w = (bills ? 40 : 30) * (frame / 393), h = bills ? w : w * 1.17;
  const sx = from.x + from.w / 2 - w / 2, sy = from.y + from.h / 2 - h / 2, tx = dest.left + dest.width / 2 - w / 2, ty = dest.top + dest.height / 2 - h / 2;
  const light = burst ? burstLight({ x: sx + w / 2, y: sy + h / 2 }, { x: tx + w / 2, y: ty + h / 2 }, frame / 1074) : null;
  let landed = 0;
  for (let i = 0; i < n; i++) {
    const c = document.createElement("img");
    c.src = bills ? src[i % src.length] : src; c.alt = "";
    c.style.cssText = `position:absolute;left:${sx}px;top:${sy}px;width:${w}px;height:${h}px;object-fit:contain;pointer-events:none;z-index:640;will-change:transform`;
    host.appendChild(c);
    const ox = (Math.random() - .5) * 120, oy = (Math.random() - .5) * 70;
    const mx = (tx - sx) * .35 + ox * 1.6 - 60, my = (ty - sy) * .45 + oy;
    const a = c.animate(bills ? flutter(ox, oy, mx, my, tx - sx, ty - sy) : [
      { transform: "translate(0,0) scale(.3) rotate(0deg)", opacity: 0 },
      { transform: `translate(${ox}px,${oy}px) scale(1.15) rotate(120deg)`, opacity: 1, offset: .22, easing: "cubic-bezier(.3,0,.4,1)" },
      { transform: `translate(${mx}px,${my}px) scale(1) rotate(300deg)`, opacity: 1, offset: .62, easing: "cubic-bezier(.5,0,.8,.6)" },
      { transform: `translate(${tx - sx}px,${ty - sy}px) scale(.55) rotate(540deg)`, opacity: 1 },
    ], { duration: (bills ? 1000 : 900) + Math.random() * 250, delay: i * 45, fill: "both" });
    a.onfinish = () => {
      if (!c.isConnected) return;
      c.remove(); target.classList.remove("bump"); void target.offsetWidth; target.classList.add("bump");
      landed++;
      if (light) light(landed, n);
      if (onLand) onLand(landed, n);
    };
  }
  tick(14);
  return new Promise((r) => setTimeout(r, 1000 + n * 45 + 450));
}

/* a bill's way: the same burst and arc as a coin's, but it sways from side to side and turns over like paper (scaleX through 0 and back)
   instead of spinning, and settles straight as it lands */
function flutter(ox, oy, mx, my, dx, dy) {
  const r = (Math.random() - .5) * 50, k = Math.random() < .5 ? -1 : 1;
  const pose = (x, y, s, rot, sx) => `translate(${x}px,${y}px) scale(${s}) rotate(${rot}deg) scaleX(${sx})`;
  return [
    { transform: pose(0, 0, .3, r, 1), opacity: 0 },
    { transform: pose(ox, oy, 1.15, r + 28 * k, 1), opacity: 1, offset: .2, easing: "cubic-bezier(.3,0,.4,1)" },
    { transform: pose((ox + mx) / 2, (oy + my) / 2 - 10, 1.05, r - 18 * k, -.35), opacity: 1, offset: .4 },
    { transform: pose(mx, my, 1, r + 14 * k, .85), opacity: 1, offset: .62, easing: "cubic-bezier(.5,0,.8,.6)" },
    { transform: pose(dx, dy, .5, -6 * k, 1), opacity: 1 },
  ];
}

export function fly(from, n = 12) {
  const root = document.querySelector(".screen.home");   // only when the Home is there to fly to
  return root ? flyTo(from, '[data-fly="balance"]', n) : new Promise((r) => setTimeout(r, 0));
}
