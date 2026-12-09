import type { FieldType } from '@kitameraki/shared';
import { formatDate, formatDateTime } from './date';

export const formatCustomValue = (val: unknown, type: FieldType): string => {
  if (val === undefined || val === null || val === '') {
    return '-';
  }

  const str = String(val);

  if (type === 'date') {
    return formatDate(str);
  }

  if (type === 'datetime') {
    return formatDateTime(str);
  }

  return str;
};
