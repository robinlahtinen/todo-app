// Centralized environment variable access with small validation

export const env = {
    NODE_ENV: process.env.NODE_ENV ?? 'development',
    DATABASE_URL: process.env.DATABASE_URL ?? 'file:./dev.db',
    JWT_SECRET: process.env.JWT_SECRET ?? 'development-secret',
};

export function isProd() {
    return env.NODE_ENV === 'production';
}
