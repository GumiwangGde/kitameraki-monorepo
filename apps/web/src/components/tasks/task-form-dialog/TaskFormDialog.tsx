import { useState } from 'react';
import {
  Dialog,
  DialogSurface,
  DialogTitle,
  DialogBody,
  DialogContent,
  DialogActions,
  Button,
  Input,
  Textarea,
  Dropdown,
  Option,
  Field,
  Spinner,
} from '@fluentui/react-components';
import type {
  Task,
  TaskPriority,
  TaskStatus,
  CreateTaskDTO,
  UpdateTaskDTO,
  FormFieldSetting,
} from '@/types';
import { TASK_PRIORITY_OPTIONS, TASK_STATUS_OPTIONS } from '@/types';
import { TaskFormSchema } from '@/validators/task.validator';
import { useTaskFormDialogStyles } from './TaskFormDialog.style';
import { CustomFieldSection } from './CustomFieldsSection';
import { AssigneeField } from './AssigneeField';

interface TaskFormDialogProps {
  isOpen: boolean;
  taskToEdit: Task | null;
  formSettings?: FormFieldSetting[];
  onClose: () => void;
  onSubmit: (dto: CreateTaskDTO | UpdateTaskDTO) => Promise<void>;
}

interface TaskFormContentProps {
  taskToEdit: Task | null;
  formSettings?: FormFieldSetting[];
  onClose: () => void;
  onSubmit: (dto: CreateTaskDTO | UpdateTaskDTO) => Promise<void>;
}

