import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { Experience } from "../data/profile";
import { ChevronRight } from "./Icons";

export function Logo({ xp, size = 40 }: { xp: Experience; size?: number }) {
  return (
    <span className="xp__logo" style={{ width: size, height: size }}>
      {xp.logo ? <img src={xp.logo} alt="" /> : xp.initials}
    </span>
  );
}

export function XpRow({ xp, index }: { xp: Experience; index: number }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 260, damping: 30, delay: index * 0.05 }}
    >
      <Link to={`/experiencia/${xp.slug}`} className="xp" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <motion.span
          className="nav__pill"
          style={{ borderRadius: 14 }}
          initial={false}
          animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.97 }}
          transition={{ type: "spring", stiffness: 500, damping: 36 }}
        />
        <Logo xp={xp} />
        <span style={{ minWidth: 0 }}>
          <span className="xp__role" style={{ display: "block" }}>{xp.role}</span>
          <span className="xp__co">
            {xp.company}
            {xp.place ? ` · ${xp.place}` : ""}
          </span>
        </span>
        <span className="xp__end">
          {xp.current && (
            <span className="now">
              <span className="now__dot" /> Atual
            </span>
          )}
          <motion.span animate={{ x: hover ? 3 : 0, opacity: hover ? 1 : 0.6 }} style={{ display: "grid" }}>
            <ChevronRight size={16} />
          </motion.span>
        </span>
      </Link>
    </motion.div>
  );
}
