import type { Task, TaskStatus } from "./service.js";

export type CreateTaskDto = {
  name: string;
};

export type TaskDto = {
  id: string;
  name: string;
  status: TaskStatus;
};

export type CompleteTaskResponseDto = {
  task: TaskDto;
  alreadyCompleted: boolean;
};

export type ErrorDto = {
  error: string;
};

export type ParseResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export const parseCreateTaskDto = (body: unknown): ParseResult<CreateTaskDto> => {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "request body must be a JSON object" };
  }
  const { name } = body as { name?: unknown };
  if (typeof name !== "string" || name.trim().length === 0) {
    return { ok: false, error: "name is required and must be a non-empty string" };
  }
  return { ok: true, value: { name: name.trim() } };
};

export const toTaskDto = (task: Task): TaskDto => ({
  id: task.id,
  name: task.name,
  status: task.status,
});
