import { z } from 'zod';

export const TaskStatusEnum = z.enum(['todo', 'in-progress', 'completed']);
export const TaskPriorityEnum = z.enum(['low', 'medium', 'high']);

const TagItemSchema = z
    .string()
    .trim()
    .max(50)
    .transform((val) => val.replace(/^#/, '').toLowerCase());

const AssigneeSchema = z.object({
    Id: z.uuid({ message: 'assigneeId harus berupa format UUID yang valid' }).nullable().optional(),
    Name: z.string().trim().min(1, { message: 'nama assignee tidak boleh kosong' }).nullable().optional(),
});

export const CreateTaskSchema = z.object({
    organizationId: z.uuid({ message: 'organizationId harus berupa format UUID yang valid' }),
    title: z.string().trim().min(1, { message: 'title tidak boleh kosong' }).max(100, { message: 'title maksimal 100 karakter' }),
    description: z.string().trim().max(1000, { message: 'description maksimal 1000 karakter' }).optional(),
    dueDate: z.iso.datetime({ message: 'dueDate harus berupa format ISO datetime yang valid' }).optional(),
    priority: TaskPriorityEnum.optional().default('medium'),
    status: TaskStatusEnum.optional().default('todo'),
    tags: z.array(TagItemSchema).optional().default([]),
    assignee: AssigneeSchema.optional(),
    customFields: z.record(z.string(), z.unknown()).optional().default({}),
});

export const UpdateTaskSchema = z
    .object({
        title: z.string().trim().min(1, { message: 'title tidak boleh kosong' }).max(100, { message: 'title maksimal 100 karakter' }).optional(),
        description: z.string().trim().max(1000, { message: 'description maksimal 1000 karakter' }).optional(),
        dueDate: z.iso.datetime({ message: 'dueDate harus berupa format ISO datetime yang valid' }).optional(),
        priority: TaskPriorityEnum.optional(),
        status: TaskStatusEnum.optional(),
        assignee: AssigneeSchema.optional(),
        tags: z.array(TagItemSchema).optional(),
        customFields: z.record(z.string(), z.unknown()).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
        message: 'Payload update tidak boleh kosong',
    });

export const TaskFilterSchema = z.object({
    organizationId: z.uuid({ message: 'Query organizationId wajib berupa UUID yang valid' }),
    search: z.string().optional(),
    status: TaskStatusEnum.optional(),
    priority: TaskPriorityEnum.optional(),
    dueDate: z.string().optional(),
    tags: z.string().optional(),
    assigneeId: z.uuid({ message: 'Query assigneeId harus berupa format UUID yang valid' }).optional(),
    assigneeName: z.string().trim().min(1, { message: 'nama assignee tidak boleh kosong' }).nullable().optional(),
    sortBy: z.enum(['title', 'dueDate', 'priority', 'status', 'createdAt']).optional(),
    sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
    page: z.coerce.number().int().positive().optional().default(1),
    pageSize: z.coerce.number().int().positive().max(100).optional().default(10),
});

export const BulkDeleteTaskSchema = z
    .array(z.uuid({ message: 'Setiap ID task harus berupa format UUID yang valid' }))
    .min(1, { message: 'Array task ids tidak boleh kosong!' });

export const TaskFormSchema = z.object({
    title: z.string().trim().min(1, { message: 'Judul tugas wajib diisi.' }).max(100, { message: 'Judul maksimal 100 karakter.' }),
    description: z.string().optional().default(''),
    status: TaskStatusEnum,
    priority: TaskPriorityEnum,
    assignee: AssigneeSchema.optional(),
});

export type TaskFormInput = z.infer<typeof TaskFormSchema>;