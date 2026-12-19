/* How far the player is on Tasks and the Money Safe: which tasks are done, in the order they were played. The two screens draw it
   (screens/tasks.js).

   Tasks come five at a time: a round of five cards, a dot for each; when the five are done the top says so, and the next five come in
   (round, next()). The rounds take turns through the list of tasks. The Money Safe needs ten gems, one for each of its ten tasks.

   It starts where the Home's design is: 3 of 5 tasks on Tasks, and 9 of 10 gems on the Money Safe. Kept while the app is open; the debug
   dashboard jumps to any state (tasksFeature).

     progress.dots()            Tasks: tasks of this round done, 0 to 5
     progress.round()           Tasks: which round of five, from 0
     progress.next()            Tasks: the next five (the round done)
     progress.gems()            the Money Safe: gems, 0 to 10
     progress.done(kind, i)     is that card done (Tasks: i of this round)
     progress.finish(kind, i)   PLAY: true when it was not done yet
     progress.jump(kind, n)     the first n cards done (Tasks: of this round) */
import { createStore } from "./store.js";

export const TASKS = 5, GEMS = 10;
const first = (n) => Array.from({ length: n }, (_, i) => i);
const state = { tasks: first(3), safe: first(9), round: 0 };  // the Home's design: 3/5 and 9/10
const store = createStore();

export const progress = {
  dots: () => Math.min(TASKS, state.tasks.length),
  round: () => state.round,
  gems: () => Math.min(GEMS, state.safe.length),
  done: (kind, i) => state[kind].includes(i),
  finish(kind, i) {
    if (progress.done(kind, i)) return false;
    state[kind] = [...state[kind], i];
    store.emit();
    return true;
  },
  next() { state.round += 1; state.tasks = []; store.emit(); },
  jump(kind, n) { state[kind] = first(n); store.emit(); },
  subscribe: store.subscribe,
  get version() { return store.version; },
};
