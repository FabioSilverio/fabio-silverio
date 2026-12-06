import { useTransform } from "motion/react";
import * as m from "motion/react-m";
import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { DateMan } from "./components/DateMan";
import { Brand } from "./components/Brand";
import { SidebarContent } from "./components/Sidebar";
import { useDrawer } from "./hooks/useDrawer";
import { useIsDesktop, useReducedMotion } from "./hooks/useMediaQuery";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { WorkDetail } from "./pages/WorkDetail";

const INTRO_KEY = "intro-seen";

function firstVisit() {
  try {
    const seen = sessionStorage.getItem(INTRO_KEY);
    sessionStorage.setItem(INTRO_KEY, "1");
    return !seen;
  } catch {
    return true;
  }
}

// avaliado uma vez por carregamento da página
const FIRST_VISIT = typeof window !== "undefined" && window.location.pathname === "/" && firstVisit();

/**
 * Rotas isoladas da sidebar/gaveta: mantém a Home montada após a primeira visita
 * para que ir e voltar de um projeto seja instantâneo (0ms, sem remontar os cards).
 */
const MainRoutes = memo(function MainRoutes({ chatReady, onRouteChange }: { chatReady: boolean; onRouteChange: () => void }) {
  const location = useLocation();
  const navType = useNavigationType();
  const isHome = location.pathname === "/";
  const [homeVisited, setHomeVisited] = useState(isHome);
  const homeScrollY = useRef(0);
  const isHomeRef = useRef(isHome);
  isHomeRef.current = isHome;
  const wasHome = useRef(isHome);
  const prevPath = useRef(location.pathname);

  if (isHome && !homeVisited) setHomeVisited(true);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // guarda a posição de rolagem da Home para restaurar ao voltar
  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => {
      if (isHomeRef.current) homeScrollY.current = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useLayoutEffect(() => {
    if (prevPath.current !== location.pathname) {
      prevPath.current = location.pathname;
      onRouteChange();
    }

    if (isHome) {
      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: wasHome.current ? "smooth" : "instant", block: "start" });
        }
      } else if (!wasHome.current) {
        const y = navType === "POP" ? homeScrollY.current : 0;
        window.scrollTo({ top: y, left: 0, behavior: "instant" });
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    wasHome.current = isHome;
  }, [isHome, location.pathname, location.hash, location.key, navType, onRouteChange]);

  return (
    <>
      {homeVisited && (
        <div style={isHome ? undefined : { display: "none" }}>
          <Home chatReady={chatReady} />
        </div>
      )}
      {!isHome && (
        <div key={location.pathname} className="route-enter">
          <Routes location={location}>
            <Route path="/trabalhos" element={<Navigate to="/#trabalhos" replace />} />
            <Route path="/trabalhos/:id" element={<WorkDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      )}
    </>
  );
});

export default function App() {
  const isDesktop = useIsDesktop();
  const reduced = useReducedMotion();
  const drawer = useDrawer(!isDesktop);
  const [chatReady, setChatReady] = useState(false);
  const [inside, setInside] = useState(false);
  const started = useRef(false);

  // Entrada: o logo e o nome sobem; no celular a sidebar aparece e desliza
  // para a esquerda; então o chatbot manda a primeira mensagem.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (async () => {
      await new Promise((r) => setTimeout(r, 1100));
      if (FIRST_VISIT && !isDesktop && !reduced) await drawer.peek();
      setChatReady(true);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const backdrop = useTransform(drawer.x, (v) => Math.min(1, Math.max(0, 1 + v / drawer.width.current)));
  // o fundo escuro passa a receber toques assim que a gaveta começa a abrir, sem esperar o React
  const backdropHits = useTransform(drawer.x, (v) => (v > -drawer.width.current + 2 ? "auto" : "none"));

  return (
    <>
      {!isDesktop && (
        <>
          <div className="mobile-topbar">
            <Brand compact />
            {/* o bonequinho e a data ficam na barra do topo; o menu abre deslizando da borda esquerda */}
            <DateMan />
          </div>
          <m.div className="drawer-backdrop open" style={{ opacity: backdrop, pointerEvents: backdropHits }} onClick={drawer.close} aria-hidden />
        </>
      )}

      <m.aside
        className="sidebar"
        aria-label="Navegação principal"
        style={isDesktop ? undefined : { x: drawer.x, transition: "none" }}
        aria-hidden={!isDesktop && !drawer.open ? true : undefined}
        inert={!isDesktop && !drawer.open}
        onHoverStart={isDesktop ? () => setInside(true) : undefined}
        onHoverEnd={isDesktop ? () => setInside(false) : undefined}
      >
        <SidebarContent onNavigate={isDesktop ? undefined : drawer.close} focusable={isDesktop} inside={inside} />
      </m.aside>

      <MainRoutes chatReady={chatReady} onRouteChange={drawer.close} />
    </>
  );
}
