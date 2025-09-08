import {me} from '@/src/server/controllers/authController';

export const dynamic = 'force-dynamic';

export async function GET() {
    return me();
}
