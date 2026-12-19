/* Tasks ("Bonus Tasks") and the Money Safe, popups over the Home, from the Figma design (file "test", page "Home · Components and screen",
   section "Events, Treasure Trove, Tasks and Money Safe components": Tasks/Task card, Tasks/Header (Task 1-5 turn the ticks on), Money
   Safe/Header with its Gem bar (Gems 5-10); three states of each (none, 2, all done) in the frames on the page, each the Home as the app
   shows it now (Current UI/Home screen) under Onboarding/Dim, the card and Close x, from the designer's frames "rules" and "rules2").
   Tasks opens at #/tasks, the Money Safe at #/safe (from today's Home, the Mission Board's Best Maker and Cash Rewards: MissionBoard in screens/home-current.js; their tiles on the new Home are in Figma only): the routes are popups (pop, main.js
   and core/nav.js), so the Home stays where it is under the dim. Close x under the card, a tap beside it or Escape puts it away.

   They are the same popup in two colours: the card (956 wide, as tall as 1885 when the screen has room), its top (the picture, the title
   (HeadTitle, as on Events), what the list adds up to) and the task cards that scroll under the top (Tasks five at a time, the Money Safe ten): the game's icon, the task, how far
   it is (a bar, when it counts levels), the reward and PLAY. Tasks pays coins and counts finished tasks in five dots, five tasks at a time;
   the Money Safe pays gems towards opening the safe, a gem a task, ten to open it. tasks.css says how it is sized (Figma pixels, 1080 wide). The card grows in (Grow from), then
   the cards come up and fade in one after another, as on Events; the Money Safe's safe lands on its feet, then wiggles every few seconds,
   and Tasks' pen writes, turning on its tip every few seconds. Closing, the card swells a little, then shrinks away (Shrink into).

   The game itself is not built: PLAY finishes the task at once, so each press shows the next state (`progress`, core/progress.js). Figma keeps
   three states of each (none done, two done, all done); the app starts where the Home's design is (3 of 5, 9 of 10) and draws every step: a finished task keeps its card, its bar full, and DONE in green where PLAY was;
   on Tasks a dot gets its tick for each, and when the five are done the top says so, then the next five come in (the dots empty, the
   new cards come up); on the Money Safe each task is one more gem, 1/10 up to 10/10, the bar growing to the end, and then the top says
   the safe is ready. The debug dashboard ("i")
   jumps to any of them (tasksFeature below). */
import { html, useRef, useEffect } from "../../vendor/htm-preact.js";
import { press, useEntered } from "../ui/kit.js";
import { useUp, Roll } from "../ui/motion.js";
import { toast } from "../ui/toast.js";
import { HeadTitle } from "../ui/screen-head.js";
import { useStore } from "../core/store.js";
import { progress, TASKS, GEMS } from "../core/progress.js";
import { debug } from "../core/debug.js";

const A = (f) => "assets/tasks/" + f;
// the coin of the rewards (Figma "Onboarding/Coin", the Home's coin), and the gem (the picture over its black edge)
const Coin = ({ style }) => html`<img class="f tk-coin" style=${style} src="assets/home/top-coin.png" alt="" />`;
const Gem = ({ style }) => html`<span class="f tk-gem" style=${style}><img src=${A("gem-edge.svg")} alt="" /><img src=${A("gem.webp")} alt="" /></span>`;

/* the tasks of each popup: on Tasks, rounds of five (the design's five, then five more; the rounds take turns), on the Money Safe ten,
   a gem each (the design's five, then five more): the game's icon, the task, where, the bar (levels done, of 10) when it counts levels,
   and the reward */
