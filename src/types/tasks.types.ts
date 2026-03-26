export type ServiceType = {
  getAllTasks: () => Promise<any>;
  createNewTask: (data: any) => Promise<any>
};

export type RepositoryType = {
    findAll: () => Promise<any>,
    createTask: (task: any) => Promise<{ id: number; task: string; description: string; }>
}