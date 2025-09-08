import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vitest/config';

// Map "@" to the project root so imports like "@/src/..." work in tests
const projectRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
    resolve: {
        alias: {
            '@': projectRoot,
        },
    },
    test: {
        environment: 'node',
    },
});
