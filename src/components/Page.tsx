import { motion } from "motion/react";
import type { ReactNode } from "react";
import { ease } from "../lib/motion";

export function Page({ children }: { children: ReactNode }) {
  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease } }}
      exit={{ opacity: 0, y: -6, filter: "blur(6px)", transition: { duration: 0.18, ease } }}
    >
      {children}
    </motion.div>
  );
}
