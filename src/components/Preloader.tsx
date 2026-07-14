import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { O, DARK, LIGHT, FD, FB, EO, ES } from "../app/theme";

export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"count" | "reveal">("count");

  useEffect(() => {
    const start = performance.now(), dur = 2600;
    let raf: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      setCount(Math.floor((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else { setCount(100); setTimeout(() => setPhase("reveal"), 300); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`fixed inset-0 z-[9999] overflow-hidden ${phase === "reveal" ? "pointer-events-none" : ""}`}>
      <AnimatePresence>
        {phase === "count" && (
          <motion.div key="loader" exit={{ opacity: 0, transition: { duration: 0.18 } }}
            className="absolute inset-0 flex flex-col justify-between" style={{ backgroundColor: DARK }}>
            <div className="absolute inset-0 pointer-events-none" style={{
              backgroundImage: `linear-gradient(rgba(250,245,238,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(250,245,238,0.03) 1px,transparent 1px)`,
              backgroundSize: "80px 80px",
            }} />
            <div className="relative z-10 flex justify-between px-8 lg:px-14 pt-8">
              {["SOCIESTO", "Portfolio"].map((t, i) => (
                <motion.span key={t} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.1 }}
                  className="text-[10px] tracking-[0.45em] uppercase" style={{ fontFamily: FB, color: `${LIGHT}40` }}>{t}</motion.span>
              ))}
            </div>
            <div className="flex-1 flex items-center justify-center relative">
              <motion.div className="absolute select-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}
                style={{ color: `${LIGHT}04`, fontFamily: FD, fontSize: "30vw", lineHeight: 1 }}>BC</motion.div>
              <div className="relative z-10 overflow-hidden">
                <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: EO }}>
                  <span className="block leading-none tabular-nums" style={{
                    fontFamily: FD, fontSize: "clamp(100px,22vw,280px)", color: LIGHT, letterSpacing: "-0.04em",
                  }}>
                    {count}<span style={{ color: O, fontSize: "0.5em" }}>%</span>
                  </span>
                </motion.div>
              </div>
            </div>
            <div className="relative z-10 px-8 lg:px-14 pb-10">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="flex items-center gap-5 mb-4">
                <div className="flex-1 h-px relative overflow-hidden" style={{ backgroundColor: `${LIGHT}12` }}>
                  <motion.div className="absolute inset-y-0 left-0" style={{ backgroundColor: O }}
                    animate={{ width: `${count}%` }} transition={{ duration: 0.08, ease: "linear" }} />
                </div>
                <span className="text-[10px] tracking-widest shrink-0" style={{ fontFamily: FB, color: `${LIGHT}35` }}>Loading</span>
              </motion.div>
              <div className="flex justify-between">
                {["Digital Agency · Est. 2016", "120+ Projects"].map(t => (
                  <motion.p key={t} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                    className="text-[10px] tracking-[0.4em] uppercase" style={{ fontFamily: FB, color: `${LIGHT}25` }}>{t}</motion.p>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {phase === "reveal" && (
        <>
          <motion.div className="absolute inset-0" style={{ backgroundColor: O, zIndex: 2, transformOrigin: "top" }}
            initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.72, ease: ES }} />
          <motion.div className="absolute inset-0" style={{ backgroundColor: DARK, zIndex: 1, transformOrigin: "top" }}
            initial={{ scaleY: 1 }} animate={{ scaleY: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: ES }} onAnimationComplete={onDone} />
        </>
      )}
    </div>
  );
}
