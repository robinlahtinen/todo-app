import {login} from '@/src/server/controllers/authController';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
    return login(req);
}
