export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'todo' | 'in-progress' | 'completed';

export interface TaskAssignee {
    Id?: string | null;
    Name?: string | null;
}

export interface Task {
    id: string;
    organizationId: string;
    title: string;
    description?: string;
    dueDate?: string;
    priority?: TaskPriority;
    status: TaskStatus;
    tags?: string[];
    customFields?: Record<string, unknown>;
    assignee?: TaskAssignee;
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
    assignee: TaskAssignee;
    customFields?: Record<string, unknown>;
}

export type UpdateTaskDTO = Partial<Omit<Task, 'id' | 'organizationId'>>;

export type TaskSortField = 'title' | 'dueDate' | 'priority' | 'status' | 'createdAt';
export type TaskSortOrder = 'asc' | 'desc';

export interface TaskQueryFilterDTO {
    organizationId: string;
    search?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: string;
    tags?: string;
    assigneeId?: string | null;
    assigneeName?: string | null;
    sortBy?: TaskSortField;
    sortOrder?: TaskSortOrder;
    page?: number;
    pageSize?: number;
}

export interface TaskQueryParams {
    organizationId: string;
    search?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: string;
    tags?: string;
    assignee?: TaskAssignee;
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