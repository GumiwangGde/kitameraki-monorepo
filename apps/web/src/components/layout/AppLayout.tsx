import { useState, useEffect, type ReactNode } from 'react';
import { makeStyles, tokens, Button, Text, mergeClasses } from '@fluentui/react-components';
import {
  Navigation24Regular,
  TaskListSquareLtr20Regular,
  AddRegular,
} from '@fluentui/react-icons';
import { Sidebar, type NavigationTab } from './sidebar';

const useStyles = makeStyles({
  layout: {
    display: 'flex',
    height: '100vh',
    width: '100%',
    overflow: 'hidden',
    backgroundColor: tokens.colorNeutralBackground2,
    position: 'relative',
  },
  backdrop: {
    display: 'none',
    '@media (max-width: 768px)': {
      display: 'block',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      zIndex: 999,
    },
  },
  mobileHeader: {
    display: 'none',
    '@media (max-width: 768px)': {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '52px',
      padding: '0 12px',
      backgroundColor: tokens.colorNeutralBackground1,
      borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
      flexShrink: 0,
      zIndex: 50,
      boxSizing: 'border-box',
    },
  },
  mobileHeaderLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  mobileBrandIcon: {
    color: tokens.colorNeutralForeground1,
  },
  mainContainer: {
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    height: '100vh',
    minWidth: 0,
    marginLeft: '292px',
    width: 'calc(100% - 292px)',
    overflow: 'hidden',
    boxSizing: 'border-box',
    transition: 'margin-left 250ms cubic-bezier(0.2, 0, 0, 1), width 250ms cubic-bezier(0.2, 0, 0, 1)',
    '@media (max-width: 768px)': {
      marginLeft: 0,
      width: '100%',
    },
  },
  mainContainerCollapsed: {
    marginLeft: '104px',
    width: 'calc(100% - 104px)',
    '@media (max-width: 768px)': {
      marginLeft: 0,
      width: '100%',
    },
  },
  mainContent: {
    flexGrow: 1,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
  },
});

interface AppLayoutProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  onAddTask?: () => void;
  children: ReactNode;
}

export const AppLayout = ({
  activeTab,
  onTabChange,
  onAddTask,
  children,
}: AppLayoutProps) => {
  const styles = useStyles();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(() => {
    try {
      return localStorage.getItem('sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('sidebar_collapsed', String(next));
      } catch (e) {
        void e;
      }
      return next;
    });
  };

  const effectiveCollapsed = isMobileNavOpen ? false : isCollapsed;

  useEffect(() => {
    if (!isMobileNavOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileNavOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileNavOpen]);

  return (
    <div className={styles.layout}>
      {isMobileNavOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setIsMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}
      <Sidebar
        activeTab={activeTab}
        onTabChange={onTabChange}
        isCollapsed={effectiveCollapsed}
        onToggleCollapse={handleToggleCollapse}
        isMobileOpen={isMobileNavOpen}
        onMobileClose={() => setIsMobileNavOpen(false)}
      />
      <div
        className={mergeClasses(
          styles.mainContainer,
          effectiveCollapsed && styles.mainContainerCollapsed
        )}
      >
        <header className={styles.mobileHeader}>
          <div className={styles.mobileHeaderLeft}>
            <Button
              appearance="subtle"
              icon={<Navigation24Regular />}
              onClick={() => setIsMobileNavOpen(true)}
              aria-label="Buka menu navigasi"
            />
            <TaskListSquareLtr20Regular className={styles.mobileBrandIcon} />
            <Text weight="semibold" size={300}>
              Task Manager
            </Text>
          </div>
          {onAddTask && (
            <Button
              appearance="subtle"
              icon={<AddRegular />}
              onClick={onAddTask}
              aria-label="Buat Tugas Baru"
            />
          )}
        </header>
        <main className={styles.mainContent}>{children}</main>
      </div>
    </div>
  );
};
