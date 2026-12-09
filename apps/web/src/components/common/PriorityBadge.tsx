import { Badge } from '@fluentui/react-components';
import type { TaskPriority } from '@kitameraki/shared';
import { TASK_PRIORITY_METADATA } from '@/types';

interface PriorityBadgeProps {
  priority?: TaskPriority;
  size?: 'small' | 'medium' | 'large';
}

export const PriorityBadge = ({ priority, size = 'medium' }: PriorityBadgeProps) => {
  if (!priority) {
    return (
      <Badge appearance="outline" color="subtle" size={size} shape="rounded">
        -
      </Badge>
    );
  }

  const meta = TASK_PRIORITY_METADATA[priority] || {
    label: priority,
    badgeColor: 'informative' as const,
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
