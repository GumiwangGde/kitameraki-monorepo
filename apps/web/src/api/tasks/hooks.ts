import type { CreateTaskDTO, Task, TaskQueryParams, TaskStatus, UpdateTaskDTO } from "@kitameraki/shared";
import { useMutation, useQuery, useQueryClient, type MutationFunctionContext } from "@tanstack/react-query";
import { useAppToast } from "@/hooks";
import { taskApi } from "@/api";
import { taskKeys, taskListOptions } from "./queryOptions";

export const useTasks = (params: Partial<TaskQueryParams>) => {
    const queryClient = useQueryClient();
    const { showSuccess, showError } = useAppToast();

    const tasksQuery = useQuery(taskListOptions(params));

    const updateStatusMutation = useMutation({
        mutationKey: ['status-change'],
        mutationFn: ({ taskId, newStatus }: { taskId: string, newStatus: TaskStatus }) =>
            taskApi.updateTask(taskId, { status: newStatus }),
        onMutate: async ({ taskId, newStatus }, context: MutationFunctionContext) => {
            await context.client.cancelQueries({ queryKey: taskKeys.list(params) });
            const previousTasks = context.client.getQueryData(taskListOptions(params).queryKey);
            context.client.setQueryData(taskListOptions(params).queryKey, (old) =>
                old ? {
                    ...old, items: old.items.map((task) =>
                        task.id === taskId ? { ...task, status: newStatus } : task,
                    )
                } : undefined
            );
            return { previousTasks }
        },
        onSettled: () => {
            return queryClient.invalidateQueries({ queryKey: taskKeys.lists() });
        },
        onSuccess: async (_data, variables) => {
            showSuccess('Status Berhasil Diubah', `Tugas diubah menjadi ${variables.newStatus}.`);
        },
        onError: (err, _data, onMutateResult) => {
            if (onMutateResult?.previousTasks) {
                queryClient.setQueryData(
                    taskKeys.list(params),
                    onMutateResult.previousTasks,
                );
            }
            const message = err instanceof Error ? err.message : 'Gagal memperbarui status tugas.';
            showError('Gagal Mengubah Status', message);
        }
    })

    const saveTaskMutation = useMutation({
        mutationKey: ['save-mutation'],
        mutationFn: ({ dto, taskToEdit }: { dto: CreateTaskDTO | UpdateTaskDTO, taskToEdit: Task | null }) => {
            if (taskToEdit) {
                return taskApi.updateTask(
                    taskToEdit.id,
                    dto as UpdateTaskDTO,
                    taskToEdit.organizationId,
                );
            }
            return taskApi.createTask(dto as CreateTaskDTO);
        },
        onSuccess: async (_data, variables) => {
            if (variables.taskToEdit) {
                showSuccess('Tugas Diperbarui', 'Perubahan tugas berhasil disimpan.');
            } else {
                showSuccess('Tugas Dibuat', 'Tugas baru berhasil ditambahkan.');
            }
            await queryClient.invalidateQueries({ queryKey: taskKeys.lists() });
        },
        onError: (err: unknown) => {
            const message = err instanceof Error ? err.message : 'Gagal menyimpan tugas.';
            showError('Gagal Menyimpan Tugas', message);
        }
    });

    const deleteTaskMutation = useMutation({
        mutationKey: ['delete-task'],
        mutationFn: (taskId: string) => taskApi.deleteTask(taskId),
        onSuccess: async () => {
            showSuccess('Tugas Dihapus', 'Tugas berhasil dihapus dari sistem.');
            await queryClient.invalidateQueries({ queryKey: taskKeys.lists() });
        },
        onError: (err: unknown) => {
            const message = err instanceof Error ? err.message : 'Gagal menghapus tugas.';
            showError('Gagal Menghapus Tugas', message);
        },
    })

    const { data, error } = tasksQuery

    return {
        tasks: data?.items ?? [],
        total: data?.total ?? 0,
        totalPages: data?.totalPages ?? 1,
        isLoading: tasksQuery.isPending,
        errorMessage:
            error instanceof Error
                ? error.message
                : error
                    ? 'Gagal memuat daftar tugas.'
                    : null,
        refetch: tasksQuery.refetch,
        updateStatus: updateStatusMutation.mutate,
        saveTask: saveTaskMutation.mutateAsync,
        deleteTask: deleteTaskMutation.mutateAsync,
    };
}