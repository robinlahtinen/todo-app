import {logout} from '@/src/server/controllers/authController';

export const dynamic = 'force-dynamic';

export async function POST() {
    return logout();
}
