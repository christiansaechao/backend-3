import { Request, Response } from "express";
import { ServiceType } from "../types/tasks.types";

export const TaskController = (service: ServiceType) => ({
  getTasks: async (req: Request, res: Response) => {
    const tasks = await service.getAllTasks();
    res.send({ data: tasks });
  },
  getTaskById: (req: Request, res: Response) => {
    const { id } = req.params;

    if (!id) {
      res.send({ error: "No id was provided on this request" });
    }
  },
  createNewtask: async (req: Request, res: Response) => {
    const data = req.body;
    console.log("Getting data from body", data)
    const task = await service.createNewTask(data);
    console.log("Beginning Creating Task");
    if (!task) {
      res.status(400).send({ error: "There was an error creating a task" });
    }

    console.log(task);

    res.status(200).send(task);
  },
});
