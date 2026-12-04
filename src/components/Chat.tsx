import { AnimatePresence, motion } from "motion/react";
import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { answer, greeting, type Reply } from "../lib/bot";
import { ArrowUp, Lock } from "./Icons";

type Msg = { id: number; role: "bot" | "me"; text: string; suggestions?: string[]; done: boolean };

type Token = { kind: "text" | "bold" | "link" | "br"; text: string; href?: string };

/** Markdown mínimo: **negrito**, [link](url) e quebras de linha. */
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

const visibleLength = (src: string) => tokenize(src).reduce((n, t) => n + t.text.length, 0);

/** Renderiza só os primeiros `budget` caracteres, sem quebrar a formatação. */
function Rich({ src, budget }: { src: string; budget: number }) {
  let left = budget;
  const nodes: ReactNode[] = [];
  tokenize(src).forEach((t, i) => {
    if (left <= 0) return;
    const text = t.text.slice(0, left);
    left -= t.text.length;
    if (t.kind === "br") nodes.push(<br key={i} />);
    else if (t.kind === "bold") nodes.push(<strong key={i}>{text}</strong>);
    else if (t.kind === "link" && t.href) {
      nodes.push(
        t.href.startsWith("/") ? (
          <Link key={i} to={t.href}>{text}</Link>
        ) : (
          <a key={i} href={t.href} target="_blank" rel="noopener noreferrer">{text}</a>
        ),
      );
    } else nodes.push(<Fragment key={i}>{text}</Fragment>);
  });
  return <>{nodes}</>;
}

function Typing() {
  return (
    <motion.div
      className="msg msg--bot typing"
      layout
      initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.8, filter: "blur(4px)", transition: { duration: 0.12 } }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      aria-label="Digitando"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
        />
      ))}
    </motion.div>
  );
}

function Bubble({ msg, onStreamed }: { msg: Msg; onStreamed: (id: number) => void }) {
  const total = visibleLength(msg.text);
  const [shown, setShown] = useState(msg.role === "me" || msg.done ? total : 0);

  useEffect(() => {
    if (shown >= total) {
      if (!msg.done) onStreamed(msg.id);
      return;
    }
    // ~2 caracteres a cada 16ms: rápido, mas dá para ver escrevendo
    const id = requestAnimationFrame(() => setShown((s) => Math.min(total, s + 2 + Math.floor(s / 120))));
    return () => cancelAnimationFrame(id);
  }, [shown, total, msg.done, msg.id, onStreamed]);

  return (
    <motion.div
      className={`msg msg--${msg.role}`}
      layout="position"
      initial={{ opacity: 0, y: 12, scale: 0.94, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ type: "spring", stiffness: 520, damping: 34 }}
    >
      <Rich src={msg.text} budget={shown} />
    </motion.div>
  );
}

export function Chat({ start }: { start: boolean }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [value, setValue] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const started = useRef(false);

  const botSay = (reply: Reply, delay: number) => {
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { id: nextId.current++, role: "bot", text: reply.text, suggestions: reply.suggestions, done: false }]);
    }, delay);
  };

  useEffect(() => {
    if (!start || started.current) return;
    started.current = true;
    const t = window.setTimeout(() => botSay(greeting, 700), 250);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);

  // rola o histórico do chat (não a página) até a última mensagem
  useEffect(() => {
    const el = logRef.current;
    if (!el) return;
    const id = requestAnimationFrame(() => el.scrollTo({ top: el.scrollHeight, behavior: "smooth" }));
    return () => cancelAnimationFrame(id);
  });

  const onStreamed = (id: number) => setMsgs((m) => m.map((x) => (x.id === id ? { ...x, done: true } : x)));

  const ask = (q: string) => {
    const text = q.trim();
    if (!text || typing) return;
    setMsgs((m) => [...m.map((x) => ({ ...x, suggestions: undefined })), { id: nextId.current++, role: "me", text, done: true }]);
    setValue("");
    botSay(answer(text), 380 + Math.random() * 320);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(value);
  };

  const last = msgs[msgs.length - 1];
  const chips = last?.role === "bot" && last.done && !typing ? last.suggestions : undefined;
  const canSend = value.trim().length > 0 && !typing;

  return (
    <motion.section
      className="chat"
      aria-label="Converse com o assistente do Fabio"
      initial={{ opacity: 0, y: 16, scale: 0.985, filter: "blur(8px)" }}
      animate={start ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : undefined}
      transition={{ type: "spring", stiffness: 200, damping: 26 }}
    >
      <div className="chat__top">
        <div className="chat__who">
          <span className="chat__avatar">
            <img src="/img/icone-128.png" alt="" />
            <span className="chat__status" />
          </span>
          <span>
            Assistente do Fabio
            <span className="chat__badge" style={{ display: "flex" }}>
              <Lock /> IA local, no seu navegador
            </span>
          </span>
        </div>
      </div>

      <div className="chat__log" ref={logRef} role="log" aria-live="polite">
        {msgs.map((m) => (
          <Bubble key={m.id} msg={m} onStreamed={onStreamed} />
        ))}
        <AnimatePresence>{typing && <Typing key="typing" />}</AnimatePresence>
        <AnimatePresence>
          {chips && (
            <motion.div className="suggest" key={`s-${last.id}`} initial="hidden" animate="show" exit={{ opacity: 0 }} variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
              {chips.map((s) => (
                <motion.button
                  type="button"
                  key={s}
                  onClick={() => ask(s)}
                  variants={{
                    hidden: { opacity: 0, y: 6, scale: 0.9, filter: "blur(4px)" },
                    show: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", transition: { type: "spring", stiffness: 500, damping: 30 } },
                  }}
                  whileTap={{ scale: 0.94 }}
                >
                  {s}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <form className="chat__form" onSubmit={submit}>
        <label htmlFor="chat-input" className="sr-only">Sua pergunta</label>
        <input
          id="chat-input"
          className="chat__input"
          placeholder="Pergunte sobre o Fabio…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          enterKeyHint="send"
        />
        <motion.button
          type="submit"
          className="chat__send"
          disabled={!canSend}
          aria-label="Enviar"
          animate={{ scale: canSend ? 1 : 0.86, opacity: canSend ? 1 : 0.25 }}
          whileTap={canSend ? { scale: 0.88 } : undefined}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
        >
          <ArrowUp />
        </motion.button>
      </form>
    </motion.section>
  );
}
