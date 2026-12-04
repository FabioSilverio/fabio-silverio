import { motion } from "motion/react";
import { blurIn, ease, stagger } from "../lib/motion";

/** Abertura: ícone e nome surgem do desfoque; depois o ícone voa para o lugar dele. */
export function Splash() {
  return (
    <motion.div
      className="splash"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease, delay: 0.05 } }}
      aria-hidden
    >
      <div className="splash__inner">
        <motion.img
          layoutId="brand-icon"
          className="splash__icon"
          src="/img/icone-128.png"
          alt=""
          initial={{ scale: 0.4, opacity: 0, filter: "blur(12px)", rotate: -30 }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)", rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        />
        <motion.div
          className="splash__word"
          variants={stagger(0.06, 0.25)}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0, y: -6, filter: "blur(8px)", transition: { duration: 0.3 } }}
        >
          {"fabio".split("").map((l, i) => (
            <motion.span key={i} variants={blurIn}>
              {l}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
