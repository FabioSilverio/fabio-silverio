import { behanceWorks } from "./behance";
import worksJson from "./works.json";

export type Area = "video" | "design" | "behance" | "ai";

export type Work = {
  id: string;
  area: Area;
  titulo: string;
  descricao: string;
  tipo: "video" | "galeria" | "behance";
  capa: string;
  preview?: string;
  player?: string;
  slides: string[];
  duracao?: string;
  link?: string;
  ordem: number;
  rascunho: boolean;
  /** só nos projetos do Behance */
  eyebrow?: string;
  colab?: string;
  texto?: string;
  nota?: string;
  embeds?: string[];
};

const areaOrder: Record<Area, number> = { behance: 0, video: 1, design: 2, ai: 3 };

export const works: Work[] = [...(worksJson as Work[]), ...behanceWorks]
  .filter((w) => !w.rascunho)
  .sort((a, b) => areaOrder[a.area] - areaOrder[b.area] || a.ordem - b.ordem);

export const areaLabel: Record<Area, string> = {
  video: "Edição de vídeo",
  design: "Design",
  behance: "Behance",
  ai: "AI Training",
};

export const profile = {
  name: "Fabio Silverio",
  short: "fabio",
  role: "Head de Marketing e Design",
  company: "Pandora Tecnologia",
  location: "Paraná, Brasil",
  timeZone: "America/Sao_Paulo",
  instagram: "https://www.instagram.com/faaretz/",
  instagramHandle: "@faaretz",
};

export const skills = [
  "Estratégia de marketing",
  "Direção de arte",
  "Branding",
  "Social media",
  "Edição de vídeo",
  "Motion design",
  "Reels e conteúdo vertical",
  "Carrosséis",
  "Storytelling",
  "Remotion",
  "Narração com IA",
  "ElevenLabs",
  "AI training",
  "Lives no OBS",
  "Liderança de time criativo",
  "Landing pages",
];

export type Experience = {
  slug: string;
  role: string;
  company: string;
  place?: string;
  current?: boolean;
  summary: string;
  body: string[];
  tags: string[];
  logo?: string;
  initials: string;
  site?: { url: string; label: string };
  instagram?: { handle: string; url: string };
};

// Datas ficam de fora de propósito: preencha `period` aqui quando quiser exibir.
export const experiences: Experience[] = [
  {
    slug: "pandora",
    role: "Head de Marketing e Design",
    company: "Pandora Tecnologia",
    place: "Apucarana, PR",
    current: true,
    initials: "P",
    logo: "/img/pandora-icon.png",
    summary:
      "Lidero o marketing e o design da Pandora, empresa de sistemas fiscais e PDV para o varejo desde 2015.",
    body: [
      "Cuido da marca, das campanhas e de todo o conteúdo da Pandora Tecnologia, criadora do SISWEB: emissão de NF-e, NFC-e, NFS-e, CT-e e MDF-e, PDV, estoque e financeiro para micro e pequenas empresas.",
      "No dia a dia isso vira direção de arte, social media, vídeos de produto, landing pages por segmento (como a de lojas de eletrodomésticos) e materiais para o time comercial.",
    ],
    tags: ["Marketing", "Branding", "Social media", "Vídeo", "Landing pages"],
    site: { url: "https://pandoratecnologia.com.br/", label: "pandoratecnologia.com.br" },
    instagram: { handle: "pandoratecnologia", url: "https://www.instagram.com/pandoratecnologia/" },
  },
  {
    slug: "mab-fortuna",
    role: "Diretor de Marketing e Design",
    company: "MAB Fortuna",
    initials: "M",
    summary: "Dirigi o marketing e o design da MAB Fortuna, da estratégia à execução das peças.",
    body: [
      "Respondia pela estratégia de marketing e pela identidade visual da marca, coordenando campanhas, conteúdo e peças do começo ao fim.",
    ],
    tags: ["Direção", "Estratégia", "Design"],
  },
  {
    slug: "doors",
    role: "Designer",
    company: "Agência Doors",
    place: "Londrina, PR",
    initials: "D",
    summary: "Designer na Agência Doors, em Londrina, criando para clientes de vários segmentos.",
    body: [
      "Peças para redes sociais, identidade visual e campanhas para os clientes da agência, num ritmo de entrega de agência.",
    ],
    tags: ["Design gráfico", "Social media", "Identidade visual"],
  },
  {
    slug: "fabiosofias",
    role: "Criador e editor",
    company: "fabiosofias",
    initials: "f",
    summary: "Projeto autoral de filosofia em vídeo: reels, carrosséis e lives com vinhetas feitas em código.",
    body: [
      "Roteiro, design, narração com IA (ElevenLabs) e edição vertical. As vinhetas de abertura, encerramento, espera e as transições da live são animadas em Remotion e rodam no OBS.",
    ],
    tags: ["Roteiro", "Edição", "Remotion", "Narração com IA", "Lives"],
    instagram: { handle: "faaretz", url: "https://www.instagram.com/faaretz/" },
  },
  {
    slug: "ai-training",
    role: "AI Training",
    company: "Projetos com IA",
    initials: "AI",
    summary: "Vídeos e vinhetas produzidos com IA: narração, arte, montagem e animação em código.",
    body: [
      "Uso IA como parte do pipeline criativo: narração gerada no ElevenLabs, arte feita com IA e montagem e animação em Remotion. Os trabalhos estão na aba AI Training.",
    ],
    tags: ["AI training", "IA generativa", "Remotion", "ElevenLabs"],
  },
];

