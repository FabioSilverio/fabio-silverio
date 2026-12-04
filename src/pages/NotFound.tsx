import { Link } from "react-router-dom";
import { ShellFrame } from "../components/ShellFrame";

export function NotFound() {
  return (
    <ShellFrame>
      <section className="contact-section">
        <p className="contact-kicker">404</p>
        <h1 className="contact-heading">Página não encontrada.</h1>
        <div className="contact-pills">
          <Link to="/" className="pill-btn">Voltar ao início</Link>
        </div>
      </section>
    </ShellFrame>
  );
}