const task = (game, what, where, reward, more = {}) => ({ game, what, where, reward, ...more });
const SCREENS = {
  tasks: {
    cls: "tk-tasks", name: "Bonus Tasks", unit: "coins",
    list: [
      task("domino", "Win 5/10 levels", "Domino", "30k", { bar: 5 }),
      task("block", "Win 5/10 levels", "Block Blitz", "50k", { bar: 5 }),
      task("water", "Win 1 game", "Water Sort", "30k"),
      task("connect", "Use 1 bonus roll", "Domino", "30k"),
      task("domino", "Win 5/10 levels", "Domino", "30k", { bar: 5 }),
      task("water", "Win 3 games", "Water Sort", "40k"),
      task("connect", "Use 2 bonus rolls", "Domino", "20k"),
      task("block", "Win 3 games", "Block Blitz", "50k"),
      task("domino", "Win 2 games", "Domino", "30k"),
      task("water", "Win 5/10 levels", "Water Sort", "30k", { bar: 5 }),
    ],
  },
  safe: {
    cls: "tk-safe", name: "Money Safe", unit: "gem",
    list: [
      task("domino", "Win 5/10 levels", "Domino", "1", { bar: 5 }),
      task("block", "Win 5/10 levels", "Domino", "1", { bar: 5 }),
      task("water", "Win 1 game", "Water Sort", "1"),
      task("connect", "Use 1 bonus roll", "Domino", "1"),
      task("domino", "Win 5/10 levels", "Domino", "1", { bar: 5 }),
      task("water", "Win 3 games", "Water Sort", "1"),
      task("block", "Win 5/10 levels", "Block Blitz", "1", { bar: 5 }),
      task("connect", "Use 2 bonus rolls", "Domino", "1"),
      task("domino", "Win 2 games", "Domino", "1"),
      task("water", "Win 5/10 levels", "Water Sort", "1", { bar: 5 }),
    ],
  },
};

/* ---------- how far the player is: core/progress.js ----------
   PLAY finishes a task: Tasks ticks one of its five dots and a toast says the coins; the fifth says the five are done (the bonus), and
   a moment later the next five come in. The Money Safe gets one more gem. */
const NEXT = 1600;   // ms the five done stay on Tasks' top before the next five come in
// the five cards of a round of Tasks: the rounds take turns through the list
const round = (r) => { const l = SCREENS.tasks.list, k = (r * TASKS) % l.length; return l.slice(k, k + TASKS); };
function play(kind, i) {
  if (!progress.finish(kind, i)) return;
  if (kind === "tasks") {
    const r = progress.round(), all = progress.dots() === TASKS;
    toast(all ? "All tasks done: +300k coins" : `+${round(r)[i].reward} coins`);
    if (all) setTimeout(() => { if (progress.round() === r && progress.dots() === TASKS) progress.next(); }, NEXT);
  }
  else toast(progress.gems() === GEMS ? "The safe is ready to open" : "+1 gem");
}

// the debug dashboard: Tasks and the Money Safe jump to any of their states (PLAY finishes one task at a time; both start where the
// Home's design is, 3/5 and 9/10), and Tasks to its next five. main.js calls it once.
export function tasksFeature() {
  const groups = () => {
    debug.set("tasks", { title: "Tasks", scope: ["/tasks"], items: [0, 1, 2, 3, 4, 5].map((n) => ({
      label: n === 0 ? "None done" : n === 5 ? "All 5 done" : `${n} of 5 done`, pick: progress.dots() === n, run: () => progress.jump("tasks", n) }))
      .concat({ label: "The next five", run: () => progress.next() }) });
    debug.set("safe", { title: "Money Safe", scope: ["/safe"], items: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
      label: `${n}/10` + (n === 0 ? " (none done)" : n === 10 ? ": ready to open" : ""), pick: progress.gems() === n, run: () => progress.jump("safe", n) })) });
  };
  groups();
  progress.subscribe(groups);
}

const noop = () => {};

/** a task (Figma "Tasks/Task card", 903 x 237): the game's icon (game), the task and where (Figma Task, Where), the bar when it counts levels
    (Bar: fill is the Fill's width of the Track's 388; full when done), the reward (Reward = Coins or Gem, with Coins or Gems) and PLAY,
    or DONE in green once it is done (State). i is its place in the entrance */
