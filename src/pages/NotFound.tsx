import { Link } from "react-router-dom";
import { BlurText } from "../components/BlurText";
import { Page } from "../components/Page";

export function NotFound() {
  return (
    <Page>
      <BlurText text="Página não encontrada." className="h1" />
      <p className="lead">
        Esse endereço não existe. <Link to="/" className="link">Voltar ao início</Link>
      </p>
    </Page>
  );
}
