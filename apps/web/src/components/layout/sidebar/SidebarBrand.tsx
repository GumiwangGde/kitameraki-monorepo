import { Text, Button, Tooltip, mergeClasses } from '@fluentui/react-components';
import {
  TaskListSquareLtr24Regular,
  ChevronLeft20Regular,
  Dismiss20Regular,
} from '@fluentui/react-icons';
import { useSidebarStyles } from './sidebar.styles';

interface SidebarBrandProps {
  isCollapsed: boolean;
  onToggleCollapse?: () => void;
  onMobileClose?: () => void;
}

export const SidebarBrand = ({
  isCollapsed,
  onToggleCollapse,
  onMobileClose,
}: SidebarBrandProps) => {
  const styles = useSidebarStyles();

  return (
    <div
      className={mergeClasses(
        styles.brandSection,
        isCollapsed && styles.brandSectionCollapsed
      )}
    >
      {isCollapsed ? (
        <Tooltip content="Buka Sidebar" relationship="label" positioning="after">
          <button
            type="button"
            className={styles.brandIconInteractive}
            onClick={onToggleCollapse}
            aria-label="Buka Sidebar"
          >
            <TaskListSquareLtr24Regular />
          </button>
        </Tooltip>
      ) : (
        <>
          <div className={styles.brandMain}>
            <div className={styles.brandIcon}>
              <TaskListSquareLtr24Regular />
            </div>
            <div className={styles.brandText}>
              <Text weight="bold" size={400} truncate wrap={false}>
                Task Manager
              </Text>
              <Text
                size={100}
                truncate
                wrap={false}
                className={styles.brandSubtitle}
              >
                Azure Cosmos & Functions v4
              </Text>
            </div>
          </div>
          <Tooltip content="Tutup Sidebar" relationship="label" positioning="after">
            <Button
              appearance="subtle"
              icon={<ChevronLeft20Regular />}
              className={styles.collapseToggleDesktop}
              onClick={onToggleCollapse}
              aria-label="Tutup Sidebar"
            />
          </Tooltip>
          <Button
            appearance="subtle"
            icon={<Dismiss20Regular />}
            className={styles.mobileCloseButton}
            onClick={onMobileClose}
            aria-label="Tutup menu navigasi"
          />
        </>
      )}
    </div>
  );
};
