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
      "Oi! Sou o assistente do Fabio e rodo aqui no seu navegador. Posso contar o que ele faz, onde trabalha, quais ferramentas usa ou como falar com ele.",
    suggestions: ["O que o Fabio faz?", "Onde ele trabalha?", "Como contratar?"],
  },
  {
    id: "faz",
    triggers: ["faz", "trabalha com", "area", "profissao", "quem e", "fabio", "servicos", "sobre", "apresenta", "resumo", "bio"],
    answer:
      "O Fabio trabalha com **marketing, design e vídeo**. Hoje é **Head de Marketing e Design na Pandora Tecnologia**. Além disso cria conteúdo de filosofia no **fabiosofias**, edita vídeos verticais e produz peças com IA (narração, arte e animação em Remotion).",
    suggestions: ["Experiência", "Ver trabalhos", "Ferramentas"],
  },
  {
    id: "pandora",
    triggers: ["pandora", "atual", "hoje", "empresa", "emprego", "trabalha onde", "onde trabalha", "head", "sisweb", "fiscal"],
    answer:
      "Ele é **Head de Marketing e Design na Pandora Tecnologia**, empresa de Apucarana (PR) que faz o SISWEB: emissão fiscal, PDV, estoque e financeiro para pequenas empresas. Cuida de marca, campanhas, social media, vídeos e landing pages. [Ver a Pandora](/experiencia/pandora)",
    suggestions: ["E antes da Pandora?", "Ver trabalhos"],
  },
  {
    id: "experiencia",
    triggers: ["experiencia", "curriculo", "cv", "carreira", "antes", "trajetoria", "cargos", "historico", "mab", "fortuna", "doors", "agencia", "londrina", "diretor", "designer"],
    answer:
      "Resumo da trajetória:\n• **Head de Marketing e Design** na Pandora Tecnologia (atual)\n• **Diretor de Marketing e Design** na MAB Fortuna\n• **Designer** na Agência Doors, em Londrina\n• Criador do **fabiosofias**\n[Ver experiência completa](/experiencia)",
    suggestions: ["Pandora Tecnologia", "Ferramentas", "Como contratar?"],
  },
  {
    id: "video",
    triggers: ["video", "edicao", "editar", "edita", "reels", "reel", "corte", "vertical", "youtube", "tiktok", "shorts", "montagem"],
    answer:
      "Na edição de vídeo ele faz **reels e vídeos verticais** com ritmo, legenda e narrativa, muitos sobre filosofia (Aristóteles, Tomás de Aquino, Byung-Chul Han). [Ver vídeos](/trabalhos?area=video)",
    suggestions: ["Design", "AI Training"],
  },
  {
    id: "design",
    triggers: ["design", "designer", "carrossel", "carrosseis", "arte", "identidade", "marca", "branding", "post", "social", "grafico"],
    answer:
      "No design ele faz **direção de arte, branding e carrosséis** editoriais, misturando design, cinema e cultura pop. [Ver design](/trabalhos?area=design)",
    suggestions: ["Edição de vídeo", "Ferramentas"],
  },
  {
    id: "ia",
    triggers: ["ia", "ai", "inteligencia", "artificial", "training", "treinamento", "elevenlabs", "remotion", "narracao", "gerado", "automacao", "codigo", "obs", "live"],
    answer:
      "Em **AI Training** entram os trabalhos feitos com IA: narração gerada no **ElevenLabs**, arte com IA e animação em código no **Remotion**, como as vinhetas da live do fabiosofias que rodam no OBS. [Ver AI Training](/trabalhos?area=ai)",
    suggestions: ["Ferramentas", "Ver trabalhos"],
  },
  {
    id: "ferramentas",
    triggers: ["ferramenta", "ferramentas", "software", "programa", "usa", "stack", "habilidade", "habilidades", "competencia", "competencias", "skills", "sabe"],
    answer:
      "Habilidades principais: estratégia de marketing, direção de arte, branding, social media, edição de vídeo, motion design e storytelling. Na produção usa **Remotion**, **ElevenLabs**, IA generativa e **OBS** para lives.",
    suggestions: ["Ver trabalhos", "Como contratar?"],
  },
  {
    id: "trabalhos",
    triggers: ["trabalhos", "portfolio", "projetos", "exemplos", "mostra", "ver", "cases", "job", "jobs"],
    answer:
      "Tem vídeos, carrosséis de design e peças com IA, todos com prévia. [Abrir trabalhos](/trabalhos)",
    suggestions: ["Edição de vídeo", "Design", "AI Training"],
  },
  {
    id: "contato",
    triggers: ["contato", "contratar", "contrato", "orcamento", "preco", "valor", "freela", "freelance", "falar", "email", "instagram", "insta", "whatsapp", "chamar", "dm", "disponivel"],
    answer:
      "O jeito mais rápido é mandar uma DM no Instagram: [@faaretz](https://www.instagram.com/faaretz/). Conte o projeto, o prazo e o formato que ele te responde por lá.",
    suggestions: ["O que o Fabio faz?", "Ver trabalhos"],
  },
  {
    id: "local",
    triggers: ["onde mora", "cidade", "mora", "parana", "apucarana", "localizacao", "remoto"],
    answer: "Ele está no **Paraná**, e trabalha também à distância.",
    suggestions: ["Como contratar?"],
  },
  {
    id: "bot",
    triggers: ["voce e", "robo", "bot", "chatgpt", "modelo", "como funciona", "local", "privacidade"],
    answer:
      "Sou um assistente local: rodo inteiro no seu navegador, sem servidor e sem guardar nada do que você escreve. Por isso respondo rápido, mas só sobre o Fabio.",
    suggestions: ["O que o Fabio faz?"],
  },
  {
    id: "obrigado",
    triggers: ["obrigado", "obrigada", "valeu", "vlw", "thanks", "top", "massa", "show"],
    answer: "Imagina! Se quiser falar com ele, é só chamar no [@faaretz](https://www.instagram.com/faaretz/).",
  },
];

const prepared = intents.map((it) => ({
  ...it,
  phrases: it.triggers.map(normalize),
  words: new Set(it.triggers.flatMap(tokens)),
}));

const fallback: Reply = {
  text: "Essa eu não sei responder. Posso falar sobre o trabalho do Fabio, a experiência dele, as ferramentas que ele usa ou como contratar.",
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
  text: "Oi! Sou o assistente do Fabio e rodo aqui no seu navegador. Pergunte o que ele faz, onde trabalha ou como contratar.",
  suggestions: ["O que o Fabio faz?", "Experiência", "Pandora Tecnologia", "Como contratar?"],
};
