export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'todo' | 'in-progress' | 'completed';

export interface TaskStatusMeta {
  label: string;
  badgeColor: 'warning' | 'brand' | 'success';
}

export interface TaskPriorityMeta {
  label: string;
  badgeColor: 'informative' | 'warning' | 'danger';
}

export const TASK_STATUS_METADATA: Record<TaskStatus, TaskStatusMeta> = {
  'todo': { label: 'To Do', badgeColor: 'warning' },
  'in-progress': { label: 'In Progress', badgeColor: 'brand' },
  'completed': { label: 'Completed', badgeColor: 'success' },
};

export const TASK_PRIORITY_METADATA: Record<TaskPriority, TaskPriorityMeta> = {
  'low': { label: 'Low', badgeColor: 'informative' },
  'medium': { label: 'Medium', badgeColor: 'warning' },
  'high': { label: 'High', badgeColor: 'danger' },
};

export const TASK_STATUS_OPTIONS: readonly { value: TaskStatus; label: string }[] = [
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

export const TASK_PRIORITY_OPTIONS: readonly { value: TaskPriority; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export interface Task {
  id: string;
  organizationId: string;
  title: string;
  description?: string;
  dueDate?: string;
  priority?: TaskPriority;
  status: TaskStatus;
  tags?: string[];
  assignee?: {
    assigneeId?: string | null;
    assigneeName?: string | null;
  },
  customFields?: Record<string, unknown>;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateTaskDTO {
  id?: string;
  organizationId: string;
  title: string;
  description?: string;
  dueDate?: string;
  priority?: TaskPriority;
  status?: TaskStatus;
  tags?: string[];
  assignee?: {
    assigneeId?: string | null;
    assigneeName?: string | null;
  },
  customFields?: Record<string, unknown>;
}

export type UpdateTaskDTO = Partial<Omit<Task, 'id' | 'organizationId'>>;

export type TaskSortField = 'title' | 'dueDate' | 'priority' | 'status' | 'createdAt';
export type TaskSortOrder = 'asc' | 'desc';

export interface TaskQueryParams {
  organizationId: string;
  search?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string;
  tags?: string;
  assignee?: {
    assigneeId?: string | null,
    assigneeName?: string | null,
  }
  sortBy?: TaskSortField;
  sortOrder?: TaskSortOrder;
  page?: number;
  pageSize?: number;
}

export interface PaginatedTasksDTO {
  items: Task[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: {
    code: string;
    message: string;
  };
}
