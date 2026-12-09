import { TASK_STATUS_OPTIONS } from "@/types";
import { Button, Dropdown, Input, Option, Popover, PopoverSurface, PopoverTrigger, Text, tokens } from "@fluentui/react-components";
import { Dismiss12Regular, Filter16Filled, Filter16Regular } from "@fluentui/react-icons";
import { useEffect, useState } from "react";

interface ColumnFilterProps {
  label: string;
  type: 'text' | 'email' | 'date' | 'datetime' | 'status' | 'priority';
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export const ColumnFilter = ({ label, type, value, onChange, onClear }: ColumnFilterProps) => {
  const [localValue, setLocalValue] = useState(value);
  const [prevValue, setPrevValue] = useState(value);
  const isActive = Boolean(value);
  
  if (value !== prevValue) {
    setPrevValue(value);
    setLocalValue(value);
  }

  useEffect(() => {
    if (type !== 'text' && type !== 'email') return;

    const timer = setTimeout(() => {
      if (localValue !== value) {
        onChange(localValue);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [localValue, value, type, onChange]);

  const handleClear = () => {
    setLocalValue('');
    onClear();
  };

  return (
    <Popover trapFocus withArrow>
      <PopoverTrigger disableButtonEnhancement>
        <Button
          appearance="subtle"
          size="small"
          icon={isActive ? <Filter16Filled /> : <Filter16Regular />}
          style={isActive ? { color: tokens.colorBrandForeground1 } : undefined}
          aria-label={`Filter kolom ${label}`}
          title={isActive ? `Filter aktif: "${value}"` : `Filter ${label}`}
        />
      </PopoverTrigger>
      <PopoverSurface style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '200px' }}>
        <Text weight="semibold" size={200}>
          Filter {label}
        </Text>

        {/* Tipe Status */}
        {type === 'status' && (
          <Dropdown
            placeholder="Pilih Status"
            value={value ? (TASK_STATUS_OPTIONS.find((s) => s.value === value)?.label || value) : 'Semua'}
            selectedOptions={[value]}
            onOptionSelect={(_, data) => onChange(data.optionValue || '')}
          >
            <Option value="">Semua Status</Option>
            {TASK_STATUS_OPTIONS.map((opt) => (
              <Option key={opt.value} value={opt.value}>
                {opt.label}
              </Option>
            ))}
          </Dropdown>
        )}

        {/* Tipe Prioritas */}
        {type === 'priority' && (
          <Dropdown
            placeholder="Pilih Prioritas"
            value={value ? (value.charAt(0).toUpperCase() + value.slice(1)) : 'Semua'}
            selectedOptions={[value]}
            onOptionSelect={(_, data) => onChange(data.optionValue || '')}
          >
            <Option value="">Semua Prioritas</Option>
            <Option value="low">Low</Option>
            <Option value="medium">Medium</Option>
            <Option value="high">High</Option>
          </Dropdown>
        )}

        {/* Tipe Tanggal */}
        {(type === 'date' || type === 'datetime') && (
          <Input
            type="date"
            value={value}
            onChange={(_, data) => onChange(data.value)}
          />
        )}

        {/* Tipe Teks */}
        {(type === 'text' || type === 'email') && (
          <Input
            type={type === 'email' ? 'email' : 'text'}
            placeholder={`Cari ${label}...`}
            value={localValue}
            onChange={(_, data) => setLocalValue(data.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onChange(localValue);
              }
            }}
          />
        )}

        {/* Tombol Reset jika filter sedang aktif */}
        {isActive && (
          <Button
            size="small"
            appearance="subtle"
            icon={<Dismiss12Regular />}
            onClick={handleClear}
            style={{ alignSelf: 'flex-end', color: tokens.colorStatusDangerForeground1 }}
          >
            Hapus Filter
          </Button>
        )}
      </PopoverSurface>
    </Popover>
  );
};