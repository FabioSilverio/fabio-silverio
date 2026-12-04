import { animate, motion, useMotionValue, type PanInfo } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ShellFrame } from "../components/ShellFrame";
import { eyebrow } from "../components/WorkCard";
import { areaLabel, works } from "../data/profile";
import { NotFound } from "./NotFound";

function Carousel({ slides, title }: { slides: string[]; title: string }) {
  const [i, setI] = useState(0);
  const x = useMotionValue(0);
  const view = useRef<HTMLDivElement>(null);
  const width = () => view.current?.offsetWidth ?? 1;

  const go = (n: number) => {
    const next = Math.max(0, Math.min(slides.length - 1, n));
    setI(next);
    animate(x, -next * width(), { type: "spring", stiffness: 320, damping: 36 });
  };

  useEffect(() => {
    const onResize = () => x.set(-i * width());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  });

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const w = width();
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -w * 0.2) go(i + 1);
    else if (swipe > w * 0.2) go(i - 1);
    else go(i);
  };

  return (
    <div className="detail-carousel" data-swipe-ignore>
      <div className="detail-frame detail-frame--slides" ref={view}>
        <motion.div className="detail-track" style={{ x }} drag="x" dragConstraints={{ left: -(slides.length - 1) * width(), right: 0 }} dragElastic={0.12} dragMomentum={false} onDragEnd={onDragEnd}>
          {slides.map((s, n) => (
            <div className="detail-slide" key={s}>
              <img src={s} alt={`${title}, slide ${n + 1} de ${slides.length}`} draggable={false} loading={n < 2 ? "eager" : "lazy"} />
            </div>
          ))}
        </motion.div>
      </div>
      <div className="detail-bar">
        <div className="detail-dots" aria-hidden>
          {slides.map((s, n) => (
            <motion.span key={s} data-on={n === i} animate={{ width: n === i ? 18 : 6 }} transition={{ type: "spring", stiffness: 500, damping: 34 }} />
          ))}
        </div>
        <div className="detail-arrows">
          <button className="chat-close" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Slide anterior">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          <span className="count-mono">{String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
          <button className="chat-close" onClick={() => go(i + 1)} disabled={i === slides.length - 1} aria-label="Próximo slide">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export function WorkDetail() {
  const { id } = useParams();
  const idx = works.findIndex((w) => w.id === id);
  const work = works[idx];
  if (!work) return <NotFound />;
  const prev = works[(idx - 1 + works.length) % works.length];
  const next = works[(idx + 1) % works.length];

  return (
    <ShellFrame>
      <section className="project-section detail">
        <div className="card-eyebrow">
          {eyebrow(work)} · {areaLabel[work.area]}
          {work.duracao ? ` · ${work.duracao}` : ""}
        </div>
        <h1 className="section-heading detail-title">{work.titulo}</h1>
        <div className="section-rule"></div>

        {work.tipo === "video" && work.player ? (
          <div className="detail-frame">
            <video src={work.player} poster={work.capa} controls playsInline preload="metadata" />
          </div>
        ) : (
          <Carousel slides={work.slides} title={work.titulo} />
        )}

        {work.descricao && work.descricao !== work.titulo && <p className="contact-line detail-desc">{work.descricao}</p>}

        <div className="exp-links detail-links">
          {work.link && (
            <a href={work.link} target="_blank" rel="noopener noreferrer" className="exp-badge">VER NO INSTAGRAM ↗</a>
          )}
          <Link to={`/?area=${work.area}#${work.area === "ai" ? "ai-training" : "trabalhos"}`} className="exp-badge">MAIS DE {areaLabel[work.area].toUpperCase()}</Link>
        </div>

        <nav className="detail-pager" aria-label="Outros trabalhos">
          <Link to={`/trabalhos/${prev.id}`} className="project-card">
            <div className="card-eyebrow">Anterior</div>
            <h3 className="card-title">{prev.titulo}</h3>
          </Link>
          <Link to={`/trabalhos/${next.id}`} className="project-card detail-pager__next">
            <div className="card-eyebrow">Próximo</div>
            <h3 className="card-title">{next.titulo}</h3>
          </Link>
        </nav>
      </section>
    </ShellFrame>
  );
}
