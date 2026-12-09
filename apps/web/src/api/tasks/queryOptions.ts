import type { TaskQueryParams } from "@kitameraki/shared";
import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { taskApi } from "./service";

export const taskKeys = {
    all: ['tasks'] as const,
    lists: () => [...taskKeys.all, 'list'] as const,
    list: (params: Partial<TaskQueryParams>) => [...taskKeys.lists(), params] as const,
}

export const taskListOptions = (params: Partial<TaskQueryParams>) => {
    return queryOptions({
        queryKey: taskKeys.list(params),
        queryFn: ({ signal }) => taskApi.getTasks(params, signal),
        placeholderData: keepPreviousData,
        staleTime: 5 * 1000,
    });
}