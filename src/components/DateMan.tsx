import { memo, useEffect, useRef } from "react";

/*
 * O bonequinho do cabeçalho, no estilo do site do Benji Taylor: ele fica em pé
 * na linha do cabeçalho, senta com as pernas penduradas, levanta, puxa a data
 * de fora da tela até o lugar dela e senta do lado. Depois balança as pernas,
 * olha para trás de vez em quando e acena quando o mouse passa por cima.
 * O desenho é feito de traços com contorno e acompanha o tema claro/escuro.
 */

type Pose = {
  torso: number; // inclinação do tronco (graus, + = para frente)
  head: number;
  lh: number; lk: number; // perna de trás: quadril e joelho
  rh: number; rk: number; // perna da frente
  ls: number; le: number; // braço de trás: ombro e cotovelo
  rs: number; re: number; // braço da frente
  sit: number; // 0 em pé, 1 sentado na linha
  look: number; // 1 olha para frente, -1 olha para trás (só o olho e a cabeça, o corpo não vira)
};

const TH = 8.6, SH = 8.6, TO = 11.5, UA = 6.3, FA = 6.3, HR = 4.1;
const rad = Math.PI / 180;
const KEYS = Object.keys({ torso: 0, head: 0, lh: 0, lk: 0, rh: 0, rk: 0, ls: 0, le: 0, rs: 0, re: 0, sit: 0, look: 0 }) as (keyof Pose)[];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const f2 = (n: number) => Math.round(n * 100) / 100;
const mix = (a: Pose, b: Pose, t: number) => {
  const o = {} as Pose;
  for (const k of KEYS) o[k] = lerp(a[k], b[k], t);
  return o;
};

const STAND: Pose = { torso: 0, head: 0, lh: 4, lk: 2, rh: -4, rk: 2, ls: -6, le: 10, rs: 6, re: 10, sit: 0, look: 1 };

const stand = (t: number): Pose => ({ ...STAND, torso: Math.sin(t / 700) * 1.2, ls: -6 + Math.sin(t / 700) * 2, rs: 6 - Math.sin(t / 700) * 2 });

/** De vez em quando olha para trás: o olho atravessa a cabeça e volta, sem espelhar o corpo. */
const lookBack = (t: number) => {
  const c = t % 9000;
  if (c < 7400) return 1;
  if (c < 7700) return lerp(1, -1, ease((c - 7400) / 300));
  if (c < 8700) return -1;
  return lerp(-1, 1, ease((c - 8700) / 300));
};

const isTurningHead = (t: number) => {
  const c = t % 9000;
  return (c >= 7400 && c < 7750) || c >= 8680;
};

const sit = (t: number, calm = 1): Pose => ({
  torso: -4,
  head: Math.sin(t / 1300) * 4 - (1 - lookBack(t)) * 4,
  lh: 84,
  lk: 82 + Math.sin(t / 260) * 16 * calm,
  rh: 88,
  rk: 82 + Math.sin(t / 260 + 2.2) * 16 * calm,
  ls: -32,
  le: 8,
  rs: -24,
  re: 6,
  sit: 1,
  look: lookBack(t),
});

const walk = (ph: number, extra?: Partial<Pose>): Pose => ({
  torso: 4,
  head: 0,
  lh: 26 * Math.sin(ph),
  lk: 8 + 26 * Math.max(0, Math.sin(ph + 1.3)),
  rh: -26 * Math.sin(ph),
  rk: 8 + 26 * Math.max(0, Math.sin(ph + 1.3 + Math.PI)),
  ls: -22 * Math.sin(ph),
  le: 18,
  rs: 22 * Math.sin(ph),
  re: 18,
  sit: 0,
  look: 1,
  ...extra,
});

type Geo = { W: number; DW: number };
type Seg = {
  dur: number;
  dir: 1 | -1 | ((t: number) => 1 | -1);
  x?: (g: Geo) => number; // posição fixa
  from?: (g: Geo) => number; // ou caminha de from até to
  to?: (g: Geo) => number;
  pose: (t: number, ph: number, u: number) => Pose;
  date: "hidden" | "pull" | "rest";
};

const start = (g: Geo) => g.W - 12;
const edge = (g: Geo) => g.W - 4;
const beside = (g: Geo) => g.W - g.DW - 11;
const walkDur = (px: number) => Math.max(320, Math.abs(px) * 26);