const TaskFormContent = ({
  taskToEdit,
  formSettings = [],
  onClose,
  onSubmit,
}: TaskFormContentProps) => {

  const styles = useTaskFormDialogStyles();

  const [formData, setFormData] = useState({
    title: taskToEdit?.title || '',
    description: taskToEdit?.description || '',
    status: (taskToEdit?.status || 'todo') as TaskStatus,
    priority: (taskToEdit?.priority || 'medium') as TaskPriority,
    dueDate: taskToEdit?.dueDate ? taskToEdit.dueDate.substring(0, 10) : '',
    tagsInput: taskToEdit?.tags ? taskToEdit.tags.join(', ') : '',
    assigneeId: taskToEdit?.assignee?.assigneeId ?? null,
    assigneeName: taskToEdit?.assignee?.assigneeName ?? null,
  });

  const [customFields, setCustomFields] = useState<Record<string, string>>(() => {
    if (taskToEdit?.customFields && typeof taskToEdit.customFields === 'object') {
      const initial: Record<string, string> = {};
      Object.entries(taskToEdit.customFields).forEach(([k, v]) => {
        initial[k] = v !== undefined && v !== null ? String(v) : '';
      });
      return initial;
    }
    return {};
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCustomFieldChange = (key: string, value: string) => {
    setCustomFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const zodResult = TaskFormSchema.safeParse({
      title: formData.title,
      description: formData.description,
      status: formData.status,
      priority: formData.priority,
      assignee: {
        assigneeId: formData.assigneeId,
        assigneeName: formData.assigneeName
      }
    });

    const validationErrors: Record<string, string> = {};

    if (!zodResult.success) {
      zodResult.error.issues.forEach((issue) => {
        const fieldName = issue.path[0] as string;
        if (!validationErrors[fieldName]) {
          validationErrors[fieldName] = issue.message;
        }
      });
    }

    if (formSettings && formSettings.length > 0) {
      for (const field of formSettings) {
        const val = (customFields[field.key] || '').trim();
        if (field.required && !val) {
          validationErrors[field.key] = `${field.label} wajib diisi.`;
        }
        if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          validationErrors[field.key] = 'Format email tidak valid.';
        }
      }
    }

    if (!zodResult.success || Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const parsedTags = formData.tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const cleanedCustomFields: Record<string, unknown> = {};
      Object.entries(customFields).forEach(([k, v]) => {
        if (v !== '') {
          cleanedCustomFields[k] = v;
        }
      });

      const payload: CreateTaskDTO | UpdateTaskDTO = {
        title: zodResult.data.title,
        description: zodResult.data.description,
        status: zodResult.data.status,
        priority: zodResult.data.priority,
        dueDate: formData.dueDate ? new Date(formData.dueDate).toISOString() : undefined,
        tags: parsedTags.length > 0 ? parsedTags : [],
        organizationId: taskToEdit?.organizationId || '',
        customFields: Object.keys(cleanedCustomFields).length > 0 ? cleanedCustomFields : undefined,
        assignee: {
          assigneeId: formData.assigneeId,
          assigneeName: formData.assigneeName,
        },
      };

      await onSubmit(payload);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DialogSurface className={styles.surface}>
      <form onSubmit={handleSubmit}>
        <DialogTitle className={styles.title}>
          {taskToEdit ? 'Edit Tugas' : 'Tambah Tugas Baru'}
        </DialogTitle>

        <DialogBody>
          <DialogContent className={styles.form}>
            <Field
              className={styles.field}
              label="Judul Tugas"
              required
              validationState={errors.title ? 'error' : 'none'}
              validationMessage={errors.title || undefined}
            >
              <Input
                className={styles.input}
                value={formData.title}
                placeholder="Contoh: Implementasi Otentikasi Azure"
                onChange={(_, data) => handleFieldChange('title', data.value)}
                autoFocus
              />
            </Field>

            <Field
              className={styles.field}
              label="Deskripsi (Opsional)"
              validationState={errors.description ? 'error' : 'none'}
              validationMessage={errors.description || undefined}
            >
              <Textarea
                className={styles.textarea}
                value={formData.description}
                placeholder="Tuliskan detail pekerjaan atau catatan..."
                rows={3}
                onChange={(_, data) => handleFieldChange('description', data.value)}
              />
            </Field>

            <div className={styles.row}>
              <Field label="Status" className={styles.rowField}>
                <Dropdown
                  className={styles.dropdown}
                  value={TASK_STATUS_OPTIONS.find((s) => s.value === formData.status)?.label}
                  selectedOptions={[formData.status]}
                  onOptionSelect={(_, data) => handleFieldChange('status', data.optionValue as TaskStatus)}
                >
                  {TASK_STATUS_OPTIONS.map((opt) => (
                    <Option key={opt.value} value={opt.value}>
                      {opt.label}
                    </Option>
                  ))}
                </Dropdown>
              </Field>

              <Field label="Prioritas" className={styles.rowField}>
                <Dropdown
                  className={styles.dropdown}
                  value={TASK_PRIORITY_OPTIONS.find((p) => p.value === formData.priority)?.label}
                  selectedOptions={[formData.priority]}
                  onOptionSelect={(_, data) => handleFieldChange('priority', data.optionValue as TaskPriority)}
                >
                  {TASK_PRIORITY_OPTIONS.map((opt) => (
                    <Option key={opt.value} value={opt.value}>
                      {opt.label}
                    </Option>
                  ))}
                </Dropdown>
              </Field>
            </div>

            <div className={styles.row}>
              <Field label="Tenggat Waktu" className={styles.rowField}>
                <Input
                  className={styles.input}
                  type="date"
                  value={formData.dueDate}
                  onChange={(_, data) => handleFieldChange('dueDate', data.value)}
                />
              </Field>

              <Field label="Tags (Pisahkan koma)" className={styles.rowField}>
                <Input
                  className={styles.input}
                  value={formData.tagsInput}
                  placeholder="backend, database, azure"
                  onChange={(_, data) => handleFieldChange('tagsInput', data.value)}
                />
              </Field>

              <AssigneeField
                assigneeId={formData.assigneeId}
                assigneeName={formData.assigneeName}
                onChange={(assigneeId, assigneeName) =>
                  setFormData((prev) => ({ ...prev, assigneeId, assigneeName }))
                }
              />
            </div>

            {<CustomFieldSection
              formSettings={formSettings}
              customFields={customFields}
              errors={errors}
              onChange={handleCustomFieldChange}
            />}
          </DialogContent>

          <DialogActions className={styles.actions}>
            <Button
              className={styles.cancelButton}
              onClick={onClose}
              disabled={isSubmitting}
            >
              Batal
            </Button>
            <Button
              className={styles.submitButton}
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Spinner size="tiny" label="Menyimpan..." />
              ) : taskToEdit ? (
                'Perbarui Tugas'
              ) : (
                'Buat Tugas'
              )}
            </Button>
          </DialogActions>
        </DialogBody>
      </form>
    </DialogSurface >
  );
};

export const TaskFormDialog = ({
  isOpen,
  taskToEdit,
  formSettings,
  onClose,
  onSubmit,
}: TaskFormDialogProps) => {
  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(_, data) => !data.open && onClose()}>
      <TaskFormContent
        key={taskToEdit?.id ?? 'new-task'}
        taskToEdit={taskToEdit}
        formSettings={formSettings}
        onClose={onClose}
        onSubmit={onSubmit}
      />
    </Dialog>
  );
};
