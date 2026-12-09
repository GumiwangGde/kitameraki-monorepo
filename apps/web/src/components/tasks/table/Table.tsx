import { useState, useMemo } from 'react';
import {
    Button,
    Table as FluentTable,
    Spinner,
    TableBody,
    Text,
} from '@fluentui/react-components';
import type { Task, TaskStatus, FormFieldSetting } from '@kitameraki/shared';
import { TableColumn } from './TableColumn';
import { TaskTableRow } from './TableRow';
import { useTableStyles } from './Table.style';
import { Add16Regular, ArrowClockwise20Regular, ArrowReset20Regular, ClipboardTask24Regular, ErrorCircle24Regular } from '@fluentui/react-icons';

export interface TaskTableProps {
    tasks: Task[];
    formSettings?: FormFieldSetting[];
    columnFilters?: Record<string, string>;
    onColumnFilterChange?: (key: string, value?: string) => void;
    isLoading?: boolean;
    errorMessage?: string | null;
    hasActiveFilters?: boolean;
    onRetry?: () => void;
    onResetFilters?: () => void;
    onAddNewTask?: () => void;
    onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
    onEditTask: (task: Task) => void;
    onDeleteTask: (task: Task) => void;
}

const COLUMN_STORAGE_KEY = 'taskTableVisibleColumns';

export const TaskTable = ({
    tasks,
    formSettings = [],
    columnFilters = {},
    onColumnFilterChange,
    isLoading,
    errorMessage,
    hasActiveFilters = false,
    onRetry,
    onResetFilters,
    onAddNewTask,
    onStatusChange,
    onEditTask,
    onDeleteTask,
}: TaskTableProps) => {
    const styles = useTableStyles();

    const isVisible = (key: string) => visibleColumns.includes(key);
    const [visibleColumns, setVisibleColumns] = useState<string[]>(() => {
        const saved = localStorage.getItem(COLUMN_STORAGE_KEY);
        if (saved) return JSON.parse(saved);
        return ['status', 'priority', 'dueDate', 'tags', 'assignee', ...formSettings.map((f) => f.key)];
    });

    const [customFilters, setCustomFilters] = useState<Record<string, string>>({});

    const handleCustomFilterChange = (key: string, val: string) => {
        setCustomFilters((prev) => ({ ...prev, [key]: val }));
    };

    const handleCustomFilterClear = (key: string) => {
        setCustomFilters((prev) => {
            const next = { ...prev };
            delete next[key];
            return next;
        });
    };

    const handleColumnsChange = (columns: string[]) => {
        setVisibleColumns(columns);
        localStorage.setItem(COLUMN_STORAGE_KEY, JSON.stringify(columns));
    };

    const handleResetFilters = () => {
        setCustomFilters({});
        onResetFilters?.();
    };

    const filteredTasks = useMemo(() => {
        if (Object.keys(customFilters).length === 0) return tasks;

        return tasks.filter((task) => {
            for (const field of formSettings) {
                const filterVal = customFilters[field.key];
                if (!filterVal) continue;
                const customVal = task.customFields?.[field.key];
                if (customVal === undefined || customVal === null) return false;
                if (field.type === 'date' || field.type === 'datetime') {
                    const valDate = String(customVal).slice(0, 10);
                    if (valDate !== filterVal) return false;
                } else {
                    const strVal = String(customVal).toLowerCase();
                    if (!strVal.includes(filterVal.toLowerCase())) return false;
                }
            }

            return true;
        });
    }, [tasks, customFilters, formSettings]);

    if (isLoading && tasks.length === 0 && !hasActiveFilters) {
        return (
            <div className={styles.tableContainer}>
                <div className={styles.loadingContainer}>
                    <Spinner size="large" label="Memuat data tugas dari Azure Cosmos DB..." />
                </div>
            </div>
        );
    }

    if (errorMessage) {
        return (
            <div className={styles.tableContainer}>
                <div className={styles.stateContainer}>
                    <ErrorCircle24Regular className={styles.stateIconError} />
                    <Text size={500} weight="semibold" className={styles.stateTextError}>
                        Gagal Memuat Data Tugas
                    </Text>
                    <Text size={300} className={styles.stateTextDesc}>
                        {errorMessage}
                    </Text>
                    {onRetry && (
                        <Button
                            appearance="primary"
                            icon={<ArrowClockwise20Regular />}
                            className={`${styles.createButton} ${styles.stateButton}`}
                            onClick={onRetry}
                        >
                            Coba Lagi
                        </Button>
                    )}
                </div>
            </div>
        );
    }

    // Tampilan jika database organisasi memang benar-benar kosong (tanpa filter aktif)
    if (tasks.length === 0 && !hasActiveFilters && !isLoading) {
        return (
            <div className={styles.tableContainer}>
                <div className={styles.stateContainer}>
                    <ClipboardTask24Regular className={styles.stateIconEmpty} />
                    <Text size={500} weight="semibold">
                        Belum Ada Tugas
                    </Text>
                    <Text size={300} className={styles.stateTextDesc}>
                        Organisasi Anda belum memiliki tugas terdaftar. Mulai kelola pekerjaan dengan menambahkan tugas baru.
                    </Text>
                    {onAddNewTask && (
                        <Button
                            appearance="primary"
                            icon={<Add16Regular />}
                            className={`${styles.createButton} ${styles.stateButton}`}
                            onClick={onAddNewTask}
                        >
                            Buat Tugas Pertama
                        </Button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className={styles.tableContainer}>
            <FluentTable className={styles.table} aria-label="Tabel Daftar Tugas">
                {/* 1. Header Komponen */}
                <TableColumn
                    formSettings={formSettings}
                    visibleColumns={visibleColumns}
                    onVisibleColumnsChange={handleColumnsChange}
                    columnFilters={columnFilters}
                    onColumnFilterChange={onColumnFilterChange}
                    customFilters={customFilters}
                    onCustomFilterChange={handleCustomFilterChange}
                    onCustomFilterClear={handleCustomFilterClear}
                />
                {/* 2. Body Komponen */}
                {filteredTasks.length > 0 && (
                    <TableBody style={{ opacity: isLoading ? 0.6 : 1 }}>
                        {filteredTasks.map((task) => (
                            <TaskTableRow
                                key={task.id}
                                task={task}
                                isVisible={isVisible}
                                formSettings={formSettings}
                                onStatusChange={onStatusChange}
                                onEditTask={onEditTask}
                                onDeleteTask={onDeleteTask}
                            />
                        ))}
                    </TableBody>
                )}
            </FluentTable>

            {filteredTasks.length === 0 && (
                <div className={styles.stateContainer}>
                    <ClipboardTask24Regular className={styles.stateIconEmpty} />
                    <Text size={500} weight="semibold">
                        Tidak Ada Tugas yang Cocok
                    </Text>
                    <Text size={300} className={styles.stateTextDesc}>
                        Tidak ada tugas yang sesuai dengan kriteria filter atau pencarian Anda.
                    </Text>
                    {onResetFilters && (
                        <Button
                            appearance="secondary"
                            icon={<ArrowReset20Regular />}
                            className={styles.stateResetButton}
                            onClick={handleResetFilters}
                        >
                            Reset Semua Filter
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
};