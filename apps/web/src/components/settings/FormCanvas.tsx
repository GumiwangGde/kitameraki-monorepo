import {
  makeStyles,
  tokens,
  Text,
  Button,
  Spinner,
} from '@fluentui/react-components';
import {
  Save20Regular,
  ArrowReset20Regular,
  Form24Regular,
  AddSquare24Regular,
} from '@fluentui/react-icons';
import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import type { FormFieldSetting } from '@kitameraki/shared';
import { appTokens } from '@/styles';
import { CanvasFieldItem } from './CanvasFieldItem';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: appTokens.radii.card,
    border: `1px solid ${tokens.colorNeutralStroke2}`,
    boxShadow: appTokens.shadows.card,
    minHeight: '480px',
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 20px',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    backgroundColor: tokens.colorNeutralBackground2,
    borderTopLeftRadius: appTokens.radii.card,
    borderTopRightRadius: appTokens.radii.card,
    flexWrap: 'wrap',
    rowGap: '8px',
  },
  toolbarActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  saveButton: {
    height: '36px',
    padding: '0 16px',
    backgroundColor: appTokens.colors.brand,
    color: '#ffffff',
    borderRadius: appTokens.radii.control,
    border: 'none',
    fontWeight: tokens.fontWeightSemibold,
    fontSize: tokens.fontSizeBase300,
    boxShadow: appTokens.shadows.brandButton,
    transition: appTokens.transitions.interactive,
    ':hover': {
      backgroundColor: appTokens.colors.brandHover,
      color: '#ffffff',
      boxShadow: appTokens.shadows.brandButtonHover,
    },
    ':active': {
      backgroundColor: appTokens.colors.brandPressed,
      color: '#ffffff',
      transform: 'scale(0.98)',
    },
  },
  resetButton: {
    height: '36px',
    borderRadius: appTokens.radii.control,
    transition: appTokens.transitions.normal,
  },
  canvasBody: {
    padding: '24px',
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    transition: appTokens.transitions.normal,
  },
  canvasBodyOver: {
    backgroundColor: tokens.colorBrandBackground2,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '14px',
  },
  emptyCanvas: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '64px 20px',
    textAlign: 'center',
    color: tokens.colorNeutralForeground4,
    gap: '12px',
    border: `2px dashed ${tokens.colorNeutralStroke3}`,
    borderRadius: appTokens.radii.card,
    backgroundColor: tokens.colorNeutralBackground2,
    transition: appTokens.transitions.normal,
  },
  emptyCanvasOver: {
    border: `2px dashed ${tokens.colorBrandStroke1}`,
    backgroundColor: tokens.colorBrandBackground2,
    color: tokens.colorBrandForeground1,
  },
  toolbarSubtitle: {
    color: tokens.colorNeutralForeground3,
  },
  emptyIconOver: {
    fontSize: '48px',
    color: tokens.colorBrandForeground1,
  },
  emptyTitleOver: {
    color: tokens.colorBrandForeground1,
  },
  emptyIcon: {
    fontSize: '48px',
  },
  emptyDesc: {
    maxWidth: '420px',
  },
});

interface FormCanvasProps {
  fields: FormFieldSetting[];
  selectedFieldId: string | null;
  isSaving: boolean;
  onSelectField: (id: string) => void;
  onDeleteField: (id: string) => void;
  onSave: () => void;
  onReset: () => void;
}

export const FormCanvas = ({
  fields,
  selectedFieldId,
  isSaving,
  onSelectField,
  onDeleteField,
  onSave,
  onReset,
}: FormCanvasProps) => {
  const styles = useStyles();

  const { setNodeRef, isOver } = useDroppable({
    id: 'form-canvas-droppable',
  });

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <div>
          <Text weight="semibold" size={400}>
            Canvas Formulir ({fields.length} Field)
          </Text>
          <Text
            size={200}
            block
            className={styles.toolbarSubtitle}
          >
            Mendukung hingga 2 kolom per baris. Drag dari panel kiri atau geser urutan di canvas.
          </Text>
        </div>

        <div className={styles.toolbarActions}>
          {fields.length > 0 && (
            <Button
              appearance="subtle"
              icon={<ArrowReset20Regular />}
              className={styles.resetButton}
              onClick={onReset}
              disabled={isSaving}
            >
              Reset
            </Button>
          )}

          <Button
            appearance="primary"
            icon={<Save20Regular />}
            className={styles.saveButton}
            onClick={onSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <Spinner size="tiny" label="Menyimpan..." />
            ) : (
              'Simpan Pengaturan Form'
            )}
          </Button>
        </div>
      </div>

      <div
        ref={setNodeRef}
        className={`${styles.canvasBody} ${isOver ? styles.canvasBodyOver : ''}`}
      >
        {fields.length === 0 ? (
          <div
            className={`${styles.emptyCanvas} ${
              isOver ? styles.emptyCanvasOver : ''
            }`}
          >
            {isOver ? (
              <>
                <AddSquare24Regular className={styles.emptyIconOver} />
                <Text size={400} weight="semibold" className={styles.emptyTitleOver}>
                  Lepaskan Komponen di Sini
                </Text>
                <Text size={300}>
                  Komponen akan otomatis ditambahkan ke formulir tugas.
                </Text>
              </>
            ) : (
              <>
                <Form24Regular className={styles.emptyIcon} />
                <Text size={400} weight="semibold">
                  Canvas Formulir Masih Kosong
                </Text>
                <Text size={300} className={styles.emptyDesc}>
                  Drag komponen dari panel kiri atau klik tombol + untuk menambahkan kolom baru ke formulir tugas Anda.
                </Text>
              </>
            )}
          </div>
        ) : (
          <SortableContext
            items={fields.map((f) => f.id)}
            strategy={rectSortingStrategy}
          >
            <div className={styles.grid}>
              {fields.map((field) => (
                <CanvasFieldItem
                  key={field.id}
                  field={field}
                  isSelected={selectedFieldId === field.id}
                  onSelect={onSelectField}
                  onDelete={onDeleteField}
                />
              ))}
            </div>
          </SortableContext>
        )}
      </div>
    </div>
  );
};
