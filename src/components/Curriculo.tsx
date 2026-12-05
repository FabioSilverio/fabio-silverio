import { useEffect, useRef, useState } from "react";
import { cvCursos, cvExperiencia, cvFormacao, type CvCard } from "../data/profile";

type Tab = "exp" | "edu" | "courses";

const tabs: { key: Tab; label: string; n: number }[] = [
  { key: "exp", label: "Experiência", n: cvExperiencia.length },
  { key: "edu", label: "Formação", n: cvFormacao.length },
  { key: "courses", label: "Cursos", n: cvCursos.length },
];

const pad = (n: number) => String(n).padStart(2, "0");
const FIRST_YEAR = 2014;

/** Selo Figma Partners: a marca do Figma com o nome do programa. */
const FigmaSeal = () => (
  <span className="cv-seal" title="Figma Partners">
    <svg viewBox="0 0 38 57" aria-hidden="true">
      <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
      <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
      <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
      <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
      <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
    </svg>
    <span>Figma<br />Partner</span>
  </span>
);

/**
 * Currículo do design do Juice: ao entrar na tela, um laser corre a linha,
 * o título sobe da máscara, o contador de anos corre de 2014 até ATUAL e
 * cada linha cai em 3D, uma depois da outra. Trocar de aba repete a entrada.
 */
export function Curriculo() {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [tab, setTab] = useState<Tab>("exp");
  const [cascade, setCascade] = useState<{ tab: Tab; n: number }>({ tab: "exp", n: 0 });
  const [year, setYear] = useState<number | "ATUAL">(FIRST_YEAR);
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  // entra quando a seção aparece
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // contador de anos: 2014 → ATUAL
  useEffect(() => {
    if (!revealed) return;
    const target = new Date().getFullYear();
    let y = FIRST_YEAR;
    const id = window.setInterval(() => {
      y++;
      if (y >= target) {
        setYear("ATUAL");
        window.clearInterval(id);
      } else setYear(y);
    }, 70);
    return () => window.clearInterval(id);
  }, [revealed]);

  // entrada em cascata das linhas da aba aberta
  useEffect(() => {
    if (!revealed) return;
    const timers = Array.from({ length: 12 }, (_, i) => window.setTimeout(() => setCascade({ tab, n: i + 1 }), 60 + i * 75));
    return () => timers.forEach(window.clearTimeout);
  }, [revealed, tab]);

  // a aba nova começa sem linhas entradas, então nada pisca antes da cascata
  const entered = cascade.tab === tab ? cascade.n : 0;

  const toggle = (i: number) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const cards = (list: CvCard[], two?: boolean) => (
    <div className={`cv-edu-grid${two ? " cv-edu-grid--two" : ""}`}>
      {list.map((c, i) => (
        <article key={c.titulo} className={`cv-edu-card${i < entered ? " entered" : ""}`}>
          {c.selo === "figma" && <FigmaSeal />}
          <div>
            <span className="cv-edu-status">{c.status}</span>
            <h3 className="cv-edu-title">{c.titulo}</h3>
            <p className="cv-edu-place">{c.lugar}</p>
          </div>
          <div className="cv-links">
            {c.badges.map((b) => (
              <span key={b} className="exp-badge">{b}</span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <section ref={ref} className={`cv-section${revealed ? " is-revealed" : ""}`} id="curriculo" aria-label="Currículo de Fabio Silverio">
      <div className="cv-laser-rule" aria-hidden="true">
        <div className="cv-laser-beam"></div>
      </div>

      <div className="cv-stage-header">
        <div className="cv-title-block">
          <div className="cv-kicker-row">
            <span className="cv-live-dot" aria-hidden="true"></span>
            <span className="cv-kicker">DOSSIÊ INTERATIVO · TRAJETÓRIA PROFISSIONAL</span>
          </div>
          <div className="cv-heading-mask">
            <h2 className="cv-heading">Currículo <span>/ 2014 — Atual</span></h2>
          </div>
        </div>

        <div className="cv-year-ticker" aria-label="Linha do tempo de 2014 até hoje">
          <span>2014</span>
          <span>→</span>
          <span className="red-num">{year}</span>
        </div>
      </div>

      <div className="cv-controls-bar">
        <div className="cv-tabs" role="tablist" aria-label="Seções do currículo">
          {tabs.map((t) => (
            <button
              key={t.key}
              className={`cv-tab${tab === t.key ? " active" : ""}`}
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => {
                setRevealed(true);
                setTab(t.key);
              }}
            >
              {t.label} <span className="tab-count">{pad(t.n)}</span>
            </button>
          ))}
        </div>

        <div className="cv-meta-chips">
          <span className="cv-chip">10+ ANOS</span>
          <span className="cv-chip">APUCARANA · LONDRINA</span>
          <span className="cv-chip">PUC PR · USP</span>
        </div>
      </div>

      {tab === "exp" && (
        <div className="cv-panel active" role="tabpanel">
          <div className="cv-deck">
            {cvExperiencia.map((r, i) => {
              const hasBody = !!(r.desc || r.badges?.length);
              const isOpen = hasBody && open.has(i);
              const head = (
                <>
                  <span className={`cv-period${r.atual ? " cv-period--current" : ""}`}>{r.periodo}</span>
                  <div className="cv-main-info">
                    <h3 className="cv-role">{r.cargo}</h3>
                    <p className="cv-org">{r.org}</p>
                  </div>
                  {hasBody ? <span className="cv-chevron" aria-hidden="true">+</span> : <span aria-hidden="true" />}
                </>
              );
              return (
                <article key={r.org} className={`cv-row${isOpen ? " open" : ""}${i < entered ? " entered" : ""}`}>
                  {hasBody ? (
                    <button className="cv-row-trigger" type="button" aria-expanded={isOpen} onClick={() => toggle(i)}>
                      {head}
                    </button>
                  ) : (
                    <div className="cv-row-trigger">{head}</div>
                  )}
                  {hasBody && (
                    <div className="cv-row-body">
                      <div className="cv-row-inner">
                        <div className="cv-row-content">
                          {r.desc && <p className="cv-desc">{r.desc}</p>}
                          {!!r.badges?.length && (
                            <div className="cv-links">
                              {r.badges.map((b) =>
                                b.href ? (
                                  <a key={b.label} href={b.href} target="_blank" rel="noopener noreferrer" className="exp-badge">{b.label}</a>
                                ) : (
                                  <span key={b.label} className="exp-badge">{b.label}</span>
                                ),
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {tab === "edu" && (
        <div className="cv-panel active" role="tabpanel">
          {cards(cvFormacao)}
        </div>
      )}

      {tab === "courses" && (
        <div className="cv-panel active" role="tabpanel">
          {cards(cvCursos, true)}
        </div>
      )}
    </section>
  );
}
