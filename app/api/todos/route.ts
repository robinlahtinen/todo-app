import {getTodos, postTodo} from '@/src/server/controllers/todoController';

export const dynamic = 'force-dynamic';

export async function GET() {
    return getTodos();
}

export async function POST(req: Request) {
    return postTodo(req);
}