// Currículo (seção da home). Sem descrição inventada: só o que veio do currículo do Fabio.
export type CvRow = {
  periodo: string;
  atual?: boolean;
  cargo: string;
  org: string;
  desc?: string;
  badges?: { label: string; href?: string }[];
};

export const cvExperiencia: CvRow[] = [
  {
    periodo: "● ATUAL",
    atual: true,
    cargo: "Head de Marketing e Design",
    org: "Pandora Tecnologia · Apucarana, PR",
    desc: "Marketing e design da Pandora Tecnologia, empresa de sistemas fiscais e PDV em Apucarana.",
    badges: [
      { label: "pandoratecnologia.com.br ↗", href: "https://pandoratecnologia.com.br" },
      { label: "@pandoratecnologia ↗", href: "https://instagram.com/pandoratecnologia" },
    ],
  },
  {
    periodo: "DESDE 2022",
    cargo: "Diretor de Marketing e Design",
    org: "MAB Fortuna Máquinas",
    desc: "Entrei em 2022 como Designer e cheguei a Diretor de Marketing e Design.",
    badges: [{ label: "MARKETING" }, { label: "DESIGN" }],
  },
  { periodo: "AGÊNCIA", cargo: "Designer", org: "Agência Doors · Londrina, PR" },
  { periodo: "2020 — 2022", cargo: "Designer Jr.", org: "Agência Marcão Kareca" },
  {
    periodo: "2019 — 2020",
    cargo: "Redator e Editor de Vídeo",
    org: "Tribuna do Norte / TNonline · Apucarana, PR",
    desc: "Redigia notícias para o site e para o jornal impresso e editava os vídeos das reportagens para o site.",
    badges: [{ label: "REDAÇÃO" }, { label: "EDIÇÃO DE VÍDEO" }],
  },
  {
    periodo: "2017 — 2019",
    cargo: "Redator/Jornalista (estágio)",
    org: "Rede Massa – TV Tibagi",
    desc: "Estágio de 1 ano como Redator/Jornalista.",
  },
  {
    periodo: "2014 — 2017",
    cargo: "Assistente de Marketing",
    org: "Commanders Uniformes",
    desc: "Auxiliava no setor de publicidade e propaganda, ajudando no design gráfico.",
  },
];

export type CvCard = { status: string; titulo: string; lugar: string; badges: string[]; selo?: "figma" };

export const cvFormacao: CvCard[] = [
  { status: "COMPLETO", titulo: "Design", lugar: "PUC PR", badges: ["GRADUAÇÃO"] },
  { status: "COMPLETO", titulo: "Jornalismo", lugar: "Unopar · Londrina, PR", badges: ["GRADUAÇÃO"] },
  { status: "2014", titulo: "Ensino Médio", lugar: "Colégio Mater Dei", badges: ["CONCLUÍDO"] },
];

export const cvCursos: CvCard[] = [
  { status: "CERTIFICAÇÃO", titulo: "Inglês Avançado", lugar: "Certificação CNA / Cambridge", badges: ["CNA", "CAMBRIDGE"] },
  { status: "CURSO INTENSIVO", titulo: "Especialização em Marketing Digital", lugar: "USP — Universidade de São Paulo", badges: ["USP", "MARKETING DIGITAL"] },
  { status: "CURSO", titulo: "AI Training and Development", lugar: "Anthropic Dev Academy", badges: ["ANTHROPIC", "AI TRAINING"] },
  { status: "CURSO", titulo: "Webdesign", lugar: "Figma Partners", badges: ["WEBDESIGN"], selo: "figma" },
];

export const cvTotal = cvExperiencia.length + cvFormacao.length + cvCursos.length;
