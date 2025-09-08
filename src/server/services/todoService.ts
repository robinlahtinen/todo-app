import prisma from '../db/client';
import {AppError} from '../errors';
import {CreateTodoInput, UpdateTodoInput} from '../validation/todo';

export async function listTodos(userId: number) {
    return prisma.todo.findMany({where: {userId}, orderBy: {createdAt: 'desc'}});
}

export async function createTodo(userId: number, input: CreateTodoInput) {
    return prisma.todo.create({data: {title: input.title, userId}});
}

export async function updateTodo(userId: number, id: number, input: UpdateTodoInput) {
    const existing = await prisma.todo.findUnique({where: {id}});
    if (!existing || existing.userId !== userId) throw AppError.notFound('Todo not found');
    return prisma.todo.update({where: {id}, data: input});
}

export async function deleteTodo(userId: number, id: number) {
    const existing = await prisma.todo.findUnique({where: {id}});
    if (!existing || existing.userId !== userId) throw AppError.notFound('Todo not found');
    await prisma.todo.delete({where: {id}});
    return {ok: true} as const;
}
