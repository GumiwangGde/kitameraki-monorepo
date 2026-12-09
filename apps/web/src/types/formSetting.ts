export type FieldType = 'text' | 'date' | 'datetime' | 'email';

export interface FormFieldSetting {
  id: string;
  key: string;
  label: string;
  type: FieldType;
  row: number;
  column: 1 | 2;
  required?: boolean;
}

export interface FormSetting {
  id?: string;
  organizationId: string;
  fields: FormFieldSetting[];
  updatedAt?: string;
}

export interface SaveFormSettingsDTO {
  organizationId: string;
  fields: FormFieldSetting[];
}

export interface FieldTypeMeta {
  label: string;
  description: string;
  defaultLabel: string;
}

export const FIELD_TYPE_OPTIONS: readonly { value: FieldType; label: string }[] = [
  { value: 'text', label: 'Text' },
  { value: 'date', label: 'Date' },
  { value: 'datetime', label: 'Date and Time' },
  { value: 'email', label: 'Email' },
];

export const FIELD_TYPE_METADATA: Record<FieldType, FieldTypeMeta> = {
  text: {
    label: 'Text',
    description: 'Input teks baris tunggal',
    defaultLabel: 'Teks Baru',
  },
  date: {
    label: 'Date',
    description: 'Pemilih tanggal',
    defaultLabel: 'Tanggal Baru',
  },
  datetime: {
    label: 'Date and Time',
    description: 'Pemilih tanggal dan waktu',
    defaultLabel: 'Tanggal & Waktu Baru',
  },
  email: {
    label: 'Email',
    description: 'Input alamat surel',
    defaultLabel: 'Email Baru',
  },
};

export const slugifyFieldKey = (label: string): string => {
  const slug = label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return slug || `field_${Date.now().toString(36)}`;
};
