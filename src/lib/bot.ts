// Assistente local: roda 100% no navegador, sem API e sem download de modelo.
// Cada intenção tem gatilhos; a pergunta é normalizada, tokenizada e pontuada
// por sobreposição de termos (com prefixo para aceitar plural e conjugação).

export type Reply = { text: string; suggestions?: string[] };

type Intent = {
  id: string;
  triggers: string[];
  answer: string;
  suggestions?: string[];
};

const STOP = new Set(
  "o a os as um uma de do da dos das e em no na nos nas pra para por com que qual quais quem como voce vc ele seu sua me eu te ta tem e ja mais muito sobre isso esse essa ai la".split(" "),
);

export function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const tokens = (s: string) => normalize(s).split(" ").filter((t) => t.length > 1 && !STOP.has(t));

const intents: Intent[] = [
  {
    id: "saudacao",
    triggers: ["oi", "ola", "bom dia", "boa tarde", "boa noite", "eai", "salve", "hey", "hello"],
    answer:
      "Oi! Este assistente roda aqui no seu navegador e responde sobre o meu trabalho. Pergunte o que eu faço, onde trabalho ou como falar comigo.",
    suggestions: ["O que o Fabio faz?", "Currículo", "Como contratar?"],
  },
  {
    id: "faz",
    triggers: ["faz", "faco", "trabalha com", "area", "profissao", "quem e", "fabio", "servicos", "sobre", "apresenta", "resumo", "bio"],
    answer:
      "Trabalho com **design, edição de vídeo e AI training**. Hoje sou **Head de Marketing e Design na Pandora Tecnologia** e crio o **fabiosofias**, meu projeto de vídeos, reels e lives de filosofia.",
    suggestions: ["Experiência", "Ver trabalhos", "Ferramentas"],
  },
  {
    id: "pandora",
    triggers: ["pandora", "atual", "hoje", "empresa", "emprego", "trabalha onde", "onde trabalha", "head", "sisweb", "fiscal", "pdv", "apucarana"],
    answer:
      "Sou **Head de Marketing e Design na Pandora Tecnologia**, empresa de sistemas fiscais e PDV de Apucarana (PR). Cuido de marca, campanhas, social media, vídeos e landing pages. Conheça em [pandoratecnologia.com.br](https://pandoratecnologia.com.br/) ou no [@pandoratecnologia](https://www.instagram.com/pandoratecnologia/).",
    suggestions: ["E antes da Pandora?", "Ver trabalhos"],
  },
  {
    id: "fabiosofias",
    triggers: ["fabiosofias", "filosofia", "tomas", "aquino", "aristoteles", "byung", "live", "lives", "obs"],
    answer:
      "O **fabiosofias** é meu projeto autoral de filosofia: reels sobre Tomás de Aquino, Aristóteles e Byung-Chul Han, carrosséis e lives no OBS com vinhetas animadas em Remotion.",
    suggestions: ["AI Training", "Ver trabalhos"],
  },
  {
    id: "experiencia",
    triggers: ["experiencia", "curriculo", "cv", "carreira", "antes", "trajetoria", "cargos", "historico", "grafinorte", "pluspack", "arte", "mab", "fortuna", "doors", "agencia", "londrina", "diretor", "designer", "marcao", "kareca", "tribuna", "tnonline", "jornal", "massa", "tibagi", "commanders", "uniformes"],
    answer:
      "Minha trajetória:\n• **Head de Marketing e Design** na Pandora Tecnologia (atual)\n• **Diretor de Arte** na Grafinorte / PlusPack Group (rebrand da logo)\n• **Diretor de Marketing e Design** na MAB Fortuna Máquinas (entrei em 2022 como Designer)\n• **Designer** na Agência Doors, em Londrina\n• **Designer Jr.** na Agência Marcão Kareca (2020–2022)\n• **Redator e Editor de Vídeo** na Tribuna do Norte/TNonline (2019–2020)\n• **Estágio de Redator/Jornalista** na Rede Massa – TV Tibagi (2017–2019)\n• **Assistente de Marketing** na Commanders Uniformes (2014–2017)\n[Ver currículo](/#curriculo)",
    suggestions: ["Formação", "Behance", "Como contratar?"],
  },
  {
    id: "formacao",
    triggers: ["formacao", "faculdade", "graduacao", "estudou", "estuda", "curso", "cursos", "puc", "unopar", "jornalismo", "usp", "ingles", "cambridge", "cna", "escola", "mater", "anthropic", "figma", "webdesign", "certificado"],
    answer:
      "Sou formado em **Design** pela PUC PR e em **Jornalismo** pela Unopar. Fiz **Especialização em Marketing Digital** (curso intensivo da USP), **AI Training and Development** na Anthropic Dev Academy, **Webdesign** pelo Figma Partners e tenho **Inglês Avançado** com certificação CNA/Cambridge. [Ver formação](/#curriculo)",
    suggestions: ["Experiência", "Ver trabalhos"],
  },
  {
    id: "behance",
    triggers: ["behance", "victor", "felipe", "grafinorte", "pluspack", "baudelaire", "cristal", "sete", "logo", "logos", "rebranding", "sakana", "bear", "cartoon", "casimiro", "post malone", "apucarana"],
    answer:
      "No Behance estão projetos que liderei, como o rebranding da **Grafinorte** (a logo nova é minha), Pluspack, Baudelaire Cookies, Cristal Sete, Pesqueiro Sakaná, The Bear, Cartoon Network e Apucarana 80 anos. [Ver Behance](/?area=behance#behance)",
    suggestions: ["Design", "Experiência"],
  },
  {
    id: "video",
    triggers: ["video", "edicao", "editar", "edita", "reels", "reel", "corte", "vertical", "youtube", "tiktok", "shorts", "montagem", "motion"],
    answer:
      "Faço **edição de vídeo, motion design e reels verticais** com foco em storytelling, muitos sobre filosofia. [Ver vídeos](/?area=video#trabalhos)",
    suggestions: ["Design", "AI Training"],
  },
  {
    id: "design",
    triggers: ["design", "carrossel", "carrosseis", "arte", "identidade", "marca", "branding", "post", "social", "grafico", "landing", "embalagem", "site"],
    answer:
      "No design faço **direção de arte, branding, carrosséis e landing pages**, misturando design, cinema e cultura pop. [Ver design](/?area=design#trabalhos)",
    suggestions: ["Edição de vídeo", "Ferramentas"],
  },
  {
    id: "ia",
    triggers: ["ia", "ai", "inteligencia", "artificial", "training", "treinamento", "elevenlabs", "remotion", "narracao", "gerado", "automacao", "codigo"],
    answer:
      "Em **AI Training** estão os trabalhos feitos com IA: narração no **ElevenLabs**, arte com IA e animação em código no **Remotion**, como \"As Cinco Vias — Tomás de Aquino\" e as vinhetas da live. [Ver AI Training](/?area=ai#ai-training)",
    suggestions: ["Ferramentas", "Ver trabalhos"],
  },
  {
    id: "ferramentas",
    triggers: ["ferramenta", "ferramentas", "software", "programa", "usa", "stack", "habilidade", "habilidades", "competencia", "competencias", "skills", "sabe", "estrategia", "marketing", "lideranca"],
    answer:
      "Minhas habilidades: estratégia de marketing, direção de arte, branding, social media, edição de vídeo, motion design, storytelling e liderança de time criativo. Na produção uso **Remotion**, **ElevenLabs**, IA generativa e **OBS**.",
    suggestions: ["Ver trabalhos", "Como contratar?"],
  },
  {
    id: "trabalhos",
    triggers: ["trabalhos", "portfolio", "projetos", "exemplos", "mostra", "ver", "cases", "job", "jobs"],
    answer: "Tem reels, carrosséis, peças feitas com IA e os projetos de branding do Behance. [Ver trabalhos](/#trabalhos)",
    suggestions: ["Edição de vídeo", "Behance", "AI Training"],
  },
  {
    id: "contato",
    triggers: ["contato", "contratar", "contrato", "orcamento", "preco", "valor", "freela", "freelance", "falar", "email", "instagram", "insta", "whatsapp", "chamar", "dm", "faaretz"],
    answer:
      "Fale comigo direto pelo Instagram: [@faaretz](https://www.instagram.com/faaretz/). Conte o projeto, o prazo e o formato.",
    suggestions: ["O que o Fabio faz?", "Ver trabalhos"],
  },
  {
    id: "local",
    triggers: ["onde mora", "cidade", "mora", "parana", "localizacao", "remoto"],
    answer: "Estou no **Paraná** e também trabalho à distância.",
    suggestions: ["Como contratar?"],
  },
  {
    id: "bot",
    triggers: ["voce e", "robo", "bot", "chatgpt", "modelo", "como funciona", "local", "privacidade"],
    answer:
      "Este assistente roda inteiro no seu navegador, sem servidor e sem guardar o que você escreve. Por isso responde rápido, mas só sobre o meu trabalho.",
    suggestions: ["O que o Fabio faz?"],
  },
  {
    id: "obrigado",
    triggers: ["obrigado", "obrigada", "valeu", "vlw", "thanks", "top", "massa", "show"],
    answer: "Imagina! Se quiser conversar, me chama no [@faaretz](https://www.instagram.com/faaretz/).",
  },
];

