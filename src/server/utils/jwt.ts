import jwt from 'jsonwebtoken';
import {cookies} from 'next/headers';
import {AppError} from '../errors';
import {isProd} from './env';

export type AuthPayload = {
    userId: number;
    email: string;
};

const TOKEN_COOKIE = 'token';
const TOKEN_EXPIRES = 7 * 24 * 60 * 60; // 7 days in seconds

export function signToken(payload: AuthPayload): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new AppError('JWT secret is not configured', 500);
    return jwt.sign(payload, secret, {expiresIn: TOKEN_EXPIRES});
}

export function verifyToken(token: string): AuthPayload {
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new AppError('JWT secret is not configured', 500);
    try {
        const decoded = jwt.verify(token, secret);
        return decoded as AuthPayload;
    } catch {
        throw AppError.unauthorized('Invalid or expired token');
    }
}

export function getAuthCookieName() {
    return TOKEN_COOKIE;
}

export function setAuthCookie(payload: AuthPayload) {
    const token = signToken(payload);
    // Next.js cookies from server context
    const jar = cookies();
    jar.set(TOKEN_COOKIE, token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: isProd(),
        path: '/',
        maxAge: TOKEN_EXPIRES,
    });
}

export function clearAuthCookie() {
    const jar = cookies();
    jar.set(TOKEN_COOKIE, '', {
        httpOnly: true,
        sameSite: 'lax',
        secure: isProd(),
        path: '/',
        maxAge: 0,
    });
}

export function readAuthFromCookies(): AuthPayload | null {
    const jar = cookies();
    const token = jar.get(TOKEN_COOKIE)?.value;
    if (!token) return null;
    try {
        return verifyToken(token);
    } catch {
        return null;
    }
}


export function requireAuth(): AuthPayload {
    const payload = readAuthFromCookies();
    if (!payload) throw AppError.unauthorized('Authentication required');
    return payload;
}
