import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { areaLabel, type Work } from "../data/profile";

const canHover = () => window.matchMedia("(hover: hover)").matches;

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
export function WorkCard({ work, hidden }: { work: Work; hidden?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const f = formato(work);

  useEffect(() => {
    if (!work.preview || canHover()) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPlaying(e.intersectionRatio > 0.55), { threshold: [0, 0.55, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, [work.preview]);

  // toca a prévia e leva a barra de progresso junto com o vídeo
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
        fill.current.style.width = `${(v.currentTime / v.duration) * 100}%`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  return (
    <Link
      ref={ref}
      to={`/trabalhos/${work.id}`}
      className={`project-card${hidden ? " hidden-by-filter" : ""}${playing ? " is-playing" : ""}`}
      data-category={work.area === "behance" ? "design behance" : work.area}
      onMouseEnter={() => work.preview && canHover() && setPlaying(true)}
      onMouseLeave={() => canHover() && setPlaying(false)}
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
        {work.preview && (
          <video ref={video} className="card-preview" src={work.preview} muted loop playsInline preload="none" data-on={playing} />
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
}
