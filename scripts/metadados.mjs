import { PDFDocument } from "pdf-lib";
import fs from "node:fs";

const AUTOR = "Lucas Batista Nunes";

// Pasta onde estão os PDFs
const PASTA = "public/pdfs/";

const META = {
    "poster-informativo-proporcao.pdf": {
        titulo: "Proporção Áurea × Regra dos Terços",
        assunto: "Design Gráfico · Pôster informativo",
        palavras: "proporção áurea, regra dos terços, composição, pôster informativo, design gráfico",
    },
    "flyer-ifmaker.pdf": {
        titulo: "Flyer IFMaker",
        assunto: "Design Gráfico · Flyer de divulgação",
        palavras: "IFMaker, cultura maker, flyer, IFC Camboriú, design gráfico",
    },
    "infografico-movimentos.pdf": {
        titulo: "Estilos e movimentos que influenciaram o design gráfico",
        assunto: "Design Gráfico · Infográfico",
        palavras: "infográfico, história do design, movimentos artísticos, design gráfico",
    },
    "painel-semantico-traco-e-codigo.pdf": {
        titulo: "Painel semântico",
        assunto: "Design Gráfico · Painel semântico",
        palavras: "painel semântico, identidade visual, branding, design gráfico",
    },
};

for (const [arquivo, m] of Object.entries(META)) {
    const caminho = PASTA + arquivo;
    if (!fs.existsSync(caminho)) {
        console.log("não encontrado:", arquivo);
        continue;
    }
    const doc = await PDFDocument.load(fs.readFileSync(caminho), {
        updateMetadata: false,
    });
    doc.setTitle(m.titulo);
    doc.setAuthor(AUTOR);
    doc.setSubject(m.assunto);
    doc.setKeywords([m.palavras]);
    doc.setCreator("");
    doc.setProducer("");
    fs.writeFileSync(caminho, await doc.save());
    console.log("ok:", arquivo);
}