import { useState } from "react";
import { motion } from "motion/react";
import { O, OL, CREAM, DARK, LIGHT, FD, FB, EO } from "../app/theme";
import { STATS } from "../app/constants";
import {
  CurtainReveal, GridTex, Parallax, Blob,
  FadeUp, ClipReveal, Stagger, SItem, Counter, useSpotlight, Label,
} from "../components/primitives";

function StatCard({ s }: { s: { label: string; sub: string; val: number; suf: string } }) {
  const [hov, setHov] = useState(false);
  const { bg, onMove } = useSpotlight(LIGHT, 260);
  return (
    <motion.div className="relative overflow-hidden p-8 md:p-10 cursor-default"
      onHoverStart={() => setHov(true)} onHoverEnd={() => setHov(false)}
      onMouseMove={onMove}
      animate={{ backgroundColor: hov ? O : CREAM }}
      transition={{ duration: 0.5, ease: EO }}>
      <motion.div className="pointer-events-none absolute inset-0"
        style={{ background: bg }} animate={{ opacity: hov ? 1 : 0 }} transition={{ duration: 0.3 }} />
      <motion.div className="relative text-5xl md:text-6xl font-black leading-none mb-3"
        animate={{ color: hov ? DARK : O }}
        transition={{ duration: 0.4, ease: EO }} style={{ fontFamily: FD }}>
        <Counter to={s.val} suffix={s.suf} />
      </motion.div>
      <motion.p className="relative text-sm font-bold mb-1"
        animate={{ color: hov ? LIGHT : DARK }}
        transition={{ duration: 0.4, ease: EO }} style={{ fontFamily: FB }}>{s.label}</motion.p>
      <motion.p className="relative text-xs"
        animate={{ color: hov ? `${LIGHT}c0` : `${DARK}45` }}
        transition={{ duration: 0.4, ease: EO }} style={{ fontFamily: FB }}>{s.sub}</motion.p>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section id="stats" className="relative overflow-hidden" style={{ backgroundColor: CREAM }}>
      <CurtainReveal color={DARK} />
      <GridTex />
      <Parallax strength={40} className="absolute -top-24 -right-24 w-96 h-96">
        <Blob className="inset-0 w-full h-full" fill={O} opacity={0.08} />
      </Parallax>
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 py-24">
        <FadeUp className="mb-14">
          <Label n="01" text="By the Numbers" />
          <ClipReveal>
            <h2 className="font-black leading-none tracking-tighter"
              style={{ fontFamily: FD, fontSize: "clamp(48px,9vw,120px)", color: DARK }}>
              THE <span style={{ color: O }}>NUMBERS</span>
            </h2>
          </ClipReveal>
        </FadeUp>
        <Stagger stagger={0.09}
          className="grid grid-cols-2 md:grid-cols-3 divide-x divide-y"
          style={{ borderColor: `${DARK}10` } as React.CSSProperties}>
          {STATS.map(s => (
            <SItem key={s.label}>
              <StatCard s={s} />
            </SItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
