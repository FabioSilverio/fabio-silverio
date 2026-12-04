import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

function now(tz: string) {
  return new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: tz, hour12: false }).format(new Date());
}

/** Relógio com dígitos que rolam quando mudam. */
export function Clock({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState(() => now(timeZone));
  useEffect(() => {
    const id = setInterval(() => setTime(now(timeZone)), 1000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <span className="clock" aria-label={`Agora ${time}`}>
      {time.split("").map((ch, i) =>
        ch === ":" ? (
          <span key={i} className="clock__colon" aria-hidden>:</span>
        ) : (
          <span key={i} className="clock__digit" aria-hidden>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={ch}
                style={{ display: "inline-block" }}
                initial={{ y: "100%", opacity: 0, filter: "blur(2px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: "-100%", opacity: 0, filter: "blur(2px)" }}
                transition={{ type: "spring", stiffness: 300, damping: 26 }}
              >
                {ch}
              </motion.span>
            </AnimatePresence>
          </span>
        ),
      )}
    </span>
  );
}
