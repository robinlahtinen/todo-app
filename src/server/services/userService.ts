import prisma from '../db/client';
import {AppError} from '../errors';
import {hashPassword, verifyPassword} from '../utils/crypto';

export async function findUserByEmail(email: string) {
    return prisma.user.findUnique({where: {email}, select: {id: true, email: true, passwordHash: true}});
}

export async function getUserById(id: number) {
    return prisma.user.findUnique({where: {id}, select: {id: true, email: true}});
}

export async function createUser(email: string, password: string) {
    const existing = await prisma.user.findUnique({where: {email}, select: {id: true}});
    if (existing) throw AppError.conflict('Email is already registered');
    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({data: {email, passwordHash}, select: {id: true, email: true}});
    return user;
}

export async function validateCredentials(email: string, password: string) {
    const found = await prisma.user.findUnique({where: {email}, select: {id: true, email: true, passwordHash: true}});
    if (!found) throw AppError.unauthorized('Invalid email or password');
    const ok = await verifyPassword(password, found.passwordHash);
    if (!ok) throw AppError.unauthorized('Invalid email or password');
    return {id: found.id, email: found.email};
}
