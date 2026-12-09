import { z } from 'zod';

export const TaskFormSchema = z.object({
    title: z.string().trim().min(1, { message: 'Judul tugas wajib diisi.' }).max(100, { message: 'Judul maksimal 100 karakter.' }),
    description: z.string().optional().default(''),
    status: z.enum(['todo', 'in-progress', 'completed']),
    priority: z.enum(['low', 'medium', 'high']),
    assignee: z.object({
        assigneeId: z.uuid({ message: 'assigneeId harus berupa format UUID yang valid' }).nullable().optional(),
        assigneeName: z.string().trim().min(1, { message: 'Nama assignee tidak boleh kosong' }).nullable().optional(),
    }).optional(),
});

export type TaskFormInput = z.infer<typeof TaskFormSchema>;