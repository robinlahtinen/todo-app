import {NextResponse} from 'next/server';
import {AppError, toHttpError} from '../errors';
import {createUser, getUserById, validateCredentials} from '../services/userService';
import {clearAuthCookie, readAuthFromCookies, setAuthCookie} from '../utils/jwt';
import {loginSchema, registerSchema} from '../validation/auth';

export async function register(req: Request) {
    try {
        const body = await req.json();
        const parsed = registerSchema.safeParse(body);
        if (!parsed.success) throw AppError.badRequest('Invalid input', parsed.error.flatten());

        const user = await createUser(parsed.data.email, parsed.data.password);
        // Set session cookie
        setAuthCookie({userId: user.id, email: user.email});

        return NextResponse.json({user}, {status: 201});
    } catch (e) {
        const err = toHttpError(e);
        return NextResponse.json({error: err.message}, {status: err.status});
    }
}

export async function login(req: Request) {
    try {
        const body = await req.json();
        const parsed = loginSchema.safeParse(body);
        if (!parsed.success) throw AppError.badRequest('Invalid input', parsed.error.flatten());

        const user = await validateCredentials(parsed.data.email, parsed.data.password);
        setAuthCookie({userId: user.id, email: user.email});

        return NextResponse.json({user}, {status: 200});
    } catch (e) {
        const err = toHttpError(e);
        return NextResponse.json({error: err.message}, {status: err.status});
    }
}

export async function me() {
    try {
        const payload = readAuthFromCookies();
        if (!payload) throw AppError.unauthorized();
        const user = await getUserById(payload.userId);
        if (!user) throw AppError.unauthorized();
        return NextResponse.json({user}, {status: 200});
    } catch (e) {
        const err = toHttpError(e);
        return NextResponse.json({error: err.message}, {status: err.status});
    }
}

export async function logout() {
    try {
        clearAuthCookie();
        return NextResponse.json({ok: true}, {status: 200});
    } catch (e) {
        const err = toHttpError(e);
        return NextResponse.json({error: err.message}, {status: err.status});
    }
}
