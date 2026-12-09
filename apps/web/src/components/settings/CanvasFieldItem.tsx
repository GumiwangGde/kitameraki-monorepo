import {
  makeStyles,
  tokens,
  Text,
  Badge,
  Button,
} from '@fluentui/react-components';
import {
  ReOrderDotsVertical20Regular,
  Delete20Regular,
  TextFont20Regular,
  CalendarLtr20Regular,
  Clock20Regular,
  Mail20Regular,
} from '@fluentui/react-icons';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { FormFieldSetting } from '@kitameraki/shared';
import { FIELD_TYPE_METADATA } from '@/types';
import { appTokens } from '@/styles';

const useStyles = makeStyles({
  card: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 14px',
    borderRadius: appTokens.radii.control,
    border: `1.5px solid ${tokens.colorNeutralStroke2}`,
    backgroundColor: tokens.colorNeutralBackground1,
    cursor: 'pointer',
    transition: appTokens.transitions.normal,
    ':hover': {
      border: `1.5px solid ${appTokens.colors.brand}`,
      boxShadow: appTokens.shadows.card,
    },
  },
  cardSelected: {
    border: `1.5px solid ${appTokens.colors.brand}`,
    backgroundColor: tokens.colorBrandBackground2,
    boxShadow: appTokens.shadows.card,
  },
  leftGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexGrow: 1,
  },
  dragHandle: {
    cursor: 'grab',
    color: tokens.colorNeutralForeground4,
    display: 'flex',
    alignItems: 'center',
    ':active': {
      cursor: 'grabbing',
    },
  },
  iconBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '28px',
    height: '28px',
    borderRadius: appTokens.radii.control,
    backgroundColor: tokens.colorNeutralBackground3,
    color: tokens.colorBrandForeground1,
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  badges: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginTop: '2px',
  },
  rightGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  deleteButton: {
    color: tokens.colorNeutralForeground3,
    borderRadius: appTokens.radii.control,
    transition: appTokens.transitions.fast,
    ':hover': {
      backgroundColor: appTokens.colors.dangerLight,
      color: appTokens.colors.danger,
    },
  },
});

interface CanvasFieldItemProps {
  field: FormFieldSetting;
  isSelected: boolean;
  onSelect: (fieldId: string) => void;
  onDelete: (fieldId: string) => void;
}

export const CanvasFieldItem = ({
  field,
  isSelected,
  onSelect,
  onDelete,
}: CanvasFieldItemProps) => {
  const styles = useStyles();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: field.id,
    data: {
      field,
      fromPalette: false,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 99 : undefined,
  };

  const getIcon = () => {
    switch (field.type) {
      case 'text':
        return <TextFont20Regular />;
      case 'date':
        return <CalendarLtr20Regular />;
      case 'datetime':
        return <Clock20Regular />;
      case 'email':
        return <Mail20Regular />;
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${styles.card} ${isSelected ? styles.cardSelected : ''}`}
      onClick={() => onSelect(field.id)}
    >
      <div className={styles.leftGroup}>
        <div
          {...attributes}
          {...listeners}
          className={styles.dragHandle}
          onClick={(e) => e.stopPropagation()}
        >
          <ReOrderDotsVertical20Regular />
        </div>

        <div className={styles.iconBox}>{getIcon()}</div>

        <div className={styles.info}>
          <Text weight="semibold" size={300}>
            {field.label}
          </Text>
          <div className={styles.badges}>
            <Badge appearance="tint" color="subtle" size="small">
              {FIELD_TYPE_METADATA[field.type]?.label || field.type}
            </Badge>
            {field.required && (
              <Badge appearance="filled" color="danger" size="small">
                Wajib
              </Badge>
            )}
            <Badge appearance="outline" color="subtle" size="small">
              Baris {field.row + 1} &bull; Kolom {field.column}
            </Badge>
          </div>
        </div>
      </div>

      <div className={styles.rightGroup}>
        <Button
          appearance="subtle"
          icon={<Delete20Regular />}
          size="small"
          className={styles.deleteButton}
          onClick={(e) => {
            e.stopPropagation();
            onDelete(field.id);
          }}
          aria-label={`Hapus ${field.label}`}
        />
      </div>
    </div>
  );
};
