import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { areaLabel, type Work } from "../data/profile";
import { Play, Stack } from "./Icons";

const canHover = () => window.matchMedia("(hover: hover)").matches;

/**
 * Card de trabalho. No desktop a prévia toca ao passar o mouse;
 * no celular toca quando o card está quase todo na tela.
 */
export function WorkCard({ work, index = 0 }: { work: Work; index?: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!work.preview || canHover()) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPlaying(e.intersectionRatio > 0.7), { threshold: [0, 0.7, 1] });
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
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.94, filter: "blur(6px)", transition: { duration: 0.18 } }}
      transition={{ type: "spring", stiffness: 260, damping: 30, delay: Math.min(index, 8) * 0.04 }}
    >
      <Link
        ref={ref}
        to={`/trabalhos/${work.id}`}
        className="card"
        onMouseEnter={() => work.preview && canHover() && setPlaying(true)}
        onMouseLeave={() => canHover() && setPlaying(false)}
      >
        <motion.div className="card__media" whileTap={{ scale: 0.98 }}>
          <motion.img
            src={work.capa}
            alt=""
            loading="lazy"
            decoding="async"
            initial={false}
            animate={{ opacity: loaded ? 1 : 0, filter: loaded ? "blur(0px)" : "blur(10px)" }}
            transition={{ duration: 0.5 }}
            onLoad={() => setLoaded(true)}
          />
          {work.preview && (
            <video
              ref={video}
              src={work.preview}
              muted
              loop
              playsInline
              preload="none"
              style={{ opacity: playing ? 1 : 0 }}
            />
          )}
          <span className="card__badge">
            {work.tipo === "video" ? (
              <>
                <Play /> {work.duracao}
              </>
            ) : (
              <>
                <Stack /> {work.slides.length}
              </>
            )}
          </span>
        </motion.div>
        <div className="card__title">{work.titulo}</div>
        <div className="card__meta">{areaLabel[work.area]}</div>
      </Link>
    </motion.div>
  );
}
