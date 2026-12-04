import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { BlurText } from "../components/BlurText";
import { Chat } from "../components/Chat";
import { ArrowRight } from "../components/Icons";
import { Mark } from "../components/Mark";
import { Page } from "../components/Page";
import { SkillsMarquee } from "../components/SkillsMarquee";
import { WorkCard } from "../components/WorkCard";
import { XpRow } from "../components/XpRow";
import { experiences, works } from "../data/profile";
import { useIntro } from "../lib/intro";
import { blurIn, ease } from "../lib/motion";
import { Footer } from "../components/Footer";

const picks = ["ig-dfkqkebbpwq", "ig-djpnlrjsotu", "cinco-vias", "ig-deeo7bwbcpn", "ig-djvfpngsoxr", "live-intro"]
  .map((id) => works.find((w) => w.id === id))
  .filter((w): w is NonNullable<typeof w> => !!w);

export function Home() {
  const { ready, chat } = useIntro();

  return (
    <Page>
      <section>
        {ready ? (
          <BlurText text="Oi, eu sou o Fabio." className="h1" delay={0.1} />
        ) : (
          <h1 className="h1" style={{ opacity: 0 }}>Oi, eu sou o Fabio.</h1>
        )}
        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
          animate={ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
          transition={{ duration: 0.7, ease, delay: 0.35 }}
        >
          {ready ? <Mark delay={0.9}>Head de Marketing e Design</Mark> : "Head de Marketing e Design"} na{" "}
          <Link to="/experiencia/pandora" className="link">Pandora Tecnologia</Link>. Faço design, edição de vídeo e
          AI training, e crio o <strong>fabiosofias</strong>.
        </motion.p>

        <SkillsMarquee play={ready} />
        <Chat start={chat} />
        <motion.p
          className="chat__note"
          initial={{ opacity: 0 }}
          animate={chat ? { opacity: 1 } : undefined}
          transition={{ delay: 0.8 }}
        >
          Nada do que você escreve sai do seu navegador.
        </motion.p>
      </section>

      <motion.section className="section" initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={blurIn}>
        <div className="section__head">
          <h2 className="h2">Trabalhos selecionados</h2>
          <Link to="/trabalhos" className="more">Ver todos <ArrowRight /></Link>
        </div>
        <div className="grid">
          {picks.map((w, i) => (
            <WorkCard key={w.id} work={w} index={i} />
          ))}
        </div>
      </motion.section>

      <motion.section className="section" initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={blurIn}>
        <div className="section__head">
          <h2 className="h2">Experiência</h2>
          <Link to="/experiencia" className="more">Currículo <ArrowRight /></Link>
        </div>
        <XpList />
      </motion.section>

      <Footer />
    </Page>
  );
}

export function XpList() {
  return (
    <div className="xp-list">
      {experiences.map((e, i) => (
        <XpRow key={e.slug} xp={e} index={i} />
      ))}
    </div>
  );
}
