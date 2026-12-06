import { animate, motion, useMotionValue, type PanInfo } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

export default function Carousel({ slides, title }: { slides: string[]; title: string }) {
  const [i, setI] = useState(0);
  const [viewW, setViewW] = useState(560);
  const iRef = useRef(0);
  const wRef = useRef(560);
  const x = useMotionValue(0);
  const view = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (n: number) => {
      const next = Math.max(0, Math.min(slides.length - 1, n));
      iRef.current = next;
      setI(next);
      animate(x, -next * wRef.current, { type: "spring", stiffness: 320, damping: 36 });
    },
    [slides.length, x],
  );

  useEffect(() => {
    const el = view.current;
    if (!el) return;
    const sync = () => {
      const w = el.offsetWidth || 560;
      wRef.current = w;
      setViewW(w);
      x.set(-iRef.current * w);
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(iRef.current + 1);
      if (e.key === "ArrowLeft") go(iRef.current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      ro.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [go, x]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const w = wRef.current;
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -w * 0.2) go(i + 1);
    else if (swipe > w * 0.2) go(i - 1);
    else go(i);
  };

  return (
    <div className="detail-carousel" data-swipe-ignore>
      <div className="detail-frame detail-frame--slides" ref={view}>
        <motion.div
          className="detail-track"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -Math.max(0, slides.length - 1) * viewW, right: 0 }}
          dragElastic={0.12}
          dragMomentum={false}
          onDragEnd={onDragEnd}
        >
          {slides.map((s, n) => (
            <div className="detail-slide" key={s}>
              <img
                src={s}
                alt={`${title}, slide ${n + 1} de ${slides.length}`}
                draggable={false}
                loading={n < 2 ? "eager" : "lazy"}
                fetchPriority={n === 0 ? "high" : undefined}
                decoding="async"
              />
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