const prepared = intents.map((it) => ({
  ...it,
  phrases: it.triggers.map(normalize),
  words: new Set(it.triggers.flatMap(tokens)),
}));

const fallback: Reply = {
  text: "Essa eu não sei responder. Pergunte sobre meus projetos, minha experiência, as ferramentas que uso ou como falar comigo (@faaretz).",
  suggestions: ["O que o Fabio faz?", "Experiência", "Como contratar?"],
};

export function answer(question: string): Reply {
  const q = normalize(question);
  const qt = tokens(question);
  let best: { score: number; it: (typeof prepared)[number] } | null = null;

  for (const it of prepared) {
    let score = 0;
    for (const p of it.phrases) if (p.includes(" ") && q.includes(p)) score += 3;
    for (const t of qt) {
      for (const w of it.words) {
        if (t === w) score += 2;
        else if (t.length > 3 && w.length > 3 && (t.startsWith(w.slice(0, 4)) || w.startsWith(t.slice(0, 4)))) score += 1;
      }
    }
    if (q.length <= 6 && it.phrases.includes(q)) score += 4;
    if (!best || score > best.score) best = { score, it };
  }

  if (!best || best.score < 2) return fallback;
  return { text: best.it.answer, suggestions: best.it.suggestions };
}

export const greeting: Reply = {
  text: "Oi! Sou o Fabio, ou quase: este assistente roda no seu navegador e responde sobre o meu trabalho. Pergunte o que quiser ou toque numa habilidade.",
};
