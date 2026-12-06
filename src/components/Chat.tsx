import { Fragment, memo, useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { skills } from "../data/profile";
import { answer, greeting } from "../lib/bot";

type Msg = { id: number; role: "bot" | "user"; text: string; done: boolean };
type Token = { kind: "text" | "bold" | "link" | "br"; text: string; href?: string };

/** Markdown mínimo das respostas: **negrito**, [link](url) e quebra de linha. */
function tokenize(src: string): Token[] {
  const out: Token[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)|\n/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push({ kind: "text", text: src.slice(last, m.index) });
    if (m[1]) out.push({ kind: "bold", text: m[1] });
    else if (m[2]) out.push({ kind: "link", text: m[2], href: m[3] });
    else out.push({ kind: "br", text: "\n" });
    last = re.lastIndex;
  }
  if (last < src.length) out.push({ kind: "text", text: src.slice(last) });
  return out;
}

function Rich({ tokens, budget }: { tokens: Token[]; budget: number }) {
  let left = budget;
  const nodes: ReactNode[] = [];
  for (let i = 0; i < tokens.length; i++) {
    if (left <= 0) break;
    const t = tokens[i];
    const text = t.text.slice(0, left);
    left -= t.text.length;
    if (t.kind === "br") nodes.push(<br key={i} />);
    else if (t.kind === "bold") nodes.push(<strong key={i}>{text}</strong>);
    else if (t.kind === "link" && t.href)
      nodes.push(
        t.href.startsWith("/") ? (
          <Link key={i} to={t.href} className="chat-link">{text}</Link>
        ) : (
          <a key={i} href={t.href} target="_blank" rel="noopener noreferrer" className="chat-link">{text}</a>
        ),
      );
    else nodes.push(<Fragment key={i}>{text}</Fragment>);
  }
  return <>{nodes}</>;
}

/** Resposta do bot aparecendo como se estivesse sendo digitada. */
const Bubble = memo(function Bubble({ msg, onDone }: { msg: Msg; onDone: (id: number) => void }) {
  const tokens = useMemo(() => tokenize(msg.text), [msg.text]);
  const total = useMemo(() => tokens.reduce((n, t) => n + t.text.length, 0), [tokens]);
  const [shown, setShown] = useState(msg.done ? total : 0);

  useEffect(() => {
    if (shown >= total) {
      if (!msg.done) onDone(msg.id);
      return;
    }
    let last = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const dt = now - last;
      if (dt < 28) {
        raf = requestAnimationFrame(step);
        return;
      }
      last = now;
      const frames = Math.max(1, Math.round(dt / 16.67));
      setShown((s) => Math.min(total, s + (2 + Math.floor(s / 120)) * frames));
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [shown, total, msg.done, msg.id, onDone]);

  return (
    <div className={`chat-msg ${msg.role === "user" ? "chat-msg--user" : "chat-msg--bot"}`}>
      <Rich tokens={tokens} budget={shown} />
    </div>
  );
});

const quick = [
  { label: "CURRÍCULO", ask: "Qual é o currículo do Fabio?" },
  { label: "PANDORA TECNOLOGIA", ask: "Me fale sobre a Pandora Tecnologia" },
  { label: "BEHANCE", ask: "Quais projetos fez no Behance com o Victor Felipe?" },
  { label: "CONTATO", ask: "Como entrar em contato?" },
];

const marqueeItems = [...skills, ...skills];

export const ChatZone = memo(function ChatZone({ start }: { start: boolean }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [value, setValue] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const greeted = useRef(false);

  // pausa o letreiro infinito quando ele sai da tela
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.removeAttribute("data-offscreen");
      else el.setAttribute("data-offscreen", "true");
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const botSay = useCallback((text: string, delay: number) => {
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { id: nextId.current++, role: "bot", text, done: false }]);
    }, delay);
  }, []);

  // a primeira mensagem aparece quando a entrada da página termina
  useEffect(() => {
    if (!start || greeted.current) return;
    greeted.current = true;
    botSay(greeting.text, 650);
  }, [start, botSay]);

  useEffect(() => {
    const el = box.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing]);

  const onDone = useCallback((id: number) => setMsgs((m) => m.map((x) => (x.id === id ? { ...x, done: true } : x))), []);

  const ask = useCallback(
    (q: string) => {
      const text = q.trim();
      if (!text) return;
      setMsgs((m) => [...m, { id: nextId.current++, role: "user", text, done: true }]);
      botSay(answer(text).text, 260 + Math.random() * 240);
    },
    [botSay],
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    setValue("");
    ask(v);
  };

  return (
    <section className="chatbot-zone" id="chatbot" aria-label="Habilidades e Assistente IA">
      <div ref={marqueeRef} className="skills-marquee-wrap" aria-label="Habilidades e competências" data-swipe-ignore>
        <div className="skills-marquee-track">
          {marqueeItems.map((s, i) => (
            <button key={i} className="cap-pill" onClick={() => ask(s)} tabIndex={i >= skills.length ? -1 : undefined} aria-hidden={i >= skills.length || undefined}>
              {s.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="chatbot-panel">
        <div className="chat-header">
          <span className="chat-question">Como posso ajudar no seu projeto?</span>
          <button className="chat-close" aria-label="Limpar conversa" title="Limpar conversa" onClick={() => setMsgs([])}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div className="chat-messages" ref={box} aria-live="polite">
          {msgs.map((m) => (
            <Bubble key={m.id} msg={m} onDone={onDone} />
          ))}
          {typing && (
            <div className="chat-msg chat-msg--bot chat-typing" aria-label="Digitando">
              <span /><span /><span />
            </div>
          )}
        </div>
        <div className="chat-quick-stack">
          {quick.map((q) => (
            <button key={q.label} className="cap-pill" onClick={() => ask(q.ask)}>{q.label}</button>
          ))}
        </div>
        <form className="chat-input-row" onSubmit={submit}>
          <input
            type="text"
            className="chat-input"
            placeholder="Pergunte sobre meu currículo, Behance, IA..."
            autoComplete="off"
            enterKeyHint="send"
            aria-label="Sua pergunta"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button type="submit" className="chat-send" aria-label="Enviar mensagem">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </form>
      </div>
    </section>
  );
});
