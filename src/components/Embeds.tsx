import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Lock } from "./Icons";

const VIRTUAL_W = 1280;

/** Site de verdade dentro de uma janela de navegador, em escala. */
export function BrowserFrame({ url, label }: { url: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [loaded, setLoaded] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / VIRTUAL_W));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { rootMargin: "200px" });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const h = 800;
  return (
    <motion.div
      className="browser"
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 160, damping: 24 }}
    >
      <div className="browser__bar">
        <div className="browser__lights"><span /><span /><span /></div>
        <div className="browser__url"><Lock /> {label}</div>
        <a className="icon-btn" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${label}`}>
          <ArrowUpRight />
        </a>
      </div>
      <div className="browser__view" ref={box} style={{ height: h * scale }}>
        <AnimatePresence>{!loaded && <motion.div className="skeleton" exit={{ opacity: 0 }} />}</AnimatePresence>
        {visible && (
          <iframe
            src={url}
            title={label}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            style={{ width: VIRTUAL_W, height: h, transform: `scale(${scale})`, opacity: loaded ? 1 : 0, transition: "opacity .4s" }}
          />
        )}
      </div>
    </motion.div>
  );
}

/** Perfil do Instagram incorporado. */
export function InstagramEmbed({ handle }: { handle: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <motion.div
      className="ig"
      data-swipe-ignore
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 160, damping: 24 }}
    >
      <AnimatePresence>{!loaded && <motion.div className="skeleton" exit={{ opacity: 0 }} />}</AnimatePresence>
      <iframe
        src={`https://www.instagram.com/${handle}/embed/`}
        title={`Instagram @${handle}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        allowTransparency
        scrolling="no"
      />
    </motion.div>
  );
}
