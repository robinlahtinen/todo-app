export class AppError extends Error {
    status: number;
    details?: unknown;

    constructor(message: string, status = 400, details?: unknown) {
        super(message);
        this.name = 'AppError';
        this.status = status;
        this.details = details;
    }

    static badRequest(message = 'Bad request', details?: unknown) {
        return new AppError(message, 400, details);
    }

    static unauthorized(message = 'Unauthorized') {
        return new AppError(message, 401);
    }

    static forbidden(message = 'Forbidden') {
        return new AppError(message, 403);
    }

    static notFound(message = 'Not found') {
        return new AppError(message, 404);
    }

    static conflict(message = 'Conflict') {
        return new AppError(message, 409);
    }
}

export function toHttpError(e: unknown): AppError {
    if (e instanceof AppError) return e;
    return new AppError('Internal Server Error', 500);
}
