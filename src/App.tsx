import { AnimatePresence, motion, useTransform } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Brand } from "./components/Brand";
import { SidebarContent } from "./components/Sidebar";
import { Splash } from "./components/Splash";
import { ThemeToggle } from "./components/ThemeToggle";
import { useDrawer } from "./hooks/useDrawer";
import { useIsDesktop, useReducedMotion } from "./hooks/useMediaQuery";
import { IntroContext } from "./lib/intro";
import { Experience } from "./pages/Experience";
import { ExperienceDetail } from "./pages/ExperienceDetail";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Works } from "./pages/Works";
import { WorkDetail } from "./pages/WorkDetail";

const INTRO_KEY = "intro-seen";

function shouldIntro(path: string) {
  if (path !== "/") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return !sessionStorage.getItem(INTRO_KEY);
  } catch {
    return true;
  }
}

export default function App() {
  const location = useLocation();
  const isDesktop = useIsDesktop();
  const reduced = useReducedMotion();
  const drawer = useDrawer(!isDesktop);

  const [splash, setSplash] = useState(() => shouldIntro(location.pathname));
  const [chat, setChat] = useState(!splash);
  const wasIntro = useRef(splash);

  // 1) abertura → 2) ícone voa para a sidebar → 3) no celular a gaveta
  // aparece e desliza para a esquerda → 4) o chatbot começa a falar
  useEffect(() => {
    if (!splash) return;
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* sem armazenamento */
    }
    const t = window.setTimeout(() => setSplash(false), 1450);
    return () => window.clearTimeout(t);
  }, [splash]);

  useEffect(() => {
    if (splash || chat) return;
    let cancelled = false;
    const run = async () => {
      await new Promise((r) => setTimeout(r, 450));
      if (!isDesktop && wasIntro.current && !reduced) await drawer.peek();
      if (!cancelled) setChat(true);
    };
    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [splash]);

  // fecha a gaveta ao trocar de página
  useEffect(() => {
    drawer.close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search]);

  const intro = useMemo(() => ({ splash, ready: !splash, chat }), [splash, chat]);

  // a página acompanha a gaveta: desliza um pouco, encolhe e escurece
  const progress = useTransform(drawer.x, (v) => Math.min(1, Math.max(0, 1 + v / drawer.width.current)));
  const stageTransform = useTransform(progress, (p) => (p < 0.001 ? "none" : `translate3d(${p * 56}px,0,0) scale(${1 - p * 0.05})`));
  const stageRadius = useTransform(progress, (p) => p * 22);
  const drawerShadow = useTransform(progress, (p) => (p < 0.001 ? "none" : "var(--shadow-lg)"));

  return (
    <IntroContext.Provider value={intro}>
      <div className="app">
        {isDesktop ? (
          <aside className="sidebar--fixed" aria-label="Menu lateral">
            <SidebarContent show={!splash} hideIcon={splash} flyIcon focusable />
          </aside>
        ) : (
          <>
            <motion.div
              className="scrim"
              style={{ opacity: progress, pointerEvents: drawer.open ? "auto" : "none" }}
              onClick={drawer.close}
              aria-hidden
            />
            <motion.aside
              className="drawer"
              style={{ x: drawer.x, boxShadow: drawerShadow }}
              aria-label="Menu lateral"
              aria-hidden={!drawer.open}
              inert={!drawer.open}
            >
              <SidebarContent show onNavigate={drawer.close} />
            </motion.aside>
          </>
        )}

        <motion.div className="stage" style={isDesktop ? undefined : { transform: stageTransform, borderRadius: stageRadius, overflow: "clip" }}>
          <div className="top-fade" aria-hidden />
          {!isDesktop && (
            <header className="m-header">
              <Brand flyIcon={!splash} />
              <ThemeToggle />
            </header>
          )}
          <main className="main">
            <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/trabalhos" element={<Works />} />
                <Route path="/trabalhos/:id" element={<WorkDetail />} />
                <Route path="/experiencia" element={<Experience />} />
                <Route path="/experiencia/:slug" element={<ExperienceDetail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AnimatePresence>
          </main>
        </motion.div>

        <AnimatePresence>{splash && <Splash key="splash" />}</AnimatePresence>
      </div>
    </IntroContext.Provider>
  );
}
