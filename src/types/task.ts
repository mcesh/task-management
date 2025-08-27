export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: string | null;
  creatorId: string;
  createdAt: string;
  updatedAt: string;
  assignee?: {
    id: string;
    username: string;
    email: string;
  };
  creator?: {
    id: string;
    username: string;
    email: string;
  };
}

export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface CreateTaskData {
  title: string;
  description: string;
  priority: TaskPriority;
  assigneeId?: string;
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  assigneeId?: string;
}

export interface TaskFilters {
  status?: TaskStatus;
  assigneeId?: string;
  search?: string;
}