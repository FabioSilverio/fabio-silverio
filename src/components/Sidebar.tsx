import { motion } from "motion/react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useScrolled } from "../hooks/useScrolled";
import { cvTotal, works, type Area } from "../data/profile";
import { Brand } from "./Brand";

// "Design" inclui os projetos do Behance, como o filtro da home
const count = (a: Area) => String(works.filter((w) => w.area === a || (a === "design" && w.area === "behance")).length).padStart(2, "0");

type Item = { key: string; label: string; hash: string; area?: Area; count?: string };

const items: Item[] = [
  { key: "inicio", label: "Início", hash: "" },
  { key: "chatbot", label: "Assistente IA", hash: "chatbot" },
  { key: "curriculo", label: "Currículo", hash: "curriculo", count: String(cvTotal).padStart(2, "0") },
  { key: "video", label: "Edição de Vídeo", hash: "trabalhos", area: "video", count: count("video") },
  { key: "design", label: "Design", hash: "trabalhos", area: "design", count: count("design") },
  { key: "behance", label: "Behance", hash: "behance", area: "behance", count: count("behance") },
  { key: "ai", label: "AI Training", hash: "ai-training", area: "ai", count: count("ai") },
  { key: "pandora", label: "Pandora Tecnologia", hash: "pandora" },
  { key: "contato", label: "Contato", hash: "contato" },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);

type Props = { onNavigate?: () => void; focusable?: boolean; inside?: boolean };

export function SidebarContent({ onNavigate, focusable, inside }: Props) {
  const navigate = useNavigate();
  const { pathname, search: currentSearch } = useLocation();
  const [active, setActive] = useState("inicio");
  const scrolled = useScrolled(56);

  // modo foco: numa página de trabalho, ao rolar, a navegação some em
  // desfoque e sobra só a seta de voltar; volta ao passar o mouse
  const focus = !!focusable && pathname.startsWith("/trabalhos/") && scrolled && !inside;
  const fade = {
    initial: false,
    animate: { opacity: focus ? 0 : 1, x: focus ? -8 : 0, filter: focus ? "blur(6px)" : "blur(0px)" },
    transition: { type: "spring" as const, stiffness: 300, damping: 32 },
    style: { pointerEvents: focus ? ("none" as const) : undefined },
  };

  const go = (it: Item) => (e: React.MouseEvent) => {
    e.preventDefault();
    setActive(it.key);
    const search = it.area ? `?area=${it.area}` : it.key === "inicio" || pathname !== "/" ? "" : currentSearch;
    navigate({ pathname: "/", search, hash: it.hash ? `#${it.hash}` : "" });
    if (!it.hash) window.scrollTo({ top: 0, behavior: "smooth" });
    onNavigate?.();
  };

  return (
    <>
      <div className="sidebar-top">
        <Brand onNavigate={onNavigate} />
        <motion.div {...fade}>
          <div className="sidebar-section-label">Portfólio</div>
          <nav className="sidebar-nav">
            {items.map((it) => (
              <a
                key={it.key}
                href={`/${it.area ? `?area=${it.area}` : ""}${it.hash ? `#${it.hash}` : ""}`}
                className={`sidebar-link${active === it.key && pathname === "/" ? " active" : ""}`}
                onClick={go(it)}
              >
                {it.label} {it.count && <span className="count">{it.count}</span>}
              </a>
            ))}
          </nav>
        </motion.div>
      </div>
      <motion.div className="sidebar-bottom" {...fade}>
        <div className="sidebar-section-label">Links</div>
        <a href="https://www.behance.net/fasilverio" target="_blank" rel="noopener noreferrer" className="sidebar-external">
          <span>behance.net/fasilverio</span>
          <Arrow />
        </a>
        <a href="https://pandoratecnologia.com.br" target="_blank" rel="noopener noreferrer" className="sidebar-external">
          <span>pandoratecnologia.com.br</span>
          <Arrow />
        </a>
        <a href="https://instagram.com/pandoratecnologia" target="_blank" rel="noopener noreferrer" className="sidebar-external">
          <span>@pandoratecnologia</span>
          <Arrow />
        </a>
        <a href="https://instagram.com/faaretz" target="_blank" rel="noopener noreferrer" className="sidebar-external">
          <span>@faaretz</span>
          <Arrow />
        </a>
      </motion.div>
    </>
  );
}
