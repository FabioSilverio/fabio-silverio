import { AnimatePresence, motion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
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

  return (
    <>
      {!isDesktop && (
        <>
          <div className="mobile-topbar">
            <Brand compact />
            <button className="menu-toggle" aria-label="Abrir menu" onClick={() => (drawer.open ? drawer.close() : drawer.peekOpen())}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="7" x2="20" y2="7"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="17" x2="20" y2="17"></line>
              </svg>
            </button>
          </div>
          <motion.div className="drawer-backdrop open" style={{ opacity: backdrop, pointerEvents: drawer.open ? "auto" : "none" }} onClick={drawer.close} aria-hidden />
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