function script(g: Geo): Seg[] {
  return [
    { dur: 1000, dir: 1, x: start, pose: (t) => ({ ...stand(t), look: -1, head: -6 }), date: "hidden" },
    { dur: 650, dir: 1, x: start, pose: (t) => ({ ...stand(t), head: 6 }), date: "hidden" },
    { dur: 450, dir: 1, x: start, pose: (t) => ({ ...stand(t), look: -1 }), date: "hidden" },
    { dur: 3200, dir: 1, x: start, pose: (t, _p, u) => ({ ...sit(t, u < 0.2 ? 0 : 1), look: 1 }), date: "hidden" },
    { dur: 600, dir: 1, x: start, pose: (t) => stand(t), date: "hidden" },
    { dur: walkDur(edge(g) - start(g)), dir: 1, from: start, to: edge, pose: (_t, ph) => walk(ph), date: "hidden" },
    { dur: 520, dir: 1, x: edge, pose: () => ({ ...STAND, torso: 22, ls: 92, le: -6, rs: 98, re: -6, lh: 10, rh: -14, lk: 14, rk: 4 }), date: "hidden" },
    {
      dur: walkDur(g.DW + 10) * 1.25,
      dir: 1,
      from: edge,
      to: beside,
      pose: (_t, ph) => walk(ph, { torso: -12, ls: 82, le: -4, rs: 88, re: -4 }),
      date: "pull",
    },
    { dur: 450, dir: 1, x: beside, pose: (t) => stand(t), date: "rest" },
    { dur: 1100, dir: 1, x: beside, pose: (t) => ({ ...stand(t), rs: 158, re: 18 + Math.sin(t / 90) * 22 }), date: "rest" },
    { dur: 400, dir: 1, x: beside, pose: (t) => stand(t), date: "rest" },
    // parado: sentado do lado da data, olhando para trás de vez em quando
    {
      dur: Infinity,
      dir: 1,
      x: beside,
      pose: (t) => sit(t),
      date: "rest",
    },
  ];
}

const DONE_KEY = "dateman-played";

