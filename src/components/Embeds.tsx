import { useEffect, useRef, useState } from "react";

const VIRTUAL_W = 1280;
const VIRTUAL_H = 900;

/** Site incorporado em escala, para caber no card. */
export function SiteEmbed({ url, label }: { url: string; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / VIRTUAL_W));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { rootMargin: "300px" });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div className="embed-view" ref={box} style={{ height: VIRTUAL_H * scale }}>
      {visible && (
        <iframe
          src={url}
          title={label}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{ width: VIRTUAL_W, height: VIRTUAL_H, transform: `scale(${scale})`, opacity: loaded ? 1 : 0 }}
        />
      )}
    </div>
  );
}

export function InstagramEmbed({ handle }: { handle: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="embed-ig" data-swipe-ignore>
      <iframe
        src={`https://www.instagram.com/${handle}/embed/`}
        title={`Instagram @${handle}`}
        loading="lazy"
        scrolling="no"
        onLoad={() => setLoaded(true)}
        style={{ opacity: loaded ? 1 : 0 }}
      />
    </div>
  );
}
