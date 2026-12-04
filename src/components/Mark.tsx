import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Marca-texto que se desenha da esquerda para a direita. */
export function Mark({ children, delay = 0.6 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.mark
      className="mark"
      initial={{ backgroundSize: "0% 70%" }}
      animate={{ backgroundSize: "100% 70%" }}
      transition={{ duration: 0.8, delay, ease: [0.65, 0, 0.35, 1] }}
    >
      {children}
    </motion.mark>
  );
}
