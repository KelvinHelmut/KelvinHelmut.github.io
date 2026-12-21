import type { APIRoute } from 'astro';
import { generateCvTex } from '../lib/cv';

export const GET: APIRoute = async () => {
    const output = await generateCvTex('es');

    return new Response(output, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
        },
    });
};
