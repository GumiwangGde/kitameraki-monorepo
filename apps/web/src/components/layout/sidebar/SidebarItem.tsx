import type { ReactNode } from 'react';
import { Tooltip, mergeClasses } from '@fluentui/react-components';
import { useSidebarStyles } from './sidebar.styles';

interface SidebarItemProps {
  label: string;
  icon: ReactNode;
  isActive?: boolean;
  isCollapsed: boolean;
  onClick: () => void;
}

export const SidebarItem = ({
  label,
  icon,
  isActive = false,
  isCollapsed,
  onClick,
}: SidebarItemProps) => {
  const styles = useSidebarStyles();

  const button = (
    <button
      type="button"
      className={mergeClasses(
        styles.navItem,
        isCollapsed && styles.navItemCollapsed,
        isActive && styles.navItemActive
      )}
      onClick={onClick}
      aria-label={label}
    >
      {icon}
      {!isCollapsed && <span>{label}</span>}
    </button>
  );

  if (isCollapsed) {
    return (
      <Tooltip content={label} relationship="label" positioning="after">
        {button}
      </Tooltip>
    );
  }

  return button;
};
