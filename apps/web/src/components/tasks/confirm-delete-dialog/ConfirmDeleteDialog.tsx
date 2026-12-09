import { useState } from 'react';
import {
  Dialog,
  DialogSurface,
  DialogTitle,
  DialogBody,
  DialogContent,
  DialogActions,
  Button,
  Text,
  Spinner,
} from '@fluentui/react-components';
import { Delete20Regular, Warning16Regular } from '@fluentui/react-icons';
import type { Task } from '@kitameraki/shared';
import { useConfirmDialogStyles } from './ConfirmDeleteDialog.style';

interface ConfirmDeleteDialogProps {
  isOpen: boolean;
  task: Task | null;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

export const ConfirmDeleteDialog = ({
  isOpen,
  task,
  onClose,
  onConfirm,
}: ConfirmDeleteDialogProps) => {
  const styles = useConfirmDialogStyles();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onConfirm();
      onClose();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(_, data) => !data.open && onClose()}>
      <DialogSurface className={styles.surface}>
        <div className={styles.header}>
          <div className={styles.iconBadge}>
            <Delete20Regular />
          </div>
          <DialogTitle className={styles.title}>Konfirmasi Hapus Tugas</DialogTitle>
        </div>
        <DialogBody>
          <DialogContent className={styles.content}>
            <Text className={styles.promptText}>
              Apakah Anda yakin ingin menghapus tugas berikut?
            </Text>
            {task && (
              <div className={styles.taskCard}>
                {task.title}
              </div>
            )}
            <div className={styles.warningBox}>
              <Warning16Regular className={styles.warningIcon} />
              <span>Tindakan ini permanen dan data akan dihapus</span>
            </div>
          </DialogContent>

          <DialogActions className={styles.actions}>
            <Button
              className={styles.cancelButton}
              onClick={onClose}
              disabled={isDeleting}
            >
              Batal
            </Button>
            <Button
              className={styles.deleteButton}
              icon={<Delete20Regular />}
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? <Spinner size="tiny" label="Menghapus..." /> : 'Hapus'}
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
};
