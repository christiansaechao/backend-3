import { PrismaClient } from "../generated/prisma/client";

/**
 * Responsible for data
 * 1. Getting
 * 2. Storing
 * 3. Deleting
 */

export const TasksRepository = (client: PrismaClient) => ({
  findAll: async () => {
    const data = await client.task.findMany();
    return data;
  },
  createTask: async (data: any) => {
    console.log(
      "=====================inside of repository===================",
      data,
    );

    const newTask = await client.task.create({
      data: data,
    });

    console.log("New task created in DB");

    return newTask;
  },
});
