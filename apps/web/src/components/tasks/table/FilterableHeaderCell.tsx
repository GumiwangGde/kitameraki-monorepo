import { TableHeaderCell } from '@fluentui/react-components';
import { ColumnFilter } from './TableColumnFilter';

interface FilterableHeaderCellProps {
    label: string;
    displayTitle?: string;
    type: 'text' | 'email' | 'date' | 'datetime' | 'status' | 'priority';
    value: string;
    className?: string;
    contentClassName?: string;
    onChange: (value: string) => void;
    onClear: () => void;
}

export const FilterableHeaderCell = ({
  label,
  displayTitle,
  type,
  value,
  className,
  contentClassName,
  onChange,
  onClear,
}: FilterableHeaderCellProps) => {
    return (
        <TableHeaderCell className={className}>
      <div className={contentClassName} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <span>{displayTitle || label}</span>
        <ColumnFilter
          label={label}
          type={type}
          value={value}
          onChange={onChange}
          onClear={onClear}
        />
      </div>
    </TableHeaderCell>
    );
}