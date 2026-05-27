import { randomUUID } from "node:crypto";
import type { CreateTaskDto } from "./dto.js";

export type TaskStatus = "pending" | "completed";

export type Task = {
  id: string;
  name: string;
  status: TaskStatus;
};

export type CompleteResult =
  | { task: Task; alreadyCompleted: boolean }
  | { task: null; notFound: true };

const tasks = new Map<string, Task>();

const processInBackground = (task: Task): void => {
  setTimeout(() => {
    console.log(`Processing task ${task.id} in background`);
  }, 0);
};

export const TasksService = () => ({
  getAll: (): Task[] => Array.from(tasks.values()),

  getById: (id: string): Task | undefined => tasks.get(id),

  createTask: (input: CreateTaskDto): Task => {
    const task: Task = {
      id: randomUUID(),
      name: input.name,
      status: "pending",
    };
    tasks.set(task.id, task);
    return task;
  },

  completeTask: (id: string): CompleteResult => {
    const task = tasks.get(id);
    if (!task) return { task: null, notFound: true };

    if (task.status === "completed") {
      return { task, alreadyCompleted: true };
    }

    task.status = "completed";
    processInBackground(task);
    return { task, alreadyCompleted: false };
  },
});
