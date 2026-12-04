import { motion } from "motion/react";
import { BlurText } from "../components/BlurText";
import { Footer } from "../components/Footer";
import { Page } from "../components/Page";
import { skills } from "../data/profile";
import { XpList } from "./Home";

export function Experience() {
  return (
    <Page>
      <BlurText text="Experiência" className="h1" />
      <motion.p className="lead" initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.2, duration: 0.6 }}>
        Marketing, design e vídeo: de agência a liderança de marketing.
      </motion.p>
      <div className="section" style={{ marginTop: 36 }}>
        <XpList />
      </div>
      <section className="section">
        <div className="section__head">
          <h2 className="h2">Habilidades e competências</h2>
        </div>
        <motion.div className="skills-cloud" initial="hidden" whileInView="show" viewport={{ once: true }} variants={{ show: { transition: { staggerChildren: 0.03 } } }}>
          {skills.map((s) => (
            <motion.span
              key={s}
              className="chip"
              variants={{ hidden: { opacity: 0, scale: 0.85, filter: "blur(4px)" }, show: { opacity: 1, scale: 1, filter: "blur(0px)" } }}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              {s}
            </motion.span>
          ))}
        </motion.div>
      </section>
      <Footer />
    </Page>
  );
}
