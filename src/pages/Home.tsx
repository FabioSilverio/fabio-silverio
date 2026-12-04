import { useEffect } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { ChatZone } from "../components/Chat";
import { InstagramEmbed, SiteEmbed } from "../components/Embeds";
import { ShellFrame } from "../components/ShellFrame";
import { WorkCard } from "../components/WorkCard";
import { works, type Area } from "../data/profile";

type Filter = Area | "all";

const Star = () => (
  <svg className="star-icon" viewBox="0 0 24 24"><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" /></svg>
);

const n = (a: Area) => works.filter((w) => w.area === a).length;
const pills: { key: Filter; label: string }[] = [
  { key: "all", label: "Todos" },
  { key: "video", label: `Edição de Vídeo (${n("video")})` },
  { key: "design", label: `Design (${n("design")})` },
  { key: "ai", label: `AI Training (${n("ai")})` },
];

const videoDesign = works.filter((w) => w.area !== "ai");
const ai = works.filter((w) => w.area === "ai");

export function Home({ chatReady }: { chatReady: boolean }) {
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const raw = params.get("area");
  const filter: Filter = raw === "video" || raw === "design" || raw === "ai" ? raw : "all";

  const setFilter = (f: Filter) => setParams(f === "all" ? {} : { area: f }, { replace: true, preventScrollReset: true });

  // links com âncora (sidebar, chat): rola até a seção
  useEffect(() => {
    if (!hash) return;
    const id = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    return () => window.clearTimeout(id);
  }, [hash, raw]);

  return (
    <ShellFrame home>
      {/* Logo Zone */}
      <section className="logo-zone" aria-label="Logo Fabio Silverio">
        <div className="logo-stage">
          {/* metade de trás do anel: fica atrás da bola */}
          <svg className="logo-orbit-svg logo-orbit-svg--back" viewBox="0 0 306 306" aria-hidden="true">
            <defs>
              <clipPath id="orbit-back-half">
                <rect x="-100" y="-200" width="506" height="353" transform="rotate(-24 153 153)" />
              </clipPath>
            </defs>
            <g clipPath="url(#orbit-back-half)">
              <ellipse className="orbit-path" cx="153" cy="153" rx="142" ry="52" transform="rotate(-24 153 153)"></ellipse>
            </g>
          </svg>
          <img src="/img/icone.png" alt="Logo iridescente Fabio Silverio" className="logo-orb" />
          {/* metade da frente do anel: passa por cima da bola */}
          <svg className="logo-orbit-svg" viewBox="0 0 306 306" aria-hidden="true">
            <defs>
              <clipPath id="orbit-front-half">
                <rect x="-100" y="153" width="506" height="353" transform="rotate(-24 153 153)" />
              </clipPath>
            </defs>
            <g clipPath="url(#orbit-front-half)">
              <ellipse className="orbit-path" cx="153" cy="153" rx="142" ry="52" transform="rotate(-24 153 153)"></ellipse>
            </g>
            <path className="orbit-sparkle" d="M266 64 L269 73 L278 76 L269 79 L266 88 L263 79 L254 76 L263 73 Z"></path>
          </svg>
        </div>
      </section>

      {/* Hero */}
      <section className="hero">
        <div className="hero-name-mask">
          <h1 className="hero-name">Fabio <span>Silverio</span></h1>
        </div>
        <p className="hero-statement">Crio experiências digitais através de design, vídeo e IA.</p>
        <p className="hero-bio">
          Designer, editor de vídeo e especialista em AI training. Head de Marketing e Design na Pandora Tecnologia e criador do fabiosofias — unindo estratégia, estética e resultado.
        </p>
      </section>

      {/* Discipline Pills */}
      <section className="disciplines-row" aria-label="Filtrar por área">
        {pills.map((p) => (
          <button key={p.key} className={`discipline-pill${filter === p.key ? " active" : ""}`} onClick={() => setFilter(p.key)}>
            <Star />
            {p.label}
          </button>
        ))}
        <a href="#contato" className="discipline-pill" onClick={(e) => { e.preventDefault(); document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" }); }}>
          Contato
        </a>
      </section>

      {/* Chatbot + Scrolling Capabilities */}
      <ChatZone start={chatReady} />

      {/* Project Section 1: Video Editing and Design */}
      <section className="project-section" id="trabalhos">
        <h2 className="section-heading">Edição de Vídeo e Design</h2>
        <div className="section-rule"></div>
        <div className="project-grid">
          {videoDesign.map((w) => (
            <WorkCard key={w.id} work={w} hidden={filter !== "all" && filter !== w.area} />
          ))}
        </div>
      </section>

      {/* Project Section 2: AI Training */}
      <section className="project-section" id="ai-training">
        <h2 className="section-heading">AI Training</h2>
        <div className="section-rule"></div>
        <div className="project-grid">
          {ai.map((w) => (
            <WorkCard key={w.id} work={w} hidden={filter !== "all" && filter !== w.area} />
          ))}
        </div>
      </section>

      {/* Experience & Pandora Tecnologia */}
      <section className="experience-section" id="experiencia">
        <h2 className="section-heading">Experiência</h2>
        <div className="section-rule"></div>
        <div className="exp-grid">
          <div className="exp-card">
            <div>
              <h3 className="exp-role">Head de Marketing e Design</h3>
              <p className="exp-company">Pandora Tecnologia (atual) — Empresa de sistemas fiscais e PDV em Apucarana, PR.</p>
            </div>
            <div className="exp-links">
              <a href="https://pandoratecnologia.com.br" target="_blank" rel="noopener noreferrer" className="exp-badge">pandoratecnologia.com.br ↗</a>
              <a href="https://instagram.com/pandoratecnologia" target="_blank" rel="noopener noreferrer" className="exp-badge">@pandoratecnologia ↗</a>
            </div>
          </div>
          <div className="exp-card">
            <div>
              <h3 className="exp-role">Diretor de Marketing e Design</h3>
              <p className="exp-company">MAB Fortuna</p>
            </div>
            <div className="exp-links">
              <span className="exp-badge">MARKETING</span>
              <span className="exp-badge">DESIGN</span>
            </div>
          </div>
          <div className="exp-card">
            <div>
              <h3 className="exp-role">Designer</h3>
              <p className="exp-company">Agência Doors, Londrina</p>
            </div>
            <div className="exp-links">
              <span className="exp-badge">DESIGN</span>
              <span className="exp-badge">LONDRINA</span>
            </div>
          </div>
        </div>

        {/* Pandora incorporada: site e Instagram */}
        <div className="embed-grid">
          <div className="exp-card embed-card">
            <div className="embed-head">
              <div className="sidebar-section-label">Site · Pandora Tecnologia</div>
              <a href="https://pandoratecnologia.com.br" target="_blank" rel="noopener noreferrer" className="exp-badge">pandoratecnologia.com.br ↗</a>
            </div>
            <SiteEmbed url="https://pandoratecnologia.com.br/" label="pandoratecnologia.com.br" />
          </div>
          <div className="exp-card embed-card">
            <div className="embed-head">
              <div className="sidebar-section-label">Instagram · Pandora Tecnologia</div>
              <a href="https://instagram.com/pandoratecnologia" target="_blank" rel="noopener noreferrer" className="exp-badge">@pandoratecnologia ↗</a>
            </div>
            <InstagramEmbed handle="pandoratecnologia" />
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="contact-section" id="contato">
        <p className="contact-kicker">Vamos trabalhar juntos!</p>
        <h2 className="contact-heading">Vamos conversar!</h2>
        <p className="contact-line">Estou aberto para colaborações e novas oportunidades.</p>
        <div className="contact-pills">
          <Link to="/#trabalhos" className="pill-btn">Trabalhos</Link>
          <a href="https://instagram.com/faaretz" target="_blank" rel="noopener noreferrer" className="pill-btn pill-btn--bold">@faaretz</a>
        </div>
        <p className="footer-credit">Desenvolvido por <span>Fabio Silverio</span></p>
      </footer>
    </ShellFrame>
  );
}
