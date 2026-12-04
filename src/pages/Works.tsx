import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useSearchParams } from "react-router-dom";
import { BlurText } from "../components/BlurText";
import { Footer } from "../components/Footer";
import { Page } from "../components/Page";
import { WorkCard } from "../components/WorkCard";
import { areaLabel, works, type Area } from "../data/profile";

const tabs: { key: Area | "all"; label: string }[] = [
  { key: "all", label: "Tudo" },
  { key: "video", label: areaLabel.video },
  { key: "design", label: areaLabel.design },
  { key: "ai", label: areaLabel.ai },
];

export function Works() {
  const [params, setParams] = useSearchParams();
  const raw = params.get("area");
  const area: Area | "all" = raw === "video" || raw === "design" || raw === "ai" ? raw : "all";
  const list = area === "all" ? works : works.filter((w) => w.area === area);

  return (
    <Page>
      <BlurText text="Trabalhos" className="h1" />
      <motion.p className="lead" initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.2, duration: 0.6 }}>
        Reels, carrosséis e peças feitas com IA. Passe o mouse para ver a prévia.
      </motion.p>

      <LayoutGroup id="tabs">
        <div className="tabs" role="tablist" data-swipe-ignore>
          {tabs.map((t) => {
            const on = t.key === area;
            const n = t.key === "all" ? works.length : works.filter((w) => w.area === t.key).length;
            return (
              <motion.button
                key={t.key}
                role="tab"
                type="button"
                className="tab"
                aria-selected={on}
                whileTap={{ scale: 0.95 }}
                onClick={() => setParams(t.key === "all" ? {} : { area: t.key }, { replace: true })}
              >
                {on && <motion.span layoutId="tab-bg" className="tab__bg" transition={{ type: "spring", stiffness: 480, damping: 38 }} />}
                {t.label}
                <span className="tab__count">{n}</span>
              </motion.button>
            );
          })}
        </div>
      </LayoutGroup>

      <motion.div className="grid" layout>
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((w, i) => (
            <WorkCard key={w.id} work={w} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
      <Footer />
    </Page>
  );
}
