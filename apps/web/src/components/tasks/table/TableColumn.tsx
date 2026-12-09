import {
    TableHeader,
    TableRow,
    TableHeaderCell,
    Button,
    Text,
    Menu,
    MenuTrigger,
    MenuPopover,
    MenuList,
    MenuItemCheckbox,
    MenuDivider,
    Tooltip,
    tokens,
} from '@fluentui/react-components';
import { Settings16Regular } from '@fluentui/react-icons';
import type { FormFieldSetting } from '@kitameraki/shared';
import { useTableColumnStyles } from './TableColumn.style';
import { FilterableHeaderCell } from './FilterableHeaderCell';

interface TableColumnProps {
    formSettings: FormFieldSetting[];
    visibleColumns: string[];
    onVisibleColumnsChange: (columns: string[]) => void;
    columnFilters: Record<string, string>;
    onColumnFilterChange?: (key: string, value?: string) => void;
    customFilters: Record<string, string>;
    onCustomFilterChange: (key: string, val: string) => void;
    onCustomFilterClear: (key: string) => void;
}

export const TableColumn = ({
    formSettings,
    visibleColumns,
    onVisibleColumnsChange,
    columnFilters,
    onColumnFilterChange,
    customFilters,
    onCustomFilterChange,
    onCustomFilterClear,
}: TableColumnProps) => {
    const isVisible = (key: string) => visibleColumns.includes(key);
    const styles = useTableColumnStyles()

    return (
        <TableHeader className={styles.tableHeader}>
            <TableRow>
                {/* Kolom Judul & Deskripsi */}
                <FilterableHeaderCell
                    label="Judul"
                    displayTitle="Judul &amp; Deskripsi"
                    type="text"
                    className={`${styles.tableHeaderCell} ${styles.thTitle}`}
                    value={columnFilters?.title || ''}
                    onChange={(val) => onColumnFilterChange?.('title', val)}
                    onClear={() => onColumnFilterChange?.('title', undefined)}
                />

                {/* Kolom Status */}
                {isVisible('status') && (
                    <FilterableHeaderCell
                        label="Status"
                        type="status"
                        className={`${styles.tableHeaderCell} ${styles.thStatus}`}
                        value={columnFilters?.status || ''}
                        onChange={(val) => onColumnFilterChange?.('status', val)}
                        onClear={() => onColumnFilterChange?.('status', undefined)}
                    />
                )}

                {/* Kolom Prioritas */}
                {isVisible('priority') && (
                    <FilterableHeaderCell
                        label="Prioritas"
                        type="priority"
                        className={`${styles.tableHeaderCell} ${styles.thPriority}`}
                        value={columnFilters?.priority || ''}
                        onChange={(val) => onColumnFilterChange?.('priority', val)}
                        onClear={() => onColumnFilterChange?.('priority', undefined)}
                    />
                )}

                {/* Kolom Tenggat Waktu */}
                {isVisible('dueDate') && (
                    <FilterableHeaderCell
                        label="Tenggat Waktu"
                        type="date"
                        className={`${styles.tableHeaderCell} ${styles.thDueDate}`}
                        value={columnFilters?.dueDate || ''}
                        onChange={(val) => onColumnFilterChange?.('dueDate', val)}
                        onClear={() => onColumnFilterChange?.('dueDate', undefined)}
                    />
                )}

                {/* Kolom Tags */}
                {isVisible('tags') && (
                    <FilterableHeaderCell
                        label="Tags"
                        type="text"
                        className={`${styles.tableHeaderCell} ${styles.thTags}`}
                        value={columnFilters?.tags || ''}
                        onChange={(val) => onColumnFilterChange?.('tags', val)}
                        onClear={() => onColumnFilterChange?.('tags', undefined)}
                    />
                )}

                {isVisible('assignee') && (
                    <FilterableHeaderCell
                        label="assignee"
                        type="text"
                        className={`${styles.tableHeaderCell} ${styles.thAssignee}`}
                        value={columnFilters?.assignee || ''}
                        onChange={(val) => onColumnFilterChange?.('assignee', val)}
                        onClear={() => onColumnFilterChange?.('assignee', undefined)}
                    />
                )}

                {/* Kolom Custom Fields Dinamis */}
                {formSettings
                    .filter((f) => isVisible(f.key))
                    .map((field) => (
                        <FilterableHeaderCell
                            key={field.id}
                            label={field.label}
                            type={field.type}
                            className={`${styles.tableHeaderCell} ${styles.thCustomField}`}
                            value={customFilters[field.key] || ''}
                            onChange={(val) => onCustomFilterChange(field.key, val)}
                            onClear={() => onCustomFilterClear(field.key)}
                        />
                    ))}

                {/* Kolom Aksi & Setting Kolom */}
                <TableHeaderCell className={`${styles.tableHeaderCell} ${styles.thActions}`}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                        <span>Aksi</span>
                        <Menu
                            checkedValues={{ columns: visibleColumns }}
                            onCheckedValueChange={(_, data) => onVisibleColumnsChange(data.checkedItems)}
                        >
                            <MenuTrigger disableButtonEnhancement>
                                <Tooltip content="Pengaturan Tampilan Kolom" relationship="label">
                                    <Button appearance="subtle" size="small" icon={<Settings16Regular />} aria-label="Atur kolom tabel" />
                                </Tooltip>
                            </MenuTrigger>
                            <MenuPopover>
                                <MenuList>
                                    <Text size={200} weight="semibold" style={{ padding: '6px 12px', display: 'block', color: tokens.colorNeutralForeground3 }}>
                                        Kolom Standar
                                    </Text>
                                    <MenuItemCheckbox name="columns" value="status">Status</MenuItemCheckbox>
                                    <MenuItemCheckbox name="columns" value="priority">Prioritas</MenuItemCheckbox>
                                    <MenuItemCheckbox name="columns" value="dueDate">Tenggat Waktu</MenuItemCheckbox>
                                    <MenuItemCheckbox name="columns" value="tags">Tags</MenuItemCheckbox>

                                    {formSettings.length > 0 && (
                                        <>
                                            <MenuDivider />
                                            <Text size={200} weight="semibold" style={{ padding: '6px 12px', display: 'block', color: tokens.colorNeutralForeground3 }}>
                                                Kolom Kustom
                                            </Text>
                                            {formSettings.map((f) => (
                                                <MenuItemCheckbox key={f.key} name="columns" value={f.key}>
                                                    {f.label}
                                                </MenuItemCheckbox>
                                            ))}
                                        </>
                                    )}
                                </MenuList>
                            </MenuPopover>
                        </Menu>
                    </div>
                </TableHeaderCell>
            </TableRow>
        </TableHeader>
    );
};