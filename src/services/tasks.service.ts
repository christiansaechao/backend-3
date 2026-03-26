import { RepositoryType } from "../types/tasks.types";

/**
 * Responible for business logic.
 * ie:
 *  - business logic
 *  - data transformation
 *  - calling multiple repositories (db calls)
 */

export const TasksService = (repository: RepositoryType) => ({
  getAllTasks: async () => {
    const tasks = await repository.findAll();
    return tasks;
  },
  createNewTask: async (data: any) => {
    const task = await repository.createTask(data);
    console.log("Creating new task");
    return task;
  },
});
