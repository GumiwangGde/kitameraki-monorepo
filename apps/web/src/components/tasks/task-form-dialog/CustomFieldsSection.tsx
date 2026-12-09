import type { FormFieldSetting } from '@kitameraki/shared';
import { useTaskFormDialogStyles } from "./TaskFormDialog.style";
import { Input, Text, Field } from "@fluentui/react-components";

interface CustomFieldSectionProps {
    formSettings: FormFieldSetting[];
    customFields: Record<string, string>;
    errors: Record<string, string>;
    onChange: (key: string, value: string) => void;
}

export const CustomFieldSection = ({
    formSettings,
    customFields,
    errors,
    onChange,
}: CustomFieldSectionProps) => {
    const styles = useTaskFormDialogStyles();

    if (!formSettings || formSettings.length === 0) return null;

    const sorted = [...formSettings].sort((a, b) => {
        if (a.row !== b.row) return a.row - b.row;
        return a.column - b.column;
    });

    const rowMap = new Map<number, FormFieldSetting[]>();
    sorted.forEach((field) => {
        const list = rowMap.get(field.row) || [];
        list.push(field);
        rowMap.set(field.row, list);
    });

    const rowEntries = Array.from(rowMap.entries());

    const renderInputForField = (field: FormFieldSetting) => {
        const value = customFields[field.key] ?? '';
        switch (field.type) {
            case 'email':
                return (
                    <Input
                        className={styles.input}
                        type="email"
                        value={value}
                        placeholder="contoh@email.com"
                        onChange={(_, data) => onChange(field.key, data.value)}
                    />
                );
            case 'date':
                return (
                    <Input
                        className={styles.input}
                        type="date"
                        value={value}
                        onChange={(_, data) => onChange(field.key, data.value)}
                    />
                );
            case 'datetime':
                return (
                    <Input
                        className={styles.input}
                        type="datetime-local"
                        value={value}
                        onChange={(_, data) => onChange(field.key, data.value)}
                    />
                );
            case 'text':
            default:
                return (
                    <Input
                        className={styles.input}
                        value={value}
                        placeholder={`Masukkan ${field.label}...`}
                        onChange={(_, data) => onChange(field.key, data.value)}
                    />
                );
        }
    };

    return (
        <div className={styles.customFieldsSection}>
            <div className={styles.sectionHeader}>
                <Text weight="semibold" size={300} className={styles.sectionTitle}>
                    Informasi Tambahan (Custom Fields)
                </Text>
            </div>
            {rowEntries.map(([rowIndex, rowFields]) => (
                <div key={rowIndex} className={styles.row}>
                    {rowFields.map((field) => (
                        <Field
                            key={field.id}
                            className={styles.rowField}
                            label={field.label}
                            required={field.required}
                            validationState={errors[field.key] ? 'error' : 'none'}
                            validationMessage={errors[field.key] || undefined}
                        >
                            {renderInputForField(field)}
                        </Field>
                    ))}
                </div>
            ))}
        </div>
    )
};