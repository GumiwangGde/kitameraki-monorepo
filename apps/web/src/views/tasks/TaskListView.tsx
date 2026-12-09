
import { useCallback, useState } from 'react';

import { ConfirmDeleteDialog, Pagination, TaskFilters, TaskFormDialog, TaskTable } from '@/components';
import { useTasks } from '@/api/tasks';
import { useFormSettings } from '@/api/forms';

import type {
  CreateTaskDTO,
  Task,
  TaskPriority,
  TaskSortField,
  TaskSortOrder,
  TaskStatus,
  UpdateTaskDTO,
} from '@/types';

import { useTaskListViewStyles } from './TaskListView.style';

interface TaskListViewProps {
  isCreateTaskOpen?: boolean;
  onCloseCreateTask?: () => void;
}

const INITIAL_FILTERS = {
  page: 1,
  pageSize: 10,
  search: '',
  status: undefined as TaskStatus | undefined,
  priority: undefined as TaskPriority | undefined,
  dueDate: undefined as string | undefined,
  tags: undefined as string | undefined,
  assignee: {
    assigneeId: undefined as string | undefined,
    assigneeName: undefined as string | undefined
  },
  sortBy: 'createdAt' as TaskSortField,
  sortOrder: 'desc' as TaskSortOrder,
}

export const TaskListView = ({
  isCreateTaskOpen = false,
  onCloseCreateTask,
}: TaskListViewProps) => {
  const styles = useTaskListViewStyles();

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const {
    tasks,
    total,
    totalPages,
    isLoading,
    errorMessage,
    refetch,
    updateStatus,
    saveTask,
    deleteTask,
  } = useTasks(filters);

  const { formSettings } = useFormSettings()
   const isModalOpen = isFormOpen || isCreateTaskOpen;

  const handleColumnFilterChange = useCallback((key: string, value?: string) => {
    setFilters((prev) => {
      const next = { ...prev, page: 1 };
      if (key === 'title') next.search = value || '';
      if (key === 'status') next.status = (value as TaskStatus) || undefined;
      if (key === 'priority') next.priority = (value as TaskPriority) || undefined;
      if (key === 'dueDate') next.dueDate = value || undefined;
      if (key === 'tags') next.tags = value || undefined;
      if (key === 'assignee') next.assignee = { ...prev.assignee, assigneeName: value || undefined };
      return next;
    });
  }, []);

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    updateStatus({ taskId, newStatus });
  };

  const handleResetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  const handleRetry = useCallback(() => {
    refetch();
  }, [refetch]);

  const handleOpenCreateModal = useCallback(() => {
    setTaskToEdit(null);
    setIsFormOpen(true);
  }, []);

  const handleOpenEditModal = useCallback((task: Task) => {
    setTaskToEdit(task);
    setIsFormOpen(true);
  }, []);

  const handleOpenDeleteModal = useCallback((task: Task) => {
    setTaskToDelete(task);
    setIsDeleteOpen(true);
  }, []);

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setTaskToEdit(null);
    if (onCloseCreateTask) {
      onCloseCreateTask();
    }
  };

  const handleSaveTask = async (dto: CreateTaskDTO | UpdateTaskDTO) => {
    await saveTask({ dto, taskToEdit })
  };

  const handleDeleteConfirm = async () => {
    if (!taskToDelete) return;
    await deleteTask(taskToDelete.id);
    if (tasks.length === 1 && filters.page > 1) {
      setFilters((prev) => ({ ...prev, page: prev.page - 1 }));
    }
  };

  const hasActiveFilters = Boolean(
    filters.search ||
      filters.status ||
      filters.priority ||
      filters.dueDate ||
      filters.tags ||
      filters.sortBy !== 'createdAt' ||
      filters.sortOrder !== 'desc'
  );

  return (
    <div className={styles.container}>
      <main className={styles.content}>
        <TaskFilters
          onAddNewTask={handleOpenCreateModal}
        />

        <TaskTable
          tasks={tasks}
          formSettings={formSettings}
          columnFilters={{
            title: filters.search,
            status: filters.status || '',
            priority: filters.priority || '',
            dueDate: filters.dueDate || '',
            tags: filters.tags || '',
          }}
          onColumnFilterChange={handleColumnFilterChange}
          isLoading={isLoading}
          errorMessage={errorMessage}
          hasActiveFilters={hasActiveFilters}
          onRetry={handleRetry}
          onResetFilters={handleResetFilters}
          onAddNewTask={handleOpenCreateModal}
          onStatusChange={handleStatusChange}
          onEditTask={handleOpenEditModal}
          onDeleteTask={handleOpenDeleteModal}
        />

        {!errorMessage && total > 0 && (
          <Pagination
            page={filters.page}
            pageSize={filters.pageSize}
            total={total}
            totalPages={totalPages}
            onPageChange={(newPage) => setFilters((prev) => ({ ...prev, page: newPage }))}
            onPageSizeChange={(newSize) => setFilters((prev) => ({ ...prev, pageSize: newSize, page: 1 }))}
          />
        )}
      </main>

      <TaskFormDialog
        isOpen={isModalOpen}
        taskToEdit={taskToEdit}
        formSettings={formSettings}
        onClose={handleCloseForm}
        onSubmit={handleSaveTask}
      />

      <ConfirmDeleteDialog
        isOpen={isDeleteOpen}
        task={taskToDelete}
        onClose={() => {
          setIsDeleteOpen(false);
          setTaskToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};
