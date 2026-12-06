import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useIsDesktop } from "../hooks/useMediaQuery";
import { DateMan } from "./DateMan";

type Theme = "light" | "dark";

/** Troca o tema com um cross-fade (View Transitions, quando o navegador tem) e guarda a escolha. */
function toggleTheme() {
  const root = document.documentElement;
  const next: Theme = root.dataset.theme === "light" ? "dark" : "light";
  const apply = () => {
    root.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#fcfcfb" : "#101010");
  };
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* sem storage: vale só nesta visita */
  }
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) doc.startViewTransition(apply);
  else apply();
}

const ThemeButton = () => (
  <button type="button" className="pill-btn theme-btn" onClick={toggleTheme} aria-label="Alternar modo claro e escuro" title="Modo claro / escuro">
    <svg className="theme-icon theme-icon--sun" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
    </svg>
    <svg className="theme-icon theme-icon--moon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </svg>
  </button>
);

/** Moldura do design: wrapper, linhas desenhadas e cabeçalho com o bonequinho, a data e as pílulas. */
export function ShellFrame({ children, home }: { children: ReactNode; home?: boolean }) {
  // no celular o bonequinho mora na barra fixa do topo (App), não aqui
  const isDesktop = useIsDesktop();
  return (
    <div className="page-wrapper" id={home ? "inicio" : undefined}>
      <div className="top-hairline"></div>
      <main className="shell">
        <div className="shell-rule-left"></div>
        <div className="shell-rule-right"></div>
        <header className="shell-header">
          {isDesktop && <DateMan />}
          <nav className="shell-pills" aria-label="Atalhos">
            <Link to="/#curriculo" className="pill-btn">Currículo</Link>
            <Link to="/#trabalhos" className="pill-btn">Trabalhos</Link>
            <a href="https://instagram.com/faaretz" target="_blank" rel="noopener noreferrer" className="pill-btn pill-btn--bold">@faaretz</a>
            <ThemeButton />
          </nav>
        </header>
        {children}
      </main>
    </div>
  );
}
