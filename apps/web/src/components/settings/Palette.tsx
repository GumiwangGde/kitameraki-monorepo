import {
  makeStyles,
  tokens,
  Text,
} from '@fluentui/react-components';
import type { FieldType } from '@kitameraki/shared';
import { appTokens } from '@/styles';
import { PaletteItem } from './PaletteItem';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    backgroundColor: tokens.colorNeutralBackground1,
    padding: '20px 16px',
    borderRadius: appTokens.radii.card,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    boxShadow: appTokens.shadows.card,
    width: '260px',
    boxSizing: 'border-box',
    flexShrink: 0,
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    paddingBottom: '8px',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  subtitle: {
    color: tokens.colorNeutralForeground3,
  },
  itemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
});

const PALETTE_FIELD_TYPES: readonly FieldType[] = ['text', 'date', 'datetime', 'email'];

interface PaletteProps {
  onAddField: (type: FieldType) => void;
}

export const Palette = ({ onAddField }: PaletteProps) => {
  const styles = useStyles();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Text weight="semibold" size={400}>
          Komponen Form
        </Text>
        <Text size={200} className={styles.subtitle}>
          Drag ke canvas atau klik untuk menambahkan
        </Text>
      </div>

      <div className={styles.itemsList}>
        {PALETTE_FIELD_TYPES.map((type) => (
          <PaletteItem key={type} type={type} onAdd={onAddField} />
        ))}
      </div>
    </div>
  );
};
