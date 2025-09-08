import {loginSchema, registerSchema} from '@/src/server/validation/auth';
import {createTodoSchema, updateTodoSchema} from '@/src/server/validation/todo';
import {describe, expect, it} from 'vitest';

describe('validation schemas', () => {
    it('register schema validates correct input', () => {
        const parsed = registerSchema.safeParse({email: 'a@b.com', password: '12345678'});
        expect(parsed.success).toBe(true);
    });

    it('register schema rejects invalid email', () => {
        const parsed = registerSchema.safeParse({email: 'bad', password: '12345678'});
        expect(parsed.success).toBe(false);
    });

    it('login schema requires password length', () => {
        const parsed = loginSchema.safeParse({email: 'a@b.com', password: 'short'});
        expect(parsed.success).toBe(false);
    });

    it('create todo schema accepts title', () => {
        const parsed = createTodoSchema.safeParse({title: 'Buy milk'});
        expect(parsed.success).toBe(true);
    });

    it('update todo schema allows partial fields', () => {
        const parsed = updateTodoSchema.safeParse({completed: true});
        expect(parsed.success).toBe(true);
    });
});
