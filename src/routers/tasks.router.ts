import { Router } from "express";
import { TaskController } from "../controllers/tasks.controller";
import { TasksService } from "../services/tasks.service";
import { TasksRepository } from "../repositories/tasks.repository";
import { prisma } from "../config/client";

const router = Router();
const tasksRepository = TasksRepository(prisma);
const tasksService = TasksService(tasksRepository);
const taskController = TaskController(tasksService);

// GET: all tasks
router.get("/", taskController.getTasks);

// GET: task by id
router.get("/:id", (req, res) => {
  const { id } = req.params;

  // fake getting task by id here
  res.json({
    success: true,
    data: { id: 1, task: "finish homework " },
    error: null,
  });
});

// POST: Create new task
router.post("/", taskController.createNewtask);

// PUT: update a task by id
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  // update the object here

  res.json({ success: true, data: { id: 1, task: "new object" }, error: null });
});

// DELETE: a task by id
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  // check if object exists in db if exists delete

  // sends a 204 no content response
  // frontend will handle with if (res.ok) then proceed with rest of code. no need to send to frontend
  // the deleted object, the frontend should handle updating frontend in memory by themselves.
  res.status(204).send();
});

export default router;
