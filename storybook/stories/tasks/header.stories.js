import { html } from "../../../app/vendor/htm-preact.js";
import { TasksHeader } from "../../../app/src/screens/tasks.js";
import { docs } from "../figma.js";

export default {
  title: "Tasks/Header",
  parameters: {
    ...docs(
      "The top of the Tasks popup, 956 x 580: the picture fading into the card's blue, Bonus Tasks, and its line with the five dots, a " +
        "tick on each task done. When the five are done it says so (All tasks done). The tasks scroll under it. In the app the pen " +
        "writes, turning on its tip every 2.6 s (mo-bell at --mo-swing 0.2, as the Money Safe's safe wiggles; still with reduced motion).",
      "Tasks/Header",
    ),
    screen: "tk fig go tk-tasks",
    stage: { w: 956, h: 580 },
  },
  argTypes: {
    label: { name: "Label", control: "text" },
    t1: { name: "Task 1", control: "boolean" },
    t2: { name: "Task 2", control: "boolean" },
    t3: { name: "Task 3", control: "boolean" },
    t4: { name: "Task 4", control: "boolean" },
    t5: { name: "Task 5", control: "boolean" },
  },
  args: { label: "Finish all tasks", t1: true, t2: false, t3: false, t4: false, t5: false },
  render: ({ label, t1, t2, t3, t4, t5 }) => html`<${TasksHeader} label=${label} tasks=${[t1, t2, t3, t4, t5]} />`,
};

export const NoneDone = { name: "None done", args: { t1: false } };
export const AFewDone = { name: "A few done", args: { t2: true, t3: true } };
export const AllDone = { name: "All done", args: { label: "All tasks done", t2: true, t3: true, t4: true, t5: true } };
