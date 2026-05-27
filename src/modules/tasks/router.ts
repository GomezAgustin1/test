import { Router } from "express";
import { TasksService } from "./service.js";
import {
  parseCreateTaskDto,
  toTaskDto,
  type CompleteTaskResponseDto,
  type ErrorDto,
  type TaskDto,
} from "./dto.js";

const router = Router();
const service = TasksService();

router.get("/", (_req, res) => {
  const dtos: TaskDto[] = service.getAll().map(toTaskDto);
  res.json(dtos);
});

router.get("/:id", (req, res) => {
  const task = service.getById(req.params.id);
  if (!task) {
    const body: ErrorDto = { error: "task not found" };
    res.status(404).json(body);
    return;
  }
  res.json(toTaskDto(task));
});

router.post("/", (req, res) => {
  const parsed = parseCreateTaskDto(req.body);
  if (!parsed.ok) {
    const body: ErrorDto = { error: parsed.error };
    res.status(400).json(body);
    return;
  }
  const task = service.createTask(parsed.value);
  res.status(201).json(toTaskDto(task));
});

router.post("/:id/complete", (req, res) => {
  const result = service.completeTask(req.params.id);
  if ("notFound" in result) {
    const body: ErrorDto = { error: "task not found" };
    res.status(404).json(body);
    return;
  }
  const body: CompleteTaskResponseDto = {
    task: toTaskDto(result.task),
    alreadyCompleted: result.alreadyCompleted,
  };
  res.status(200).json(body);
});

export default router;
