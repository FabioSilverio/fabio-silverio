import { motion } from "motion/react";
import { Link, useParams } from "react-router-dom";
import { BlurText } from "../components/BlurText";
import { BrowserFrame, InstagramEmbed } from "../components/Embeds";
import { Footer } from "../components/Footer";
import { ArrowUpRight } from "../components/Icons";
import { Page } from "../components/Page";
import { Logo } from "../components/XpRow";
import { experiences } from "../data/profile";
import { blurIn, stagger } from "../lib/motion";
import { NotFound } from "./NotFound";

export function ExperienceDetail() {
  const { slug } = useParams();
  const idx = experiences.findIndex((e) => e.slug === slug);
  const xp = experiences[idx];
  if (!xp) return <NotFound />;
  const prev = experiences[(idx - 1 + experiences.length) % experiences.length];
  const next = experiences[(idx + 1) % experiences.length];

  return (
    <Page>
      <div className="crumb">
        <Link to="/experiencia">Experiência</Link>
        <span>/</span>
        <span>{xp.company}</span>
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.8, filter: "blur(6px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ type: "spring", stiffness: 300, damping: 22 }} style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
        <Logo xp={xp} size={48} />
        {xp.current && (
          <span className="now">
            <span className="now__dot" /> Atual
          </span>
        )}
      </motion.div>
      <BlurText text={xp.role} className="h1" />
      <motion.p className="lead" initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.2, duration: 0.6 }}>
        {xp.company}
        {xp.place ? ` · ${xp.place}` : ""}
      </motion.p>

      <motion.div className="prose" style={{ marginTop: 28 }} variants={stagger(0.08, 0.3)} initial="hidden" animate="show">
        {xp.body.map((p, i) => (
          <motion.p key={i} variants={blurIn}>{p}</motion.p>
        ))}
        <motion.div className="tags" variants={blurIn}>
          {xp.tags.map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </motion.div>
      </motion.div>

      {(xp.site || xp.instagram) && (
        <div className="actions">
          {xp.site && (
            <a className="btn btn--solid" href={xp.site.url} target="_blank" rel="noopener noreferrer">
              {xp.site.label} <ArrowUpRight />
            </a>
          )}
          {xp.instagram && (
            <a className="btn" href={xp.instagram.url} target="_blank" rel="noopener noreferrer">
              @{xp.instagram.handle} <ArrowUpRight />
            </a>
          )}
        </div>
      )}

      {xp.site && (
        <section className="embed section" style={{ marginTop: 48 }}>
          <div className="embed__label">
            <span>Site</span>
          </div>
          <BrowserFrame url={xp.site.url} label={xp.site.label} />
        </section>
      )}

      {xp.instagram && (
        <section className="embed section" style={{ marginTop: 48 }}>
          <div className="embed__label">
            <span>Instagram</span>
            <a className="more" href={xp.instagram.url} target="_blank" rel="noopener noreferrer">
              Abrir perfil <ArrowUpRight />
            </a>
          </div>
          <InstagramEmbed handle={xp.instagram.handle} />
        </section>
      )}

      <nav className="pager" aria-label="Outras experiências">
        <Link to={`/experiencia/${prev.slug}`}>
          <small>← Anterior</small>
          <span>{prev.company}</span>
        </Link>
        <Link to={`/experiencia/${next.slug}`}>
          <small>Próxima →</small>
          <span>{next.company}</span>
        </Link>
      </nav>
      <Footer />
    </Page>
  );
}
