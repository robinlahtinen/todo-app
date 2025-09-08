import {readAuthFromCookies} from '@/src/server/utils/jwt';
import {redirect} from 'next/navigation';

export default function Home() {
    const session = readAuthFromCookies();
    redirect(session ? '/todos' : '/login');
}