export const DateMan = memo(function DateMan() {
  const stage = useRef<HTMLDivElement>(null);
  const dateEl = useRef<HTMLSpanElement>(null);
  const parts = useRef<(SVGPathElement | null)[]>([]);
  const head = useRef<SVGCircleElement>(null);
  const eye = useRef<SVGCircleElement>(null);
  const hover = useRef(false);
  const wakeRef = useRef<(() => void) | null>(null);

  const label = new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long" });

  useEffect(() => {
    const st = stage.current, de = dateEl.current;
    if (!st || !de) return;
    const geo: Geo = { W: st.clientWidth, DW: de.offsetWidth };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let played = false;
    try {
      played = sessionStorage.getItem(DONE_KEY) === "1";
    } catch {
      /* sem storage: toca a entrada */
    }
    const segs = script(geo);
    let si = played || reduce ? segs.length - 1 : 0;
    let segStart = performance.now();
    let pausedAt = 0;
    let from: Pose = si ? sit(0) : STAND;
    let shown: Pose = from;
    let wave = 0;
    let ph = 0;
    let lastX = NaN;
    let lastDraw = 0;
    let visible = true;
    let raf = 0;

    // cache de atributos SVG para não reescrever o DOM sem mudança
    const prevD = ["", "", "", "", ""];
    let prevHcX = "", prevHcY = "", prevEyeX = "", prevEyeY = "", prevDateT = "";

    const setAttr = (el: Element | null, name: string, val: string, prev: string) => {
      if (val !== prev && el) el.setAttribute(name, val);
      return val;
    };

    const draw = (x: number, d: 1 | -1, p: Pose) => {
      const s = Math.sin, c = Math.cos;
      const footY = (h: number, k: number) => c(h * rad) * TH + c((h - k) * rad) * SH;
      const hipY = lerp(-Math.max(footY(p.lh, p.lk), footY(p.rh, p.rk)) - 1, -1.4, p.sit);
      const hx = f2(x), hy = f2(hipY);
      const leg = (h: number, k: number) => {
        const knX = hx + s(h * rad) * TH * d, knY = hy + c(h * rad) * TH;
        const ftX = knX + s((h - k) * rad) * SH * d, ftY = knY + c((h - k) * rad) * SH;
        return `M${hx} ${hy}L${f2(knX)} ${f2(knY)}L${f2(ftX)} ${f2(ftY)}l${2.2 * d} 0`;
      };
      const t = p.torso * rad;
      const shX = hx + s(t) * (TO - 1.6) * d, shY = hy - c(t) * (TO - 1.6);
      const arm = (a: number, e: number) => {
        const elX = shX + s(a * rad) * UA * d, elY = shY + c(a * rad) * UA;
        const hdX = elX + s((a + e) * rad) * FA * d, hdY = elY + c((a + e) * rad) * FA;
        return `M${f2(shX)} ${f2(shY)}L${f2(elX)} ${f2(elY)}L${f2(hdX)} ${f2(hdY)}`;
      };
      const nkX = hx + s(t) * TO * d, nkY = hy - c(t) * TO;
      const ht = t + p.head * rad;
      const hcX = nkX + s(ht) * (HR + 0.8) * d, hcY = nkY - c(ht) * (HR + 0.8);
      const ds = [arm(p.ls, p.le), leg(p.lh, p.lk), `M${hx} ${hy}L${f2(nkX)} ${f2(nkY)}`, leg(p.rh, p.rk), arm(p.rs, p.re)];
      for (let i = 0; i < 5; i++) {
        const dd = ds[i];
        if (dd !== prevD[i]) {
          prevD[i] = dd;
          parts.current[i * 2]?.setAttribute("d", dd);
          parts.current[i * 2 + 1]?.setAttribute("d", dd);
        }
      }
      prevHcX = setAttr(head.current, "cx", String(f2(hcX)), prevHcX);
      prevHcY = setAttr(head.current, "cy", String(f2(hcY)), prevHcY);
      prevEyeX = setAttr(eye.current, "cx", String(f2(hcX + 1.5 * d * p.look)), prevEyeX);
      prevEyeY = setAttr(eye.current, "cy", String(f2(hcY - 0.4)), prevEyeY);
    };

    const frame = (now: number) => {
      if (!visible || document.hidden) {
        raf = 0;
        pausedAt = now;
        return;
      }

      const isIntro = si < segs.length - 1;
      const localCheck = now - segStart;
      const activeMotion = isIntro || hover.current || wave > 0.01 || isTurningHead(localCheck);

      // sentado em repouso: ~30fps é indistinguível de 120fps num bonequinho de 12px e corta 75% do custo
      if (!activeMotion && lastDraw && now - lastDraw < 32) {
        raf = requestAnimationFrame(frame);
        return;
      }
      lastDraw = now;

      let seg = segs[si];
      let local = now - segStart;
      while (local >= seg.dur && si < segs.length - 1) {
        segStart += seg.dur;
        local = now - segStart;
        si++;
        seg = segs[si];
        from = shown;
        if (si === segs.length - 1) {
          try {
            sessionStorage.setItem(DONE_KEY, "1");
          } catch {
            /* ok */
          }
        }
      }
      const u = Math.min(1, local / seg.dur);
      const x = seg.x ? seg.x(geo) : lerp(seg.from!(geo), seg.to!(geo), ease(u));
      if (!Number.isNaN(lastX)) ph += (x - lastX) * 0.42;
      lastX = x;
      const d = typeof seg.dir === "function" ? seg.dir(local) : seg.dir;
      const calm = reduce ? 0 : 1;
      let target = seg.pose(reduce ? 0 : local, ph * d, u);
      if (calm === 0) target = { ...target, lk: 82, rk: 82 };

      // aceno quando o mouse passa por cima (só depois da entrada)
      wave = lerp(wave, hover.current && si === segs.length - 1 ? 1 : 0, 0.12);
      if (wave > 0.01) target = { ...target, rs: lerp(target.rs, 160, wave), re: lerp(target.re, 20 + Math.sin(now / 90) * 24, wave) };

      shown = mix(from, target, ease(Math.min(1, local / 240)));
      draw(x, d, shown);

      // a data: escondida à direita, puxada pela mão dele, ou no lugar
      const rest = geo.W - geo.DW;
      const off = seg.date === "hidden" ? geo.DW + 16 : seg.date === "rest" ? 0 : Math.max(0, x + 11 - rest);
      const nextT = `translateX(${off.toFixed(2)}px)`;
      if (nextT !== prevDateT) {
        prevDateT = nextT;
        de.style.transform = nextT;
      }

      // com movimento reduzido e sem hover, desenha uma vez e para o loop
      if (reduce && si === segs.length - 1 && !hover.current && wave <= 0.01) {
        raf = 0;
        return;
      }

      raf = requestAnimationFrame(frame);
    };

    const ensureLoop = () => {
      if (raf || !visible || document.hidden) return;
      if (pausedAt && si < segs.length - 1) {
        segStart += performance.now() - pausedAt;
      }
      pausedAt = 0;
      lastDraw = 0;
      raf = requestAnimationFrame(frame);
    };
    wakeRef.current = ensureLoop;

    const ro = new ResizeObserver(() => {
      const w = st.clientWidth;
      const dw = de.offsetWidth;
      if (w > 0) {
        geo.W = w;
        geo.DW = dw;
        lastDraw = 0;
        ensureLoop();
      }
    });
    ro.observe(st);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) ensureLoop();
    });
    io.observe(st);

    const onVis = () => {
      if (!document.hidden) ensureLoop();
    };
    document.addEventListener("visibilitychange", onVis);

    ensureLoop();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      wakeRef.current = null;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const limb = (i: number) => (
    <g key={i}>
      <path ref={(el) => void (parts.current[i * 2] = el)} className="dm-ink" />
      <path ref={(el) => void (parts.current[i * 2 + 1] = el)} className="dm-fill" />
    </g>
  );

  return (
    <div
      ref={stage}
      className="dateman"
      onMouseEnter={() => {
        hover.current = true;
        wakeRef.current?.();
      }}
      onMouseLeave={() => (hover.current = false)}
    >
      <span className="dateman-clip">
        <span ref={dateEl} className="dateman-date">{label}</span>
      </span>
      <svg className="dateman-svg" aria-hidden="true">
        {[0, 1, 2, 3, 4].map(limb)}
        <circle ref={head} r={HR} className="dm-head" />
        <circle ref={eye} r={0.9} className="dm-eye" />
      </svg>
    </div>
  );
});
