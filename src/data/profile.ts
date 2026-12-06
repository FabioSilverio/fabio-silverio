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
/** Currículo em lista, no estilo do site do Benji Taylor: nome, cargo embaixo, período à direita. */
export type CvItem = {
  nome: string;
  papel: string;
  periodo?: string;
  href?: string;
  to?: string;
  selo?: "figma";
  filhos?: { nome: string; papel: string; periodo?: string; href?: string; to?: string }[];
};

export const cvGrupos: { titulo: string; itens: CvItem[] }[] = [
  {
    titulo: "Experiência",
    itens: [
      { nome: "Pandora Tecnologia", papel: "Head de Marketing e Design", periodo: "Atual", href: "https://pandoratecnologia.com.br" },
      {
        nome: "Grafinorte / PlusPack Group",
        papel: "Diretor de Arte",
        filhos: [
          {
            nome: "Rebrand da logo",
            papel: "Nova identidade visual da Grafinorte",
            to: "/trabalhos/grafinorte",
          },
        ],
      },
      {
        nome: "MAB Fortuna Máquinas",
        papel: "Diretor de Marketing e Design",
        periodo: "Desde 2022",
        filhos: [{ nome: "Designer", papel: "Onde comecei, em 2022" }],
      },
      { nome: "Agência Doors", papel: "Designer · Londrina, PR" },
      { nome: "Agência Marcão Kareca", papel: "Designer Jr.", periodo: "2020 – 2022" },
      { nome: "Tribuna do Norte / TNonline", papel: "Redator e Editor de Vídeo", periodo: "2019 – 2020" },
      { nome: "Rede Massa – TV Tibagi", papel: "Redator/Jornalista (estágio)", periodo: "2017 – 2019" },
      { nome: "Commanders Uniformes", papel: "Assistente de Marketing", periodo: "2014 – 2017" },
    ],
  },
  {
    titulo: "Formação",
    itens: [
      { nome: "PUC PR", papel: "Design · Graduação", periodo: "Completo" },
      { nome: "Unopar", papel: "Jornalismo · Graduação", periodo: "Completo" },
      { nome: "Colégio Mater Dei", papel: "Ensino Médio", periodo: "2014" },
    ],
  },
  {
    titulo: "Cursos",
    itens: [
      { nome: "Anthropic Dev Academy", papel: "AI Training and Development" },
      { nome: "Figma Partners", papel: "Webdesign", selo: "figma" },
      { nome: "USP", papel: "Especialização em Marketing Digital", periodo: "Intensivo" },
      { nome: "CNA / Cambridge", papel: "Inglês Avançado", periodo: "Certificação" },
    ],
  },
];

export const cvTotal = cvGrupos.reduce((n, g) => n + g.itens.length, 0);
