import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projetos = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
    schema: ({ image }) =>
        z.object({
            titulo: z.string(),
            tipo: z.enum(['AD', 'Fórum']),
            formato: z.string(),            // ex: "A5 · Impresso"
            ordem: z.number(),
            resumo: z.string(),
            premissa: z.string(),
            principios: z.array(z.string()).default([]),
            imagemFinal: image(),
            processo: z.array(image()).default([]),
            pdf: z.string().optional(),     // caminho em /public, para download
        }),
});

export const collections = { projetos };