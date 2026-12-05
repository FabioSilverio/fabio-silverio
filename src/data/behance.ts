// Projetos do Behance: os meus (behance.net/fasilverio) e os feitos com o Victor Felipe.
// Imagens baixadas do Behance para /public/midia/behance/<id>/.
import type { Work } from "./profile";

type Raw = {
  id: string;
  titulo: string;
  eyebrow: string;
  desc: string;
  texto?: string;
  nota?: string;
  url: string;
  imagens: number | string[];
  embeds?: string[];
  colab?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");
const ccv = (id: string) => `https://www-ccv.adobe.io/v1/player/ccv/${id}/embed?api_key=behance1&bgcolor=%23191919`;

const victor: Raw[] = [
  {
    id: "grafinorte",
    titulo: "Rebranding e Presença Digital — Grafinorte",
    eyebrow: "Rebranding",
    desc: "Nova logo da Grafinorte, posts e landing page",
    nota: "A logo nova da Grafinorte é criação minha.",
    texto:
      "Rebranding da Grafinorte, modernizando a identidade visual para a nova fase da empresa e sua presença forte no setor gráfico. O processo envolveu a criação de uma nova logo, mais limpa e versátil, posts para redes sociais e uma landing page com foco em conversão e experiência do usuário. A proposta manteve as raízes da marca, mas trouxe frescor, profissionalismo e clareza.",
    url: "https://www.behance.net/gallery/237760741/Rebranding-e-Presenca-Digital-Grafinorte",
    imagens: 10,
    embeds: [ccv("M_T8_tWKzGs")],
  },
  {
    id: "pluspack",
    titulo: "Design e Estratégia Visual — Pluspack Embalagens",
    eyebrow: "Estratégia Visual",
    desc: "Peças, campanhas e layouts digitais para a marca",
    texto:
      "Peças de design e marketing para a Pluspack Embalagens, para fortalecer a presença da marca e destacar a qualidade dos produtos: materiais visuais, campanhas e layouts digitais, sempre valorizando o conceito de embalagens inteligentes e modernas.",
    url: "https://www.behance.net/gallery/237759273/Design-e-Estratgia-Visual-Pluspack-Embalagens",
    imagens: ["01.webp", "02.jpg", "03.jpg", "04.jpg"],
    embeds: [ccv("7M3FsGaCLpG"), ccv("CycMd98ZNt6"), ccv("ExJSwM3bjii")],
  },
  {
    id: "pluspack-artigo",
    titulo: "Artigo Pluspack Embalagens",
    eyebrow: "Editorial",
    desc: "O futuro premium e sustentável das embalagens",
    texto: "Pluspack Embalagens: o futuro premium e sustentável que está transformando o mundo das embalagens.",
    url: "https://www.behance.net/gallery/237760037/Artigo-Pluspack-Embalagens",
    imagens: 9,
  },
  {
    id: "baudelaire-cookies",
    titulo: "Cardápio Digital — Baudelaire Cookies",
    eyebrow: "Digital",
    desc: "Cardápio digital com a cara artesanal da marca",
    texto:
      "Cardápio digital da Baudelaire Cookies, inspirado na identidade única e acolhedora da marca: cores, tipografia e elementos que remetem ao universo dos cookies premium, com navegação simples e intuitiva.",
    url: "https://www.behance.net/gallery/237758505/Cardapio-Digital-Baudelaire-Cookies",
    imagens: 9,
    embeds: [ccv("8WqWk-GIzA7")],
  },
  {
    id: "cristal-sete-masterclass",
    titulo: "Website — Cristal Sete Masterclass",
    eyebrow: "Website",
    desc: "Site do evento, com venda de ingressos online",
    texto:
      "Site oficial da Masterclass Cristal Sete, evento de capacitação e inovação no setor de vidros. O objetivo era apresentar as informações do evento de forma clara e atraente e facilitar a compra de ingressos online, mantendo a sofisticação e a transparência da marca.",
    url: "https://www.behance.net/gallery/237757881/Website-Cristal-Sete-Masterclass",
    imagens: 9,
    embeds: [ccv("Ua7gu-GTPTN")],
  },
  {
    id: "cristal-sete-26-anos",
    titulo: "Selo comemorativo — 26 anos Cristal Sete",
    eyebrow: "Selo",
    desc: "Selo dos 26 anos inspirado no brilho do vidro",
    texto:
      "Selo especial para celebrar os 26 anos da Cristal Sete, inspirado na transparência, no brilho e na elegância do vidro.",
    url: "https://www.behance.net/gallery/237757487/Selo-comemorativo-26-anos-Cristal-Sete",
    imagens: 6,
  },
].map((r) => ({ ...r, colab: "Victor Felipe" }));

const autorais: Raw[] = [
  { id: "post-malone-texas-farm", titulo: "Post Malone x TEXAS FARM", eyebrow: "Campanha", desc: "Key visual da collab Post Malone x TX Farm", url: "https://www.behance.net/gallery/211511067/Post-Malone-x-TEXAS-FARM", imagens: 1 },
  {
    id: "apucarana-80-anos",
    titulo: "Identidade Visual Apucarana 80 anos",
    eyebrow: "Identidade Visual",
    desc: "Marca dos 80 anos da cidade (em andamento)",
    texto: "Esboços e testes da logomarca e do projeto visual especial de comemoração aos 80 anos de Apucarana. Em andamento.",
    url: "https://www.behance.net/gallery/177209305/EM-ANDAMENTO-Identidade-Visual-APUCARANA-80-ANOS",
    imagens: 4,
  },
  { id: "pesqueiro-sakana", titulo: "Branding — Pesqueiro Sakaná", eyebrow: "Branding", desc: "Identidade visual do pesqueiro oriental", url: "https://www.behance.net/gallery/176934365/Branding-Pesqueiro-Sakana", imagens: 19 },
  { id: "pedraum-podrao", titulo: "Pedraum Podrão", eyebrow: "Identidade Visual", desc: "Marca e peças de hamburgueria", url: "https://www.behance.net/gallery/176933565/Pedraum-Podrao", imagens: 3 },
  {
    id: "the-bear-s2",
    titulo: "THE BEAR – Season 2 – Poster Artwork",
    eyebrow: "Poster",
    desc: "Pôster para a 2ª temporada de The Bear",
    texto: "Artwork feito para a segunda temporada de The Bear, série da FX e do Hulu.",
    url: "https://www.behance.net/gallery/174339203/THE-BEAR-SEASON-2-POSTER-ARTWORK",
    imagens: 5,
  },
  { id: "labesc", titulo: "Identidade visual LABESC", eyebrow: "Identidade Visual", desc: "Identidade visual aplicada em mockups", url: "https://www.behance.net/gallery/158230673/Identidade-visual-LABESC-MINHA-ID-APLICADA-EM-MOCKUPS", imagens: 8 },
  { id: "baralho-cartoon-network", titulo: "Baralho Cartoon Network", eyebrow: "Produto", desc: "Baralho temático do Cartoon Network", url: "https://www.behance.net/gallery/158229537/Baralho-Cartoon-Network-Projeto", imagens: 4 },
  { id: "revista-cartoon-network", titulo: "Editorial — Revista Cartoon Network", eyebrow: "Editorial", desc: "Diagramação de revista do Cartoon Network", url: "https://www.behance.net/gallery/158229261/EDITORIAL-Diagramacao-Revista-Cartoon-Network", imagens: 8 },
  { id: "apucarana-79-anos", titulo: "Projeto Apucarana 79 anos", eyebrow: "Identidade Visual", desc: "Peças para os 79 anos da cidade", url: "https://www.behance.net/gallery/153353341/Projeto-Apucarana-79-anos", imagens: 3 },
  { id: "casimiro-copa-22", titulo: "Media Kit — Casimiro na Copa '22", eyebrow: "Media Kit", desc: "Media kit da cobertura da Copa do Catar", url: "https://www.behance.net/gallery/150639433/Media-Kit-Casimiro-na-Copa22", imagens: 3 },
  { id: "petshop", titulo: "Artes para Instagram de petshop", eyebrow: "Social Media", desc: "Posts para o Instagram de um petshop", url: "https://www.behance.net/gallery/149652455/Artes-para-Instagram-de-PETSHOP", imagens: 1 },
  { id: "the-cartoon-post", titulo: "Rebrand do The Cartoon Post", eyebrow: "Rebrand", desc: "Nova marca para o The Cartoon Post", url: "https://www.behance.net/gallery/149455787/Rebrand-do-The-Cartoon-Post", imagens: 4 },
];

const toWork = (r: Raw, i: number): Work => {
  const dir = `/midia/behance/${r.id}`;
  const files = typeof r.imagens === "number" ? Array.from({ length: r.imagens }, (_, n) => `${pad(n + 1)}.webp`) : r.imagens;
  return {
    id: r.id,
    area: "behance",
    titulo: r.titulo,
    descricao: r.desc,
    tipo: "behance",
    capa: `${dir}/capa.webp`,
    slides: files.map((f) => `${dir}/${f}`),
    link: r.url,
    ordem: i + 1,
    rascunho: false,
    eyebrow: r.eyebrow,
    colab: r.colab,
    texto: r.texto,
    nota: r.nota,
    embeds: r.embeds,
  };
};

export const behanceVictor = victor.map(toWork);
export const behanceAutorais = autorais.map((r, i) => toWork(r, i + victor.length));
export const behanceWorks = [...behanceVictor, ...behanceAutorais];
