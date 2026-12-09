import { Badge } from '@fluentui/react-components';
import type { TaskStatus } from '@kitameraki/shared';
import { TASK_STATUS_METADATA } from '@/types';

interface StatusBadgeProps {
  status: TaskStatus;
  size?: 'small' | 'medium' | 'large';
}

export const StatusBadge = ({ status, size = 'medium' }: StatusBadgeProps) => {
  const meta = TASK_STATUS_METADATA[status] || {
    label: status,
    badgeColor: 'warning' as const,
  };

  return (
    <Badge
      appearance="tint"
      color={meta.badgeColor}
      size={size}
      shape="rounded"
    >
      {meta.label}
    </Badge>
  );
};
