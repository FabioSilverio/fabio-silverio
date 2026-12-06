import { animate, useMotionValue } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

const drawerWidth = () => 224; // --sidebar-w do design

/**
 * Gaveta lateral do celular controlada por gesto:
 * deslizar para a direita abre, deslizar para a esquerda fecha.
 * A gaveta acompanha o dedo e solta com a velocidade do gesto (spring).
 */
export function useDrawer(enabled: boolean) {
  const width = useRef(typeof window === "undefined" ? 300 : drawerWidth());
  const x = useMotionValue(-width.current);
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);

  // O estado do React (que re-renderiza a página inteira) e a trava de rolagem
  // (que faz o navegador recalcular o layout) só mudam quando a mola termina:
  // assim nada pesado roda durante a animação e ela não engasga.
  const settle = useCallback(
    (next: boolean, velocity = 0) => {
      openRef.current = next;
      // destrava a rolagem imediatamente ao fechar para não bloquear âncoras durante a mola
      if (!next) document.documentElement.style.overflow = "";
      const anim = animate(x, next ? 0 : -width.current, {
        type: "spring",
        stiffness: 620,
        damping: 50,
        mass: 0.8,
        velocity,
        restDelta: 0.5,
        restSpeed: 20,
      });
      anim.then(() => {
        if (openRef.current === next) setOpen(next);
      });
      return anim;
    },
    [x],
  );

  useEffect(() => {
    const onResize = () => {
      width.current = drawerWidth();
      if (!openRef.current) x.set(-width.current);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [x]);

  useEffect(() => {
    if (!enabled) {
      openRef.current = false;
      setOpen(false);
      x.set(-width.current);
      return;
    }

    let sx = 0;
    let sy = 0;
    let startX = 0;
    let lastX = 0;
    let lastT = 0;
    let vel = 0;
    let mode: null | "h" | "v" | "skip" = null;

    const onStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        mode = "skip";
        return;
      }
      const t = e.touches[0];
      sx = lastX = t.clientX;
      sy = t.clientY;
      lastT = performance.now();
      vel = 0;
      const target = e.target as Element | null;
      mode = target?.closest("[data-swipe-ignore]") ? "skip" : null;
    };

    const onMove = (e: TouchEvent) => {
      if (mode === "skip" || mode === "v") return;
      const t = e.touches[0];
      const dx = t.clientX - sx;
      const dy = t.clientY - sy;
      if (mode === null) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        const horizontal = Math.abs(dx) > Math.abs(dy) * 1.2;
        const wanted = openRef.current ? dx < 0 : dx > 0;
        if (!horizontal || !wanted) {
          mode = "v";
          return;
        }
        mode = "h";
        x.stop();
        startX = x.get() - dx;
      }
      if (e.cancelable) e.preventDefault();
      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      vel = vel * 0.2 + ((t.clientX - lastX) / dt) * 1000 * 0.8;
      lastX = t.clientX;
      lastT = now;
      let next = startX + dx;
      if (next > 0) next = Math.sqrt(next) * 2; // resistência elástica além do limite
      x.set(Math.max(-width.current, next));
    };

    const onEnd = () => {
      if (mode !== "h") {
        mode = null;
        return;
      }
      mode = null;
      const projected = x.get() + vel * 0.18;
      settle(projected > -width.current / 2, vel);
    };

    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onEnd);
    window.addEventListener("touchcancel", onEnd);
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
      window.removeEventListener("touchcancel", onEnd);
    };
  }, [enabled, settle, x]);

  // trava a rolagem da página com a gaveta aberta
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && settle(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, settle]);

  const close = useCallback(() => openRef.current && settle(false), [settle]);

  /** Abre e fecha sozinha: mostra que a gaveta existe. */
  const peek = useCallback(async () => {
    await settle(true);
    await new Promise((r) => setTimeout(r, 750));
    await settle(false);
  }, [settle]);

  const peekOpen = useCallback(() => settle(true), [settle]);

  return { x, open, close, peek, peekOpen, width };
}
