import { memo, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { areaLabel, type Work } from "../data/profile";

const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

const prefetched = new Set<string>();
function prefetchWork(w: Work) {
  if (prefetched.has(w.id)) return;
  prefetched.add(w.id);
  if (w.tipo === "galeria") import("./Carousel");
  const first = w.slides[0];
  if (first) {
    const img = new Image();
    img.decoding = "async";
    img.src = first;
  }
}

// Um único IntersectionObserver compartilhado no celular: toca no máximo 1 prévia por vez
type Setter = (on: boolean) => void;
const mobileEntries = new Map<Element, { ratio: number; set: Setter }>();
let sharedIO: IntersectionObserver | null = null;
let activeEl: Element | null = null;

function syncMobileActive() {
  let bestEl: Element | null = null;
  let bestRatio = 0.55;
  mobileEntries.forEach((v, el) => {
    if (v.ratio > bestRatio) {
      bestRatio = v.ratio;
      bestEl = el;
    }
  });
  if (bestEl === activeEl) return;
  if (activeEl) mobileEntries.get(activeEl)?.set(false);
  activeEl = bestEl;
  if (activeEl) mobileEntries.get(activeEl)?.set(true);
}

function observeMobileVideo(el: Element, set: Setter) {
  if (!sharedIO) {
    sharedIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const item = mobileEntries.get(e.target);
          if (item) item.ratio = e.isIntersecting ? e.intersectionRatio : 0;
        }
        syncMobileActive();
      },
      { threshold: [0, 0.55, 0.85] },
    );
  }
  mobileEntries.set(el, { ratio: 0, set });
  sharedIO.observe(el);
  return () => {
    sharedIO?.unobserve(el);
    mobileEntries.delete(el);
    if (activeEl === el) {
      activeEl = null;
      syncMobileActive();
    }
  };
}

export function eyebrow(w: Work) {
  if (w.eyebrow) return w.eyebrow;
  if (w.area === "design") return "Carrossel";
  if (w.id.startsWith("live-")) return "Vinheta";
  if (w.area === "video") return "Reel";
  return "Vídeo";
}

export function shortDesc(w: Work) {
  const d = w.descricao && w.descricao !== w.titulo ? w.descricao : "";
  if (!d) return areaLabel[w.area];
  if (d.length <= 90) return d;
  const cut = d.slice(0, 88);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

/** Formato real do conteúdo: o quadro do card segue a proporção, sem cortar. */
type Formato = "reel" | "post" | "behance" | "wide";
const formatTag: Record<Formato, string> = { reel: "9:16", post: "4:5", behance: "808×632", wide: "16:9" };

function formato(w: Work): Formato {
  if (w.area === "behance") return "behance";
  if (w.tipo === "galeria") return "post";
  if (w.id.startsWith("live-")) return "wide";
  return "reel";
}

/** Card do design, com os trabalhos reais. A prévia toca ao passar o mouse (ou ao aparecer, no celular). */
export const WorkCard = memo(function WorkCard({ work, hidden }: { work: Work; hidden?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number>(0);
  const [playing, setPlaying] = useState(false);
  const [mountVideo, setMountVideo] = useState(false);
  const f = formato(work);

  useEffect(() => {
    if (playing && !mountVideo) setMountVideo(true);
  }, [playing, mountVideo]);

  useEffect(() => {
    if (hidden && playing) setPlaying(false);
  }, [hidden, playing]);

  useEffect(() => {
    if (!work.preview || hidden || canHover()) return;
    const el = ref.current;
    if (!el) return;
    return observeMobileVideo(el, setPlaying);
  }, [work.preview, hidden]);

  // toca a prévia e leva a barra de progresso via transform (GPU, sem layout)
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (!playing) {
      v.pause();
      return;
    }
    v.play().catch(() => {});
    let raf = 0;
    const tick = () => {
      if (fill.current && v.duration) {
        fill.current.style.animation = "none";
        fill.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, mountVideo]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const onEnter = () => {
    prefetchWork(work);
    if (!work.preview || !canHover()) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setPlaying(true), 65);
  };

  const onLeave = () => {
    window.clearTimeout(hoverTimer.current);
    if (canHover()) setPlaying(false);
  };

  const onClick = () => {
    window.clearTimeout(hoverTimer.current);
    if (activeEl === ref.current) activeEl = null;
    if (playing) setPlaying(false);
  };

  return (
    <Link
      ref={ref}
      to={`/trabalhos/${work.id}`}
      className={`project-card${hidden ? " hidden-by-filter" : ""}${playing ? " is-playing" : ""}`}
      data-category={work.area === "behance" ? "design behance" : work.area}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onTouchStart={() => prefetchWork(work)}
      onClick={onClick}
    >
      <div className="card-eyebrow">
        {eyebrow(work)} <span className="card-format-tag">{formatTag[f]}</span>
      </div>
      <div className={`card-frame card-frame--${f}`} style={{ backgroundColor: "var(--frame-bg)" }}>
        {work.preview && (
          <span className="video-preview-badge">
            <span className="video-preview-dot"></span>Prévia
          </span>
        )}
        <img src={work.capa} alt={work.titulo} loading="lazy" decoding="async" />
        {work.preview && mountVideo && (
          <video ref={video} className="card-preview" src={work.preview} muted loop playsInline preload="metadata" data-on={playing} />
        )}
        {work.preview && (
          <div className="video-progress-bar">
            <div className="video-progress-fill" ref={fill}></div>
          </div>
        )}
      </div>
      <h3 className="card-title">{work.titulo}</h3>
      <p className="card-desc">{shortDesc(work)}</p>
    </Link>
  );
});
