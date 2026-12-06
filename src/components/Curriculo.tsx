import { memo, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { cvGrupos } from "../data/profile";

/** Marca do Figma, ao lado de Figma Partners. */
const FigmaMark = () => (
  <svg className="bt-mark" viewBox="0 0 38 57" aria-hidden="true">
    <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
    <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
    <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
    <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
    <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
  </svg>
);

/**
 * Currículo em lista, como no site do Benji Taylor: rótulo da seção à esquerda,
 * nome e cargo, período à direita e subitens com └. As linhas entram uma a uma,
 * saindo do desfoque, quando a seção aparece.
 */
export const Curriculo = memo(function Curriculo() {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setShown(true);
      setSettled(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!shown || settled) return;
    const id = window.setTimeout(() => setSettled(true), 1800);
    return () => window.clearTimeout(id);
  }, [shown, settled]);

  let i = 0;
  const next = () => ({ "--i": i++ }) as React.CSSProperties;

  return (
    <section ref={ref} className={`bt-cv${shown ? " is-shown" : ""}${settled ? " is-settled" : ""}`} id="curriculo" aria-label="Currículo de Fabio Silverio">
      {cvGrupos.map((g) => (
        <div key={g.titulo} className="bt-group">
          <h2 className="bt-label" style={next()}>{g.titulo}</h2>
          <ul className="bt-list">
            {g.itens.map((it) => (
              <li key={it.nome} className="bt-item" style={next()}>
                <div className="bt-row">
                  {it.href ? (
                    <a className="bt-name" href={it.href} target="_blank" rel="noopener noreferrer">
                      {it.nome}
                      <span className="bt-arrow" aria-hidden="true">↗</span>
                    </a>
                  ) : it.to ? (
                    <Link className="bt-name" to={it.to}>
                      {it.nome}
                      <span className="bt-arrow" aria-hidden="true">↗</span>
                    </Link>
                  ) : (
                    <span className="bt-name">
                      {it.selo === "figma" && <FigmaMark />}
                      {it.nome}
                    </span>
                  )}
                  {it.periodo && <span className="bt-meta">{it.periodo}</span>}
                </div>
                <p className="bt-sub">{it.papel}</p>
                {it.filhos?.map((f) => (
                  <div key={f.nome} className="bt-child">
                    <span className="bt-elbow" aria-hidden="true">└</span>
                    <div>
                      <div className="bt-row">
                        {f.href ? (
                          <a className="bt-name" href={f.href} target="_blank" rel="noopener noreferrer">
                            {f.nome}
                            <span className="bt-arrow" aria-hidden="true">↗</span>
                          </a>
                        ) : f.to ? (
                          <Link className="bt-name" to={f.to}>
                            {f.nome}
                            <span className="bt-arrow" aria-hidden="true">↗</span>
                          </Link>
                        ) : (
                          <span className="bt-name">{f.nome}</span>
                        )}
                        {f.periodo && <span className="bt-meta">{f.periodo}</span>}
                      </div>
                      <p className="bt-sub">{f.papel}</p>
                    </div>
                  </div>
                ))}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
});
