import { z } from 'zod';
import { BadRequestError } from '../utils/errors.util.js';

export function validateWithZod<T>(schema: z.ZodSchema<T>, data: unknown): T {
    const result = schema.safeParse(data);
    if (!result.success) {
        const firstIssue = result.error.issues[0];
        const errorMessage = `${firstIssue.path.join('.')}: ${firstIssue.message}`;
        throw new BadRequestError(errorMessage);
    }
    return result.data;
}