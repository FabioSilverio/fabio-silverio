import { LayoutGroup, motion } from "motion/react";
import { useId, useState } from "react";
import { useScrolled } from "../hooks/useScrolled";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { areaLabel, experiences, profile, works, type Area } from "../data/profile";
import { blurIn, stagger } from "../lib/motion";
import { Brand } from "./Brand";
import { Clock } from "./Clock";
import { ArrowUpRight } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

type Item = { key: string; to: string; label: string; meta?: string; sub?: boolean; external?: boolean };

const count = (a?: Area) => String(works.filter((w) => !a || w.area === a).length);

const groups: { label: string; items: Item[] }[] = [
  {
    label: "Navegar",
    items: [
      { key: "home", to: "/", label: "Início" },
      { key: "works", to: "/trabalhos", label: "Trabalhos", meta: count() },
      { key: "w-video", to: "/trabalhos?area=video", label: areaLabel.video, meta: count("video"), sub: true },
      { key: "w-design", to: "/trabalhos?area=design", label: areaLabel.design, meta: count("design"), sub: true },
      { key: "w-ai", to: "/trabalhos?area=ai", label: areaLabel.ai, meta: count("ai"), sub: true },
    ],
  },
  {
    label: "Experiência",
    items: [
      { key: "xp", to: "/experiencia", label: "Currículo" },
      ...experiences.slice(0, 3).map((e) => ({ key: `xp-${e.slug}`, to: `/experiencia/${e.slug}`, label: e.company, sub: true })),
    ],
  },
  {
    label: "Contato",
    items: [{ key: "ig", to: profile.instagram, label: `Instagram`, meta: profile.instagramHandle, external: true }],
  },
];

function useActiveKey() {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  if (pathname === "/") return "home";
  if (pathname.startsWith("/trabalhos")) {
    const id = pathname.split("/")[2];
    const area = id ? works.find((w) => w.id === id)?.area : params.get("area");
    return area ? `w-${area}` : "works";
  }
  if (pathname.startsWith("/experiencia")) {
    const slug = pathname.split("/")[2];
    return slug && experiences.slice(0, 3).some((e) => e.slug === slug) ? `xp-${slug}` : "xp";
  }
  return "";
}

type Props = {
  /** anima a entrada em cascata quando true */
  show: boolean;
  /** o ícone ainda está na abertura: não renderiza aqui */
  hideIcon?: boolean;
  /** o ícone desta instância recebe o voo da abertura */
  flyIcon?: boolean;
  onNavigate?: () => void;
  /** sidebar fixa do desktop: entra em modo foco nas páginas internas */
  focusable?: boolean;
};

export function SidebarContent({ show, hideIcon, flyIcon, onNavigate, focusable }: Props) {
  const active = useActiveKey();
  const { pathname } = useLocation();
  const [hovered, setHovered] = useState<string | null>(null);
  const [inside, setInside] = useState(false);
  const group = useId();
  const scrolled = useScrolled(56);
  const isDetail = /^\/(trabalhos|experiencia)\/.+/.test(pathname);
  // modo foco (como no vídeo de referência): rolando uma página interna,
  // a navegação some em desfoque e sobra só a seta de voltar
  const focus = !!focusable && isDetail && scrolled && !inside;
  const fade = {
    animate: { opacity: focus ? 0 : 1, x: focus ? -8 : 0, filter: focus ? "blur(6px)" : "blur(0px)" },
    transition: { type: "spring" as const, stiffness: 300, damping: 32 },
    style: { pointerEvents: focus ? ("none" as const) : undefined },
  };

  return (
    <motion.div
      className="sidebar"
      variants={stagger(0.035, 0.05)}
      initial="hidden"
      animate={show ? "show" : "hidden"}
      onHoverStart={() => setInside(true)}
      onHoverEnd={() => setInside(false)}
    >
      <motion.div variants={blurIn}>
        <Brand flyIcon={hideIcon ? false : flyIcon} onNavigate={onNavigate} />
      </motion.div>

      <LayoutGroup id={group}>
        <motion.div {...fade}>
        <nav aria-label="Principal" onMouseLeave={() => setHovered(null)} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {groups.map((g) => (
            <motion.div key={g.label} className="nav" variants={stagger(0.03)}>
              <motion.div className="nav__label" variants={blurIn}>
                {g.label}
              </motion.div>
              {g.items.map((it) => {
                const isActive = active === it.key;
                const inner = (
                  <>
                    {isActive && (
                      <motion.span layoutId="nav-active" className="nav__pill nav__pill--active" transition={{ type: "spring", stiffness: 500, damping: 40 }} />
                    )}
                    {hovered === it.key && !isActive && (
                      <motion.span
                        layoutId="nav-hover"
                        className="nav__pill"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                      />
                    )}
                    <span className="nav__text">{it.label}</span>
                    {it.meta && <span className="nav__meta nav__text">{it.meta}</span>}
                    {it.external && <span className="nav__meta nav__text" style={{ display: "grid" }}><ArrowUpRight size={12} /></span>}
                  </>
                );
                const common = {
                  className: `nav__item${it.sub ? " nav__item--sub" : ""}`,
                  "data-active": isActive,
                  onMouseEnter: () => setHovered(it.key),
                  onFocus: () => setHovered(it.key),
                };
                return (
                  <motion.div key={it.key} variants={blurIn}>
                    {it.external ? (
                      <a {...common} href={it.to} target="_blank" rel="noopener noreferrer" aria-label={`${it.label} ${it.meta ?? ""}`}>
                        {inner}
                      </a>
                    ) : (
                      <Link {...common} to={it.to} onClick={onNavigate} aria-current={isActive ? "page" : undefined}>
                        {inner}
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          ))}
        </nav>
        </motion.div>
      </LayoutGroup>

      <motion.div variants={blurIn} style={{ marginTop: "auto" }}>
      <motion.div className="sidebar__foot" {...fade}>
        <div className="sidebar__row">
          <span>
            {profile.role}
            <br />
            <span className="faint">{profile.company}</span>
          </span>
        </div>
        <div className="sidebar__row">
          <span className="faint" style={{ display: "inline-flex", gap: 6 }}>
            Paraná <Clock timeZone={profile.timeZone} />
          </span>
          <ThemeToggle />
        </div>
      </motion.div>
      </motion.div>
    </motion.div>
  );
}
