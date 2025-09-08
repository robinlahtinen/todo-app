import {hashPassword, verifyPassword} from '@/src/server/utils/crypto';
import {describe, expect, it} from 'vitest';

describe('crypto utils', () => {
    it('hashes and verifies correct password', async () => {
        const hash = await hashPassword('correct horse battery staple');
        const ok = await verifyPassword('correct horse battery staple', hash);
        expect(ok).toBe(true);
    });

    it('rejects wrong password', async () => {
        const hash = await hashPassword('secret');
        const ok = await verifyPassword('not-secret', hash);
        expect(ok).toBe(false);
    });
});
