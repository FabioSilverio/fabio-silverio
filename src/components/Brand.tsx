import * as m from "motion/react-m";
import { memo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useScrolled } from "../hooks/useScrolled";

const t = { type: "spring", stiffness: 380, damping: 32 } as const;

/**
 * Marca da sidebar. Numa página de trabalho, ao rolar, o nome se desfaz
 * em desfoque e o avatar vira a seta de voltar; passando o mouse o nome
 * volta apagado (o efeito do vídeo do Benji Taylor).
 */
export const Brand = memo(function Brand({ compact, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isDetail = pathname.startsWith("/trabalhos/");
  const scrolled = useScrolled(56);
  const [hover, setHover] = useState(false);
  // página de trabalho: vira seta de voltar. No celular (barra do topo),
  // também na home: vira seta para cima e leva de volta ao topo.
  const collapsed = scrolled && (isDetail || !!compact);
  const toTop = collapsed && !isDetail;
  const showName = !collapsed || hover;

  const go = (e: React.MouseEvent) => {
    e.preventDefault();
    if (toTop) window.scrollTo({ top: 0, behavior: "smooth" });
    else if (collapsed) navigate("/#trabalhos");
    else if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
    else navigate("/");
    onNavigate?.();
  };

  return (
    <m.a
      href="/"
      className="sidebar-brand"
      onClick={go}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      aria-label={toTop ? "Voltar ao topo" : collapsed ? "Voltar aos trabalhos" : "Início"}
    >
      <span className="brand-slot">
        <m.img
          src="/img/icone-128.png"
          alt="Fabio Silverio"
          width={32}
          height={32}
          decoding="async"
          className="avatar-img"
          initial={false}
          animate={{
            opacity: collapsed ? 0 : 1,
            scale: collapsed ? 0.5 : 1,
            // mantém o tratamento do design (grayscale + contraste) junto com o desfoque
            filter: collapsed ? "grayscale(100%) contrast(1.2) blur(4px)" : "grayscale(100%) contrast(1.2) blur(0px)",
            transitionEnd: {
              filter: collapsed ? "grayscale(100%) contrast(1.2) blur(4px)" : "grayscale(100%) contrast(1.2)",
            },
          }}
          transition={t}
        />
        <m.span
          className="brand-chev"
          initial={false}
          animate={{
            opacity: collapsed ? 1 : 0,
            scale: collapsed ? 1 : 0.5,
            rotate: toTop ? 90 : 0,
            x: collapsed && hover && !toTop ? -2 : 0,
            filter: collapsed ? "blur(0px)" : "blur(4px)",
            transitionEnd: { filter: collapsed ? "none" : "blur(4px)" },
          }}
          transition={t}
          aria-hidden
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </m.span>
      </span>
      <m.div
        className="sidebar-brand-text"
        initial={false}
        animate={{
          opacity: showName ? (collapsed ? 0.5 : 1) : 0,
          x: showName ? 0 : -6,
          filter: showName ? "blur(0px)" : "blur(5px)",
          transitionEnd: { filter: showName ? "none" : "blur(5px)" },
        }}
        transition={t}
      >
        <span className="sidebar-brand-name">Fabio Silverio</span>
        {!compact && <span className="sidebar-brand-role">Design · Vídeo · IA</span>}
      </m.div>
    </m.a>
  );
});
