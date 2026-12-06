import { lazy, memo, Suspense, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ShellFrame } from "../components/ShellFrame";
import { eyebrow } from "../components/WorkCard";
import { areaLabel, works } from "../data/profile";
import { NotFound } from "./NotFound";

const Carousel = lazy(() => import("../components/Carousel"));

function LazyEmbed({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setVisible(true);
        io.disconnect();
      },
      { rootMargin: "350px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="detail-embed" ref={box}>
      {visible && <iframe src={src} title={title} loading="lazy" allow="autoplay; fullscreen" allowFullScreen />}
    </div>
  );
}

/** Projeto do Behance: as imagens empilhadas, como no Behance, entrando ao rolar via GPU (sem blur por quadro). */
function Stack({ slides, embeds, title }: { slides: string[]; embeds?: string[]; title: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const targets = root.querySelectorAll<HTMLImageElement>("img.detail-stack-img:not(.is-visible)");
    if (!targets.length) return;
    if (!("IntersectionObserver" in window)) {
      targets.forEach((img) => img.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "120px 0px -6% 0px" },
    );
    targets.forEach((img) => io.observe(img));
    return () => io.disconnect();
  }, [slides]);

  return (
    <div className="detail-stack" ref={rootRef}>
      {slides.map((s, n) => (
        <img
          key={s}
          src={s}
          alt={`${title}, imagem ${n + 1} de ${slides.length}`}
          className={`detail-stack-img${n === 0 ? " is-visible" : ""}`}
          loading={n < 2 ? "eager" : "lazy"}
          fetchPriority={n === 0 ? "high" : undefined}
          decoding="async"
        />
      ))}
      {embeds?.map((src, n) => (
        <LazyEmbed key={src} src={src} title={`${title}, vídeo ${n + 1}`} />
      ))}
    </div>
  );
}

export const WorkDetail = memo(function WorkDetail() {
  const { id } = useParams();
  const idx = works.findIndex((w) => w.id === id);
  const work = works[idx];
  if (!work) return <NotFound />;
  const prev = works[(idx - 1 + works.length) % works.length];
  const next = works[(idx + 1) % works.length];

  const warm = (w: typeof work) => {
    if (w.tipo === "galeria") import("../components/Carousel");
    const s = w.slides[0] ?? w.capa;
    if (!s) return;
    const img = new Image();
    img.decoding = "async";
    img.src = s;
  };

  return (
    <ShellFrame>
      <section className="project-section detail">
        <div className="card-eyebrow">
          {eyebrow(work)} · {areaLabel[work.area]}
          {work.duracao ? ` · ${work.duracao}` : ""}
        </div>
        <h1 className="section-heading detail-title">{work.titulo}</h1>
        <div className="section-rule"></div>

        {work.tipo === "behance" ? (
          <Stack key={work.id} slides={work.slides} embeds={work.embeds} title={work.titulo} />
        ) : work.tipo === "video" && work.player ? (
          <div className="detail-frame">
            <video src={work.player} poster={work.capa} controls playsInline preload="metadata" />
          </div>
        ) : (
          <Suspense
            fallback={
              <div className="detail-carousel">
                <div className="detail-frame detail-frame--slides">
                  <div className="detail-slide">
                    {work.slides[0] && <img src={work.slides[0]} alt={work.titulo} fetchPriority="high" decoding="async" />}
                  </div>
                </div>
              </div>
            }
          >
            <Carousel key={work.id} slides={work.slides} title={work.titulo} />
          </Suspense>
        )}

        {(work.texto || (work.descricao && work.descricao !== work.titulo)) && <p className="contact-line detail-desc">{work.texto ?? work.descricao}</p>}
        {work.nota && <p className="contact-line detail-desc detail-note">{work.nota}</p>}

        <div className="exp-links detail-links">
          {work.colab && <span className="exp-badge">COM {work.colab.toUpperCase()}</span>}
          {work.link && (
            <a href={work.link} target="_blank" rel="noopener noreferrer" className="exp-badge">VER NO {work.area === "behance" ? "BEHANCE" : "INSTAGRAM"} ↗</a>
          )}
          <Link to={`/?area=${work.area}#${work.area === "ai" ? "ai-training" : work.area === "behance" ? "behance" : "trabalhos"}`} className="exp-badge">{work.area === "behance" ? "MAIS DO BEHANCE" : `MAIS DE ${areaLabel[work.area].toUpperCase()}`}</Link>
        </div>

        <nav className="detail-pager" aria-label="Outros trabalhos">
          <Link to={`/trabalhos/${prev.id}`} className="project-card" onMouseEnter={() => warm(prev)} onTouchStart={() => warm(prev)}>
            <div className="card-eyebrow">Anterior</div>
            <h3 className="card-title">{prev.titulo}</h3>
          </Link>
          <Link to={`/trabalhos/${next.id}`} className="project-card detail-pager__next" onMouseEnter={() => warm(next)} onTouchStart={() => warm(next)}>
            <div className="card-eyebrow">Próximo</div>
            <h3 className="card-title">{next.titulo}</h3>
          </Link>
        </nav>
      </section>
    </ShellFrame>
  );
});
