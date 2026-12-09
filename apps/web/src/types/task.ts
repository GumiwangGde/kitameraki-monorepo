import type { TaskPriority, TaskStatus } from '@kitameraki/shared'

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