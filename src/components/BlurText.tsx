import { motion } from "motion/react";
import { blurIn, stagger } from "../lib/motion";

type Props = {
  text: string;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  delay?: number;
  gap?: number;
};

/** Revela o texto palavra por palavra saindo do desfoque. */
export function BlurText({ text, as = "h1", className, delay = 0, gap = 0.045 }: Props) {
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag className={className} variants={stagger(gap, delay)} initial="hidden" animate="show" aria-label={text}>
      {words.map((w, i) => (
        <motion.span key={i} variants={blurIn} style={{ display: "inline-block", whiteSpace: "pre" }} aria-hidden>
          {w}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
