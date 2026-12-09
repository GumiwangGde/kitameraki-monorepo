import {
  makeStyles,
  tokens,
  Text,
  Button,
} from '@fluentui/react-components';
import {
  TextFont20Regular,
  CalendarLtr20Regular,
  Clock20Regular,
  Mail20Regular,
  Add20Regular,
} from '@fluentui/react-icons';
import { useDraggable } from '@dnd-kit/core';
import type { FieldType } from '@kitameraki/shared';
import { FIELD_TYPE_METADATA } from '@/types';
import { appTokens } from '@/styles';

const useStyles = makeStyles({
  paletteCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 12px',
    borderRadius: appTokens.radii.control,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    backgroundColor: tokens.colorNeutralBackground2,
    cursor: 'grab',
    userSelect: 'none',
    transition: appTokens.transitions.normal,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      border: `1px solid ${appTokens.colors.brand}`,
      boxShadow: appTokens.shadows.card,
    },
    ':active': {
      cursor: 'grabbing',
    },
  },
  dragging: {
    opacity: 0.4,
    border: `1px solid ${appTokens.colors.brand}`,
  },
  cardLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  iconBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: appTokens.radii.control,
    backgroundColor: tokens.colorBrandBackground2,
    color: tokens.colorBrandForeground1,
  },
  cardInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  cardDesc: {
    color: tokens.colorNeutralForeground4,
  },
});

interface PaletteItemProps {
  type: FieldType;
  onAdd: (type: FieldType) => void;
}

export const PaletteItem = ({ type, onAdd }: PaletteItemProps) => {
  const styles = useStyles();
  const meta = FIELD_TYPE_METADATA[type];

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: {
      type,
      fromPalette: true,
    },
  });

  const getIcon = () => {
    switch (type) {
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
      {...attributes}
      {...listeners}
      className={`${styles.paletteCard} ${isDragging ? styles.dragging : ''}`}
      onClick={() => onAdd(type)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onAdd(type);
        }
      }}
    >
      <div className={styles.cardLeft}>
        <div className={styles.iconBox}>{getIcon()}</div>
        <div className={styles.cardInfo}>
          <Text weight="semibold" size={300}>
            {meta.label}
          </Text>
          <Text size={100} className={styles.cardDesc}>
            {meta.description}
          </Text>
        </div>
      </div>
      <Button
        appearance="subtle"
        icon={<Add20Regular />}
        size="small"
        aria-label={`Tambah ${meta.label}`}
        onClick={(e) => {
          e.stopPropagation();
          onAdd(type);
        }}
      />
    </div>
  );
};
