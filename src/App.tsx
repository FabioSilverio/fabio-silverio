import { AnimatePresence, motion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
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

export default function App() {
  const location = useLocation();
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

  useEffect(() => {
    drawer.close();
    if (!location.hash) window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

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
          <motion.div className="drawer-backdrop open" style={{ opacity: backdrop, pointerEvents: backdropHits }} onClick={drawer.close} aria-hidden />
        </>
      )}

      <motion.aside
        className="sidebar"
        aria-label="Navegação principal"
        style={isDesktop ? undefined : { x: drawer.x, transition: "none" }}
        aria-hidden={!isDesktop && !drawer.open ? true : undefined}
        inert={!isDesktop && !drawer.open}
        onHoverStart={() => setInside(true)}
        onHoverEnd={() => setInside(false)}
      >
        <SidebarContent onNavigate={isDesktop ? undefined : drawer.close} focusable={isDesktop} inside={inside} />
      </motion.aside>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.25 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home chatReady={chatReady} />} />
            <Route path="/trabalhos" element={<Navigate to="/#trabalhos" replace />} />
            <Route path="/trabalhos/:id" element={<WorkDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
