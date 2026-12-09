import {
    TableRow as FluentTableRow,
    TableCell,
    TableCellLayout,
    Button,
    Badge,
    Menu,
    MenuTrigger,
    MenuPopover,
    MenuList,
    MenuItem,
    Tooltip,
} from '@fluentui/react-components';
import {
    Edit16Regular,
    Delete16Regular,
    CalendarLtr16Regular,
    Warning16Regular,
} from '@fluentui/react-icons';
import { useTableRowStyles } from './TableRow.style';
import type { Task, TaskStatus, FormFieldSetting } from '@kitameraki/shared';
import { TASK_STATUS_OPTIONS } from '@/types';
import { StatusBadge, PriorityBadge } from '@/components/common';
import { formatDate, checkIsOverdue, formatCustomValue } from '@/utils';

interface TaskTableRowProps {
    task: Task;
    isVisible: (key: string) => boolean;
    formSettings: FormFieldSetting[];
    onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
    onEditTask: (task: Task) => void;
    onDeleteTask: (task: Task) => void;
}

export const TaskTableRow = ({
    task,
    isVisible,
    formSettings,
    onStatusChange,
    onEditTask,
    onDeleteTask,
}: TaskTableRowProps) => {
    const isOverdue = checkIsOverdue(task.dueDate, task.status);
    const styles = useTableRowStyles();

    return (
        <FluentTableRow className={styles.tableRow}>
            {/* 1. Judul & Deskripsi */}
            <TableCell className={styles.tableCell}>
                <TableCellLayout>
                    <div className={styles.taskTitle}>{task.title}</div>
                    {task.description && <div className={styles.taskDescription}>{task.description}</div>}
                </TableCellLayout>
            </TableCell>

            {/* 2. Status (Dengan Menu Ubah Cepat) */}
            {isVisible('status') && (
                <TableCell className={styles.tableCell}>
                    <TableCellLayout>
                        <Menu>
                            <MenuTrigger disableButtonEnhancement>
                                <Tooltip content="Klik untuk mengubah status dengan cepat" relationship="label">
                                    <button type="button" className={styles.statusButton}>
                                        <StatusBadge status={task.status} size="small" />
                                    </button>
                                </Tooltip>
                            </MenuTrigger>
                            <MenuPopover>
                                <MenuList>
                                    {TASK_STATUS_OPTIONS.map((opt) => (
                                        <MenuItem
                                            key={opt.value}
                                            disabled={task.status === opt.value}
                                            onClick={() => onStatusChange(task.id, opt.value)}
                                        >
                                            Ubah ke {opt.label}
                                        </MenuItem>
                                    ))}
                                </MenuList>
                            </MenuPopover>
                        </Menu>
                    </TableCellLayout>
                </TableCell>
            )}

            {/* 3. Prioritas */}
            {isVisible('priority') && (
                <TableCell className={styles.tableCell}>
                    <TableCellLayout>
                        <PriorityBadge priority={task.priority} size="small" />
                    </TableCellLayout>
                </TableCell>
            )}

            {/* 4. Tenggat Waktu */}
            {isVisible('dueDate') && (
                <TableCell className={styles.tableCell}>
                    <TableCellLayout>
                        <div className={`${styles.dateCell} ${isOverdue ? styles.dateOverdue : styles.dateNormal}`}>
                            {isOverdue ? (
                                <Tooltip content="Tenggat waktu terlewati (Overdue)" relationship="description">
                                    <Warning16Regular />
                                </Tooltip>
                            ) : (
                                <CalendarLtr16Regular className={styles.dateIcon} />
                            )}
                            <span>{formatDate(task.dueDate)}</span>
                        </div>
                    </TableCellLayout>
                </TableCell>
            )}

            {/* 5. Tags */}
            {isVisible('tags') && (
                <TableCell className={styles.tableCell}>
                    <TableCellLayout>
                        {task.tags && task.tags.length > 0 ? (
                            <div className={styles.tagList}>
                                {task.tags.map((tag) => (
                                    <Badge
                                        key={tag}
                                        appearance="tint"
                                        color="subtle"
                                        size="small"
                                        shape="rounded"
                                        className={styles.tagBadge}
                                    >
                                        #{tag}
                                    </Badge>
                                ))}
                            </div>
                        ) : (
                            <span className={styles.emptyDash}>-</span>
                        )}
                    </TableCellLayout>
                </TableCell>
            )}

            {isVisible('assignee') && (
                <TableCell className={styles.tableCell}>
                    <TableCellLayout>{task.assignee?.Name || '-'}</TableCellLayout>
                </TableCell>
            )}

            {/* 6. Custom Fields */}
            {formSettings
                .filter((f) => isVisible(f.key))
                .map((field) => {
                    const customVal = task.customFields?.[field.key];
                    const formatted = formatCustomValue(customVal, field.type);
                    const hasValue = customVal !== undefined && customVal !== null && customVal !== '';

                    return (
                        <TableCell key={field.id} className={styles.tableCell}>
                            <TableCellLayout>
                                {field.type === 'email' && hasValue ? (
                                    <span className={styles.emailLink}>{formatted}</span>
                                ) : (
                                    <span className={hasValue ? undefined : styles.emptyDash}>{formatted}</span>
                                )}
                            </TableCellLayout>
                        </TableCell>
                    );
                })}

            {/* 7. Tombol Aksi (Edit & Delete) */}
            <TableCell className={styles.tableCell}>
                <div className={styles.actionCell}>
                    <Tooltip content="Edit Tugas" relationship="label">
                        <Button
                            appearance="subtle"
                            icon={<Edit16Regular />}
                            className={styles.actionButton}
                            onClick={() => onEditTask(task)}
                            aria-label="Edit Tugas"
                        />
                    </Tooltip>
                    <Tooltip content="Hapus Tugas" relationship="label">
                        <Button
                            appearance="subtle"
                            icon={<Delete16Regular />}
                            className={styles.deleteButton}
                            onClick={() => onDeleteTask(task)}
                            aria-label="Hapus Tugas"
                        />
                    </Tooltip>
                </div>
            </TableCell>
        </FluentTableRow>
    );
};