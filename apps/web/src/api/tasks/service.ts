import { apiClient, DEFAULT_ORG_ID } from '../common/';
import type {
  ApiResponse,
  CreateTaskDTO,
  PaginatedTasksDTO,
  Task,
  TaskQueryParams,
  UpdateTaskDTO,
} from '@/types/task';

export const taskApi = {
  async getTasks(
    params?: Partial<TaskQueryParams>,
    signal?: AbortSignal
  ): Promise<PaginatedTasksDTO> {
    const cleanParams: Record<string, string | number> = {
      organizationId: params?.organizationId || DEFAULT_ORG_ID,
    };

    if (params?.search && params.search.trim() !== '') {
      cleanParams.search = params.search.trim();
    }
    if (params?.status) {
      cleanParams.status = params.status;
    }
    if (params?.priority) {
      cleanParams.priority = params.priority;
    }
    if (params?.dueDate) {
      cleanParams.dueDate = params.dueDate;
    }
    if (params?.tags && params.tags.length > 0) {
      cleanParams.tags = params.tags;
    }
    if (params?.assignee?.assigneeName) {
      cleanParams.assigneeName = params.assignee.assigneeName;
    }
    if (params?.sortBy) {
      cleanParams.sortBy = params.sortBy;
    }
    if (params?.sortOrder) {
      cleanParams.sortOrder = params.sortOrder;
    }
    if (params?.page !== undefined) {
      cleanParams.page = params.page;
    }
    if (params?.pageSize !== undefined) {
      cleanParams.pageSize = params.pageSize;
    }

    const response = await apiClient.get<ApiResponse<PaginatedTasksDTO>>(`/tasks`, {
      params: cleanParams,
      signal,
    });
    return response.data.data;
  },

  async getTask(id: string, organizationId: string = DEFAULT_ORG_ID): Promise<Task> {
    const response = await apiClient.get<ApiResponse<Task>>(`/tasks/${id}`, {
      params: { id, organizationId },
    });
    return response.data.data;
  },

  async createTask(dto: CreateTaskDTO): Promise<Task> {
    const payload: CreateTaskDTO = {
      ...dto,
      organizationId: dto.organizationId || DEFAULT_ORG_ID,
    };
    const response = await apiClient.post<ApiResponse<Task>>(`/tasks`, payload);
    return response.data.data;
  },

  async updateTask(
    id: string,
    dto: UpdateTaskDTO,
    organizationId: string = DEFAULT_ORG_ID
  ): Promise<Task> {
    const response = await apiClient.patch<ApiResponse<Task>>(`/tasks/${id}`, dto, {
      params: { id, organizationId },
    });
    return response.data.data;
  },

  async deleteTask(id: string, organizationId: string = DEFAULT_ORG_ID): Promise<void> {
    await apiClient.delete<ApiResponse<{ message: string }>>(`/tasks/${id}`, {
      params: { id, organizationId },
    });
  },

  async bulkDeleteTasks(
    ids: string[],
    organizationId: string = DEFAULT_ORG_ID
  ): Promise<{ deletedCount: number; deletedIds: string[]; failedIds: string[] }> {
    const response = await apiClient.delete<
      ApiResponse<{ deletedCount: number; deletedIds: string[]; failedIds: string[] }>
    >(`/tasks`, {
      params: { organizationId },
      data: ids,
    });
    return response.data.data;
  },

  async checkHealth(): Promise<{ status: string; database?: string }> {
    const response = await apiClient.get<ApiResponse<{ status: string; database?: string }>>(
      '/HealthCheck'
    );
    return response.data.data;
  },
};