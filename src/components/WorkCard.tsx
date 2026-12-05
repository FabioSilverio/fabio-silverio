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

/** Card do design, com os trabalhos reais. A prévia toca ao passar o mouse (ou ao aparecer, no celular). */
export function WorkCard({ work, hidden }: { work: Work; hidden?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!work.preview || canHover()) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPlaying(e.intersectionRatio > 0.75), { threshold: [0, 0.75, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, [work.preview]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing]);

  return (
    <Link
      ref={ref}
      to={`/trabalhos/${work.id}`}
      className={`project-card${hidden ? " hidden-by-filter" : ""}`}
      data-category={work.area === "behance" ? "design behance" : work.area}
      onMouseEnter={() => work.preview && canHover() && setPlaying(true)}
      onMouseLeave={() => canHover() && setPlaying(false)}
    >
      <div className="card-eyebrow">
        {eyebrow(work)}
        {work.colab && <span className="card-collab-tag">c/ {work.colab}</span>}
      </div>
      <div className="card-frame" style={{ backgroundColor: "#202020" }}>
        <img src={work.capa} alt={work.titulo} loading="lazy" decoding="async" />
        {work.preview && (
          <video ref={video} className="card-preview" src={work.preview} muted loop playsInline preload="none" data-on={playing} />
        )}
      </div>
      <h3 className="card-title">{work.titulo}</h3>
      <p className="card-desc">{shortDesc(work)}</p>
    </Link>
  );
}