export function TaskCard({ game = "domino", task = "Win 5/10 levels", where = "in Domino", reward = "Coins", coins = "30k", gems = "1",
  bar = true, fill = 204, done = false, i = 0, label = "", onPlay = noop }) {
  const track = useUp(done ? 388 : fill);   // the bar steps forward: its Track glows (Bar glow)
  const dy = bar ? 0 : 24;                  // no bar: the words sit lower, in the middle of the card
  return html`<section class=${"tk-card enter" + (done ? " done" : "")} style=${`--i:${i}`}>
    <img class="f tk-icon" style="--x:32;--y:44;--w:148;--h:148" src=${A(`game-${game}.webp`)} alt="" />
    <p class="t tk-task" style=${`--x:213;--y:${51 + dy};--fs:48`}>${task}</p>
    <p class="t tk-where" style=${`--x:222;--y:${102 + dy};--fs:42`}>${where}</p>
    ${bar && html`<span ref=${track} class="f tk-track" style="--x:213;--y:172;--w:388;--h:20"><i style=${`width:${done ? 100 : (fill / 388) * 100}%`}></i></span>`}
    ${reward === "Coins"
      ? html`<span class="t tk-reward" style="--x:677;--y:13;--fs:60">${coins}</span><${Coin} style="--x:804;--y:3.6;--w:63.5;--h:94.6" />`
      : html`<span class="t tk-one" style="--x:692.7;--y:14;--fs:100">${gems}</span><${Gem} style="--x:759.7;--y:16;--w:87.7;--h:87.7" />`}
    ${done
      ? html`<p class="f tk-play done" style="--x:658;--y:110;--w:224;--h:102" aria-label=${label ? label + " Done." : null}><span class="t c" style="--x:0;--y:21;--w:224;--fs:48">DONE</span></p>`
      : html`<button class="hm-btn f tk-play" style="--x:658;--y:110;--w:224;--h:102" aria-label=${label ? label + " Play." : null} onClick=${press(onPlay)}>
      <span class="t c" style="--x:0;--y:21;--w:224;--fs:48">PLAY</span>
    </button>`}
  </section>`;
}

// a task of the list, as far as the player is: done once PLAY was pressed (core/progress.js), its bar then full at 10/10 (on Tasks, i
// is its place in the round)
function Card({ t, i, kind }) {
  const done = progress.done(kind, i);
  const what = done && t.bar ? t.what.replace(`${t.bar}/10`, "10/10") : t.what;
  const label = `${what} in ${t.where}${t.bar && !done ? `, ${t.bar} of 10 done` : ""}. Reward: ${t.reward} ${SCREENS[kind].unit}.`;
  return html`<${TaskCard} game=${t.game} task=${what} where=${"in " + t.where} reward=${kind === "tasks" ? "Coins" : "Gem"} coins=${t.reward} gems=${t.reward}
    bar=${!!t.bar} done=${done} i=${i} label=${label} onPlay=${() => play(kind, i)} />`;
}

/** the top of the Tasks popup (Figma "Tasks/Header", 956 x 580): the picture fading into the card's blue (Figma's mask, Fade), Bonus
    Tasks, Label and the five dots, a tick on each task done (Figma Task 1 to Task 5: tasks, five on or off). The pen is its own picture,
    cut out of the header's (its place filled in behind it), so it can write on its tip as the Money Safe's safe wiggles (tasks.css) */
export function TasksHeader({ label = "Finish all tasks", tasks = [true, false, false, false, false] }) {
  const n = tasks.filter(Boolean).length;
  return html`<div class="tk-head">
    <img class="f tk-pic" style="--x:0;--y:0;--w:956;--h:505" src=${A("header-tasks.webp")} alt="" />
    <img class="f tk-pen" style="--x:550;--y:83;--w:141;--h:258" src=${A("pen.webp")} alt="" />
    <${HeadTitle} lines=${["Bonus Tasks"]} at=${[35, 366, 490]} />
    <p class="t tk-label" style="--x:35;--y:490;--w:533;--fs:48">${label}</p>
    <div class="tk-dots" role="img" aria-label=${`${n} of 5 tasks done`}>
      ${[539, 617.6, 695.1, 772.5, 850].map((x, i) => tasks[i]
        ? html`<span class="f tk-dot done" key=${"d" + i} style=${`--x:${x};--y:501.9;--w:58.5;--h:58.5`}></span>
          <img class="f tk-tick" key=${"c" + i} style=${`--x:${x - 1.1};--y:500.8;--w:60.7;--h:60.7`} src=${A("check.webp")} alt="" />`
        : html`<span class="f tk-dot" key=${"d" + i} style=${`--x:${x};--y:501.9;--w:58.5;--h:58.5`}></span>`)}
    </div>
  </div>`;
}

