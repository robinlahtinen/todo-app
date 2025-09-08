import {NextResponse} from 'next/server';
import {AppError, toHttpError} from '../errors';
import {createTodo, deleteTodo, listTodos, updateTodo} from '../services/todoService';
import {requireAuth} from '../utils/jwt';
import {createTodoSchema, updateTodoSchema} from '../validation/todo';

export async function getTodos() {
    try {
        const auth = requireAuth();
        const todos = await listTodos(auth.userId);
        return NextResponse.json({todos}, {status: 200});
    } catch (e) {
        const err = toHttpError(e);
        return NextResponse.json({error: err.message}, {status: err.status});
    }
}

export async function postTodo(req: Request) {
    try {
        const auth = requireAuth();
        const body = await req.json();
        const parsed = createTodoSchema.safeParse(body);
        if (!parsed.success) throw AppError.badRequest('Invalid input', parsed.error.flatten());
        const todo = await createTodo(auth.userId, parsed.data);
        return NextResponse.json({todo}, {status: 201});
    } catch (e) {
        const err = toHttpError(e);
        return NextResponse.json({error: err.message}, {status: err.status});
    }
}

export async function patchTodo(req: Request, id: number) {
    try {
        const auth = requireAuth();
        const body = await req.json();
        const parsed = updateTodoSchema.safeParse(body);
        if (!parsed.success) throw AppError.badRequest('Invalid input', parsed.error.flatten());
        const todo = await updateTodo(auth.userId, id, parsed.data);
        return NextResponse.json({todo}, {status: 200});
    } catch (e) {
        const err = toHttpError(e);
        return NextResponse.json({error: err.message}, {status: err.status});
    }
}

export async function removeTodo(id: number) {
    try {
        const auth = requireAuth();
        await deleteTodo(auth.userId, id);
        return NextResponse.json({ok: true}, {status: 200});
    } catch (e) {
        const err = toHttpError(e);
        return NextResponse.json({error: err.message}, {status: err.status});
    }
}
