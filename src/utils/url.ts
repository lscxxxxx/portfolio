export function url(caminho = ""): string {
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    return `${base}/${caminho.replace(/^\//, "")}`;
}