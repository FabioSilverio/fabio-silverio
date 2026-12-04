import { motion } from "motion/react";
import { skills } from "../data/profile";
import { ease } from "../lib/motion";

function Row({ items, reverse, duration }: { items: string[]; reverse?: boolean; duration: number }) {
  const doubled = [...items, ...items];
  return (
    <div className={`marquee__row${reverse ? " marquee__row--rev" : ""}`} style={{ ["--dur" as string]: `${duration}s` }}>
      {doubled.map((s, i) => (
        <span className="chip" key={i} aria-hidden={i >= items.length}>
          <span className="chip__dot" />
          {s}
        </span>
      ))}
    </div>
  );
}

/** Habilidades passando em duas faixas, em sentidos opostos. */
export function SkillsMarquee({ play }: { play: boolean }) {
  const half = Math.ceil(skills.length / 2);
  return (
    <motion.div
      className="marquee"
      data-swipe-ignore
      aria-label={`Habilidades: ${skills.join(", ")}`}
      initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
      animate={play ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={{ duration: 0.8, ease, delay: 0.35 }}
    >
      <Row items={skills.slice(0, half)} duration={46} />
      <Row items={skills.slice(half)} duration={52} reverse />
    </motion.div>
  );
}
