import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { O, OL, CREAM, DARK, LIGHT, FD, FB, EO } from "../app/theme";
import { SERVICES } from "../app/constants";
import { CurtainReveal, GridTex, FadeUp, ClipReveal, Blob, Label } from "../components/primitives";

export function Services() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="services" className="relative overflow-hidden" style={{ backgroundColor: LIGHT }}>
      <CurtainReveal color={CREAM} />
      <GridTex />
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 py-24">
        <FadeUp className="mb-14">
          <Label n="02" text="What We Do" />
          <ClipReveal>
            <h2 className="font-black leading-none tracking-tighter"
              style={{ fontFamily: FD, fontSize: "clamp(48px,9vw,120px)", color: DARK }}>
              OUR <span style={{ color: O }}>SERVICES</span>
            </h2>
          </ClipReveal>
        </FadeUp>
        <div className="divide-y" style={{ borderColor: `${DARK}10` }}>
          {SERVICES.map((s, i) => (
            <FadeUp key={s.n} delay={i * 0.07}>
              <motion.div
                onHoverStart={() => setActive(i)} onHoverEnd={() => setActive(null)}
                className="relative py-8 md:py-10 grid md:grid-cols-[72px_1fr_1fr_auto] gap-6 items-center cursor-default"
                whileHover={{ x: 3 }} transition={{ type: "spring", stiffness: 260, damping: 28 }}>
                <motion.div className="absolute -left-6 top-1/2 -translate-y-1/2 pointer-events-none"
                  animate={{ opacity: active === i ? 0.45 : 0 }}
                  transition={{ duration: 0.5, ease: EO }}
                  style={{ width: 140, height: 140, filter: "blur(26px)" }}>
                  <Blob className="inset-0 w-full h-full" fill={OL} opacity={1} />
                </motion.div>
                <motion.span className="relative text-4xl font-black leading-none hidden md:block"
                  animate={{ color: active === i ? OL : `${DARK}18` }}
                  transition={{ duration: 0.35, ease: EO }} style={{ fontFamily: FD }}>{s.n}</motion.span>
                <div className="relative">
                  <motion.h3 animate={{ x: active === i ? 8 : 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    className="text-2xl md:text-3xl font-black leading-tight mb-3"
                    style={{ fontFamily: FD, color: DARK }}>{s.title}</motion.h3>
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map(t => (
                      <span key={t} className="text-[9px] tracking-wider uppercase font-bold px-2.5 py-1 rounded-full"
                        style={{ fontFamily: FB, backgroundColor: CREAM, color: `${DARK}55` }}>{t}</span>
                    ))}
                  </div>
                </div>
                <p className="relative text-sm leading-relaxed hidden lg:block"
                  style={{ fontFamily: FB, color: `${DARK}55` }}>{s.desc}</p>
                <motion.div className="relative w-10 h-10 rounded-full border flex items-center justify-center shrink-0"
                  animate={{ rotate: active === i ? 45 : 0, backgroundColor: active === i ? OL : "rgba(0,0,0,0)", borderColor: active === i ? OL : `${DARK}20` }}
                  transition={{ duration: 0.35, ease: EO }}>
                  <motion.div animate={{ color: active === i ? DARK : `${DARK}40` }} transition={{ duration: 0.25 }}>
                    <ArrowUpRight size={14} />
                  </motion.div>
                </motion.div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
