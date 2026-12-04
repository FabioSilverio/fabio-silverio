import { motion } from "motion/react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useScrolled } from "../hooks/useScrolled";
import { profile } from "../data/profile";
import { ChevronLeft } from "./Icons";

const backTarget = (path: string) => {
  if (/^\/trabalhos\/.+/.test(path)) return "/trabalhos";
  if (/^\/experiencia\/.+/.test(path)) return "/experiencia";
  return null;
};

const t = { type: "spring", stiffness: 380, damping: 32 } as const;

/**
 * Nome no topo da sidebar. Numa página interna, ao rolar, o nome se
 * desfaz em desfoque e vira uma seta de voltar; passando o mouse,
 * o nome volta em cinza (o efeito do vídeo de referência).
 */
export function Brand({ flyIcon, onNavigate }: { flyIcon?: boolean; onNavigate?: () => void }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const parent = backTarget(pathname);
  const scrolled = useScrolled(56);
  const [hover, setHover] = useState(false);
  const collapsed = !!parent && scrolled;
  const showName = !collapsed || hover;

  const go = () => {
    navigate(collapsed && parent ? parent : "/");
    onNavigate?.();
  };

  const icon = {
    opacity: collapsed ? 0 : 1,
    scale: collapsed ? 0.5 : 1,
    filter: collapsed ? "blur(4px)" : "blur(0px)",
  };

  return (
    <motion.button
      type="button"
      className="brand"
      onClick={go}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      whileTap={{ scale: 0.97 }}
      aria-label={collapsed ? "Voltar" : "Início"}
    >
      <span className="brand__slot">
        {flyIcon !== false && (
          <motion.img
            layoutId={flyIcon ? "brand-icon" : undefined}
            className="brand__icon"
            src="/img/icone-128.png"
            alt=""
            animate={icon}
            transition={t}
          />
        )}
        <motion.span
          className="brand__chev"
          initial={false}
          animate={{
            opacity: collapsed ? 1 : 0,
            scale: collapsed ? 1 : 0.5,
            x: collapsed && hover ? -2 : 0,
            filter: collapsed ? "blur(0px)" : "blur(4px)",
          }}
          transition={t}
        >
          <ChevronLeft />
        </motion.span>
      </span>
      <motion.span
        className="brand__name"
        initial={false}
        animate={{
          opacity: showName ? (collapsed ? 0.5 : 1) : 0,
          x: showName ? 0 : -6,
          filter: showName ? "blur(0px)" : "blur(5px)",
        }}
        transition={t}
      >
        {profile.name}
      </motion.span>
    </motion.button>
  );
}
