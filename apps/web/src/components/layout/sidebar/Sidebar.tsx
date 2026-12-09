import { mergeClasses } from '@fluentui/react-components';
import {
  TaskListSquareLtr20Regular,
  Settings20Regular,
  SignOut20Regular,
  ContactCardGroup20Regular,
} from '@fluentui/react-icons';
import { useSidebarStyles } from './sidebar.styles';
import { SidebarBrand } from './SidebarBrand';
import { SidebarItem } from './SidebarItem';
import { SidebarFooter } from './SidebarFooter';
import { useMsal } from '@azure/msal-react';

export type NavigationTab = 'tasks' | 'settings' | 'users' | 'logout';

interface NavItemDef {
  readonly id: NavigationTab;
  readonly label: string;
  readonly icon: typeof TaskListSquareLtr20Regular;
}

const NAV_ITEMS: readonly NavItemDef[] = [
  { id: 'tasks', label: 'Daftar Tugas', icon: TaskListSquareLtr20Regular },
  { id: 'settings', label: 'Pengaturan Form', icon: Settings20Regular },
  { id: 'users', label: 'Users', icon: ContactCardGroup20Regular },
  { id: 'logout', label: 'Logout', icon: SignOut20Regular }
];

export interface SidebarProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

export const Sidebar = ({
  activeTab,
  onTabChange,
  isCollapsed = false,
  onToggleCollapse,
  isMobileOpen = false,
  onMobileClose,
}: SidebarProps) => {
  const styles = useSidebarStyles();
  const { instance } = useMsal();
 
  const handleTabClick = (tab: NavigationTab) => {
    if (tab == 'logout') {
      instance.logoutRedirect({
        postLogoutRedirectUri: window.location.origin,
      });
      return;
    }
    onTabChange(tab);
    onMobileClose?.();
  };

  return (
    <aside
      className={mergeClasses(
        styles.sidebar,
        isCollapsed && styles.sidebarCollapsed,
        isMobileOpen && styles.sidebarMobileOpen
      )}
    >
      <SidebarBrand
        isCollapsed={isCollapsed}
        onToggleCollapse={onToggleCollapse}
        onMobileClose={onMobileClose}
      />

      <nav
        className={mergeClasses(
          styles.navSection,
          isCollapsed && styles.navSectionCollapsed
        )}
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <SidebarItem
            key={id}
            label={label}
            icon={<Icon />}
            isActive={activeTab === id}
            isCollapsed={isCollapsed}
            onClick={() => handleTabClick(id)}
          />
        ))}
      </nav>

      <SidebarFooter
        isCollapsed={isCollapsed}
        onToggleCollapse={onToggleCollapse}
      />
    </aside>
  );
};
