import type { Config } from '@react-router/dev/config';
import { labPath, labPieces } from './app/content/data/lab';
import { contentPaths } from './app/content/prerender-paths';

export default {
    ssr: true,
    async prerender() {
        const staticPaths = [
            '/',
            '/about',
            '/contact',
            '/lab',
            '/resume',
            '/setup',
            '/slides',
            '/thank-you',
            '/truck',
            '/work',
            '/writing',
            '/til',
            '/sitemap.xml'
        ];

        return [
            ...staticPaths,
            ...labPieces.map((piece) => labPath(piece.slug)),
            ...contentPaths()
        ];
    }
} satisfies Config;
