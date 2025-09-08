import {patchTodo, removeTodo} from '@/src/server/controllers/todoController';

export const dynamic = 'force-dynamic';

export async function PATCH(req: Request, context: {params: {id: string}}) {
    const id = Number(context.params.id);
    return patchTodo(req, id);
}

export async function DELETE(_req: Request, context: {params: {id: string}}) {
    const id = Number(context.params.id);
    return removeTodo(id);
}
