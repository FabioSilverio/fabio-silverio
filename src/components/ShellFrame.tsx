import type { ReactNode } from "react";
import { Link } from "react-router-dom";

/** Moldura do design: wrapper, linhas desenhadas e cabeçalho com pílulas. */
export function ShellFrame({ children, home }: { children: ReactNode; home?: boolean }) {
  return (
    <div className="page-wrapper" id={home ? "inicio" : undefined}>
      <div className="top-hairline"></div>
      <main className="shell">
        <div className="shell-rule-left"></div>
        <div className="shell-rule-right"></div>
        <header className="shell-header">
          <Link to="/#curriculo" className="pill-btn">Currículo</Link>
          <Link to="/#trabalhos" className="pill-btn">Trabalhos</Link>
          <a href="https://instagram.com/faaretz" target="_blank" rel="noopener noreferrer" className="pill-btn pill-btn--bold">@faaretz</a>
        </header>
        {children}
      </main>
    </div>
  );
}
