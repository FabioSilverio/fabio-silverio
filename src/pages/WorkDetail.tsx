import { animate, motion, useMotionValue, type PanInfo } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BlurText } from "../components/BlurText";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "../components/Icons";
import { Page } from "../components/Page";
import { areaLabel, works, type Work } from "../data/profile";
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
    window.addEventListener("resize", onResize);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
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
    <div className="carousel" data-swipe-ignore>
      <div className="carousel__viewport" ref={view}>
        <motion.div
          className="carousel__track"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -(slides.length - 1) * width(), right: 0 }}
          dragElastic={0.12}
          dragMomentum={false}
          onDragEnd={onDragEnd}
        >
          {slides.map((s, n) => (
            <div className="carousel__slide" key={s}>
              <img src={s} alt={`${title}, slide ${n + 1} de ${slides.length}`} loading={n < 2 ? "eager" : "lazy"} draggable={false} />
            </div>
          ))}
        </motion.div>
      </div>
      <div className="carousel__bar">
        <div className="dots" aria-hidden>
          {slides.map((s, n) => (
            <motion.span key={s} className="dot" data-on={n === i} animate={{ width: n === i ? 18 : 6 }} transition={{ type: "spring", stiffness: 500, damping: 34 }} />
          ))}
        </div>
        <span className="faint" style={{ fontSize: 13, fontVariantNumeric: "tabular-nums" }}>
          {i + 1} / {slides.length}
        </span>
        <div className="arrows">
          <motion.button className="icon-btn" whileTap={{ scale: 0.88 }} onClick={() => go(i - 1)} disabled={i === 0} aria-label="Slide anterior" style={{ opacity: i === 0 ? 0.35 : 1 }}>
            <ChevronLeft size={16} />
          </motion.button>
          <motion.button className="icon-btn" whileTap={{ scale: 0.88 }} onClick={() => go(i + 1)} disabled={i === slides.length - 1} aria-label="Próximo slide" style={{ opacity: i === slides.length - 1 ? 0.35 : 1 }}>
            <ChevronRight size={16} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}

function Pager({ work }: { work: Work }) {
  const idx = works.findIndex((w) => w.id === work.id);
  const prev = works[(idx - 1 + works.length) % works.length];
  const next = works[(idx + 1) % works.length];
  return (
    <nav className="pager" aria-label="Outros trabalhos">
      <Link to={`/trabalhos/${prev.id}`}>
        <small>← Anterior</small>
        <span>{prev.titulo}</span>
      </Link>
      <Link to={`/trabalhos/${next.id}`}>
        <small>Próximo →</small>
        <span>{next.titulo}</span>
      </Link>
    </nav>
  );
}

export function WorkDetail() {
  const { id } = useParams();
  const work = works.find((w) => w.id === id);
  if (!work) return <NotFound />;

  return (
    <Page>
      <div className="crumb">
        <Link to="/trabalhos">Trabalhos</Link>
        <span>/</span>
        <Link to={`/trabalhos?area=${work.area}`}>{areaLabel[work.area]}</Link>
      </div>
      <BlurText text={work.titulo} className="h1" />
      {work.descricao && work.descricao !== work.titulo && (
        <motion.p className="lead" initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.25, duration: 0.6 }}>
          {work.descricao}
        </motion.p>
      )}

      <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 160, damping: 24, delay: 0.15 }}>
        {work.tipo === "video" && work.player ? (
          <div className="player">
            <video src={work.player} poster={work.capa} controls playsInline preload="metadata" />
          </div>
        ) : (
          <Carousel slides={work.slides} title={work.titulo} />
        )}
      </motion.div>

      {work.link && (
        <div className="actions">
          <a className="btn" href={work.link} target="_blank" rel="noopener noreferrer">
            Ver no Instagram <ArrowUpRight />
          </a>
        </div>
      )}
      <Pager work={work} />
    </Page>
  );
}
