import {
  makeStyles,
  tokens,
  Text,
  Field,
  Input,
  Dropdown,
  Option,
  Checkbox,
  Button,
} from '@fluentui/react-components';
import { Delete20Regular, Dismiss20Regular } from '@fluentui/react-icons';
import type { FormFieldSetting, FieldType } from '@kitameraki/shared';
import { FIELD_TYPE_OPTIONS } from '@/types';
import { appTokens } from '@/styles';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    backgroundColor: tokens.colorNeutralBackground1,
    padding: '20px 18px',
    borderRadius: appTokens.radii.card,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    boxShadow: appTokens.shadows.card,
    width: '300px',
    boxSizing: 'border-box',
    flexShrink: 0,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: '8px',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 16px',
    textAlign: 'center',
    color: tokens.colorNeutralForeground4,
    gap: '8px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  input: {
    width: '100%',
    height: '36px',
    minHeight: '36px',
    borderRadius: appTokens.radii.control,
    backgroundColor: tokens.colorNeutralBackground1,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    transition: appTokens.transitions.normal,
    boxSizing: 'border-box',
    ':after': {
      display: 'none',
    },
    ':hover': {
      border: `1px solid ${tokens.colorNeutralStroke1}`,
    },
    ':focus-within': {
      border: `1px solid ${appTokens.colors.brand}`,
      boxShadow: appTokens.colors.brandFocus,
    },
  },
  dropdown: {
    width: '100%',
    height: '36px',
    minHeight: '36px',
    borderRadius: appTokens.radii.control,
    backgroundColor: tokens.colorNeutralBackground1,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    transition: appTokens.transitions.normal,
    boxSizing: 'border-box',
    ':after': {
      display: 'none',
    },
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      border: `1px solid ${tokens.colorNeutralStroke1}`,
    },
    ':focus-within': {
      border: `1px solid ${appTokens.colors.brand}`,
      boxShadow: appTokens.colors.brandFocus,
    },
  },
  deleteButton: {
    marginTop: '8px',
    borderRadius: appTokens.radii.control,
    color: appTokens.colors.danger,
    transition: appTokens.transitions.fast,
    ':hover': {
      backgroundColor: appTokens.colors.dangerLight,
      color: appTokens.colors.dangerHover,
    },
  },
});

interface PropertiesPanelProps {
  selectedField: FormFieldSetting | null;
  onUpdateField: (updated: FormFieldSetting) => void;
  onDeleteField: (fieldId: string) => void;
  onDeselect: () => void;
}

export const PropertiesPanel = ({
  selectedField,
  onUpdateField,
  onDeleteField,
  onDeselect,
}: PropertiesPanelProps) => {
  const styles = useStyles();

  if (!selectedField) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <Text weight="semibold" size={400}>
            Properties
          </Text>
        </div>
        <div className={styles.emptyState}>
          <Text size={300} weight="semibold">
            Tidak Ada Field Terpilih
          </Text>
          <Text size={200}>
            Klik salah satu field di canvas untuk mengatur properti, nama label, dan kolom.
          </Text>
        </div>
      </div>
    );
  }

  const handleLabelChange = (newLabel: string) => {
    onUpdateField({
      ...selectedField,
      label: newLabel,
    });
  };

  const handleTypeChange = (newType: FieldType) => {
    onUpdateField({
      ...selectedField,
      type: newType,
    });
  };

  const handleRowChange = (rowNumber: number) => {
    onUpdateField({
      ...selectedField,
      row: Math.max(0, rowNumber),
    });
  };

  const handleColumnChange = (column: 1 | 2) => {
    onUpdateField({
      ...selectedField,
      column,
    });
  };

  const handleRequiredChange = (checked: boolean) => {
    onUpdateField({
      ...selectedField,
      required: checked,
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Text weight="semibold" size={400}>
          Pengaturan Field
        </Text>
        <Button
          appearance="subtle"
          icon={<Dismiss20Regular />}
          size="small"
          onClick={onDeselect}
          aria-label="Tutup panel"
        />
      </div>

      <div className={styles.form}>
        <Field label="Label Field (Nama Ditampilkan)" required>
          <Input
            className={styles.input}
            value={selectedField.label}
            placeholder="Contoh: No. Handphone"
            onChange={(_, data) => handleLabelChange(data.value)}
          />
        </Field>

        <Field label="Tipe Field">
          <Dropdown
            className={styles.dropdown}
            value={
              FIELD_TYPE_OPTIONS.find((t) => t.value === selectedField.type)?.label
            }
            selectedOptions={[selectedField.type]}
            onOptionSelect={(_, data) =>
              handleTypeChange(data.optionValue as FieldType)
            }
          >
            {FIELD_TYPE_OPTIONS.map((opt) => (
              <Option key={opt.value} value={opt.value}>
                {opt.label}
              </Option>
            ))}
          </Dropdown>
        </Field>

        <Field label="Nomor Baris (Row)">
          <Input
            className={styles.input}
            type="number"
            min={1}
            value={String(selectedField.row + 1)}
            onChange={(_, data) =>
              handleRowChange(Math.max(0, (parseInt(data.value, 10) || 1) - 1))
            }
          />
        </Field>

        <Field label="Penempatan Kolom (Maksimal 2 Kolom)">
          <Dropdown
            className={styles.dropdown}
            value={`Kolom ${selectedField.column}`}
            selectedOptions={[String(selectedField.column)]}
            onOptionSelect={(_, data) =>
              handleColumnChange(Number(data.optionValue) as 1 | 2)
            }
          >
            <Option value="1">Kolom 1 (Kiri / Utama)</Option>
            <Option value="2">Kolom 2 (Kanan)</Option>
          </Dropdown>
        </Field>

        <Checkbox
          label="Wajib diisi (Required)"
          checked={Boolean(selectedField.required)}
          onChange={(_, data) => handleRequiredChange(Boolean(data.checked))}
        />

        <Button
          appearance="subtle"
          icon={<Delete20Regular />}
          className={styles.deleteButton}
          onClick={() => onDeleteField(selectedField.id)}
        >
          Hapus Field Ini
        </Button>
      </div>
    </div>
  );
};
