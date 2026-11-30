import type { CollectionEntry } from "astro:content";

export type Projeto = CollectionEntry<"projetos">;

export function rotular(projetos: Projeto[]) {
    let ads = 0;
    let foruns = 0;
    return [...projetos]
        .sort((a, b) => a.data.ordem - b.data.ordem)
        .map((projeto) => ({
            projeto,
            rotulo: projeto.data.tipo === "AD" ? `AD${++ads}` : `Fórum ${++foruns}`,
        }));
}