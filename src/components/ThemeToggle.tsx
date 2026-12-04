import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Moon, Sun } from "./Icons";

const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

function current(): "light" | "dark" {
  const t = document.documentElement.dataset.theme;
  if (t === "light" || t === "dark") return t;
  return systemDark() ? "dark" : "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(() => current());

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => !document.documentElement.dataset.theme && setTheme(current());
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* armazenamento indisponível */
    }
    setTheme(next);
  };

  return (
    <motion.button
      type="button"
      className="icon-btn"
      onClick={toggle}
      whileTap={{ scale: 0.88 }}
      aria-label={theme === "dark" ? "Usar tema claro" : "Usar tema escuro"}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, scale: 0.4, opacity: 0, filter: "blur(4px)" }}
          animate={{ rotate: 0, scale: 1, opacity: 1, filter: "blur(0px)" }}
          exit={{ rotate: 90, scale: 0.4, opacity: 0, filter: "blur(4px)" }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
          style={{ display: "grid" }}
        >
          {theme === "dark" ? <Moon /> : <Sun />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