/** the gems towards opening the safe (Figma "Money Safe/Gem bar", Gems = 5 to 10, 522 x 95): the count, the gem and the bar (Figma "Money
    Safe/Progress bar": the Track 324 long, and the Fill 45 + 26.5 x gems long, 177.5 at 5 and 310 at 10) */
export function GemBar({ gems = 5, x = 0, y = 0 }) {
  const track = useUp(gems);   // a gem more: the Track glows (Bar glow) and the count rolls (Roll)
  return html`<div class="f" style=${`--x:${x};--y:${y};--w:522;--h:95`} role="img" aria-label=${`${gems} of 10 gems to open the safe`}>
  <p class="t c tk-of" style="--x:-13;--y:4;--w:200;--fs:52"><${Roll} value=${`${gems}/10`} /></p>
  <span ref=${track} class="f tk-safe-track" style="--x:198;--y:21;--w:324;--h:51"></span>
  <span class="f tk-safe-fill" style=${`--x:205;--y:21;--w:${45 + 26.5 * gems};--h:51`}></span>
  <${Gem} style="--x:165;--y:4;--w:84.7;--h:84.7" />
</div>`;
}

/** the top of the Money Safe popup (Figma "Money Safe/Header", 956 x 580): the safe and its money on the card's orange, Money Safe,
    Label and the Gem bar. The safe is its own picture, cut out of the header's (its place filled in behind it), with the coins in front
    of its corner over it again, so it can land and wiggle (tasks.css) */
export const SafeHeader = ({ label = "Open a safe", gems = 5 }) => html`<div class="tk-head">
  <img class="f" style="--x:0;--y:0;--w:956;--h:540" src=${A("header-safe.webp")} alt="" />
  <img class="f tk-safe-pic" style="--x:577;--y:119;--w:235;--h:255" src=${A("safe.webp")} alt="" />
  <img class="f" style="--x:785;--y:325;--w:34;--h:61" src=${A("safe-front.webp")} alt="" />
  <${HeadTitle} lines=${["Money Safe"]} at=${[49, 366, 490]} />
  <p class="t tk-label" style="--x:58;--y:477;--w:439;--fs:48">${label}</p>
  <${GemBar} gems=${gems} x=${375} y=${477} />
</div>`;

/** the popup (Figma's frames: Onboarding/Dim over the Home, the card, Close x under it): its top and the tasks (list: Tasks' round of
    five, the Money Safe's ten; at, Tasks' round: a new one, new cards that come up), which scroll under the top when the card is shorter than they
    are. Close x, a tap beside the card or Escape puts it away (back: the Home) */
export function TaskPopup({ kind, nav, header, list = SCREENS[kind].list, at = 0 }) {
  const s = SCREENS[kind];
  const root = useRef(null), host = useRef(null);
  const ready = useEntered(root);
  const close = () => nav && nav.back();
  useEffect(() => {
    if (host.current && document.hasFocus()) host.current.focus({ preventScroll: true });
    const esc = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, []);
  const beside = (e) => { if (e.target === host.current || e.target === root.current) close(); };
  return html`<div class="tk-pop" ref=${host} tabindex="-1" role="dialog" aria-modal="true" aria-label=${s.name} onClick=${beside}>
    <section class=${`screen fig tk tk-popup ${s.cls}` + (ready ? " go" : "")} ref=${root}>
      <div class="tk-sheet">
        ${header}
        <div class="tk-list" key=${at}>
          ${list.map((t, i) => html`<${Card} t=${t} i=${i} kind=${kind} />`)}
        </div>
      </div>
      <button class="tk-close" onClick=${press(close)}>Close x</button>
    </section>
  </div>`;
}

export function Tasks({ nav }) {
  useStore(progress);
  const n = progress.dots(), r = progress.round();
  return html`<${TaskPopup} kind="tasks" nav=${nav} list=${round(r)} at=${r}
    header=${html`<${TasksHeader} label=${n === TASKS ? "All tasks done" : "Finish all tasks"} tasks=${[0, 1, 2, 3, 4].map((i) => i < n)} />`} />`;
}

export function Safe({ nav }) {
  useStore(progress);
  const gems = progress.gems();
  return html`<${TaskPopup} kind="safe" nav=${nav} header=${html`<${SafeHeader} label=${gems === GEMS ? "Safe is ready" : "Open a safe"} gems=${gems} />`} />`;
}
