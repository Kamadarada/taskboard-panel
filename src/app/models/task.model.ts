export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH';
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

export interface ITask {
  id: string;
  name: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  projectId: string;
  createdAt: Date;
  updatedAt: Date;
}


export interface ICreateTaskRequest {
  name: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  projectId: string;
}