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
            premissa: z.string().optional(),
            links: z.array(z.object({ rotulo: z.string(), url: z.string().url() })).default([]),
            principios: z.array(z.string()).default([]),
            imagemFinal: image().optional(),
            processo: z.array(image()).default([]),
            pdf: z.string().optional(),     // caminho em /public, para download
            downloads: z.array(z.object({ rotulo: z.string(), arquivo: z.string() })).default([]),
            figuras: z
                .array(
                    z.object({
                        imagens: z
                            .array(
                                z.object({
                                    src: image(),
                                    alt: z.string(),
                                    legenda: z.string().optional(),
                                }),
                            )
                            .default([]),
                        paleta: z
                            .array(
                                z.object({
                                    nome: z.string(),
                                    hex: z.string().regex(/^#[0-9a-fA-F]{6}$/),
                                }),
                            )
                            .default([]),
                    }),
                )
                .default([]),
        }),
});

export const collections = { projetos };