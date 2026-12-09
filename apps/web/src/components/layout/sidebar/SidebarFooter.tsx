import { Text, Button, Badge, Tooltip, mergeClasses, Avatar } from '@fluentui/react-components';
import { ChevronRight20Regular } from '@fluentui/react-icons';
import { useSidebarStyles } from './sidebar.styles';
import { useUserProfile } from '@/hooks';

interface SidebarFooterProps {
  isCollapsed: boolean;
  onToggleCollapse?: () => void;
}

export const SidebarFooter = ({
  isCollapsed,
  onToggleCollapse,
}: SidebarFooterProps) => {
  const styles = useSidebarStyles();
  const { fullName, tenantId, photoUrl } = useUserProfile();

  const renderAvatar = (size: 24 | 28 = 24) => (
    <Avatar
      name={fullName}
      image={photoUrl ? { src: photoUrl } : undefined}
      size={size}
    />
  )

  return (
    <div
      className={mergeClasses(
        styles.footerSection,
        isCollapsed && styles.footerSectionCollapsed
      )}
    >
      {isCollapsed ? (
        <>
          <Tooltip
            content={`${fullName || 'Pengguna'}`}
            relationship="label"
            positioning="after"
          >
            <div className={styles.orgCollapsedIcon}>
              {renderAvatar(24)}
            </div>
          </Tooltip>
          <Tooltip content="Buka Sidebar" relationship="label" positioning="after">
            <Button
              appearance="subtle"
              icon={<ChevronRight20Regular />}
              onClick={onToggleCollapse}
              className={styles.collapseToggleDesktop}
              aria-label="Buka Sidebar"
            />
          </Tooltip>
        </>
      ) : (
        <div className={styles.orgInfo}>
          <div className={styles.orgLeft}>
            {renderAvatar(28)}
            <Text size={200} weight="semibold">
              {fullName}
            </Text>
          </div>
          <Badge appearance="tint" color="brand" size="small">
            {tenantId.slice(0, 8)}
          </Badge>
        </div>
      )}
    </div>
  );
};
