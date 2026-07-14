import { useState } from "react";
import { motion } from "motion/react";
import { O, OL, DARK, LIGHT, FD, FB, EO } from "../app/theme";
import { PROCESS } from "../app/constants";
import {
  CurtainReveal, GridTex, FadeUp, ClipReveal,
  Stagger, SItem, GradientRing, useSpotlight, Label,
} from "../components/primitives";

function ProcessCard({ s }: { s: { n: string; title: string; body: string } }) {
  const [hov, setHov] = useState(false);
  const { bg, onMove } = useSpotlight(OL, 300);
  return (
    <motion.div
      onHoverStart={() => setHov(true)} onHoverEnd={() => setHov(false)}
      onMouseMove={onMove}
      animate={{
        backgroundColor: hov ? `${O}1f` : `${LIGHT}07`,
        y: hov ? -6 : 0,
        boxShadow: hov ? `0 22px 52px -14px ${O}55` : "0 0px 0px rgba(0,0,0,0)",
      }}
      transition={{ duration: 0.4, ease: EO }}
      className="relative overflow-hidden rounded-2xl p-7 h-full cursor-default">
      <GradientRing show={hov} colors={[O, OL, "#2DD4BF", O]} />
      <motion.div className="pointer-events-none absolute inset-0"
        style={{ background: bg }} animate={{ opacity: hov ? 1 : 0 }} transition={{ duration: 0.3 }} />
      <span className="relative text-5xl font-black leading-none block mb-6 transition-colors duration-400"
        style={{ fontFamily: FD, color: O }}>{s.n}</span>
      <motion.h3 className="relative text-xl font-black mb-3"
        animate={{ color: hov ? OL : LIGHT }}
        transition={{ duration: 0.4, ease: EO }} style={{ fontFamily: FD }}>{s.title}</motion.h3>
      <motion.p className="relative text-sm leading-relaxed"
        animate={{ color: hov ? `${LIGHT}bf` : `${LIGHT}50` }}
        transition={{ duration: 0.4, ease: EO }} style={{ fontFamily: FB }}>{s.body}</motion.p>
    </motion.div>
  );
}

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden" style={{ backgroundColor: DARK }}>
      <CurtainReveal color={LIGHT} />
      <GridTex light />
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 py-24">
        <FadeUp className="mb-14">
          <Label n="06" text="How We Work" />
          <ClipReveal>
            <h2 className="font-black leading-none tracking-tighter"
              style={{ fontFamily: FD, fontSize: "clamp(48px,9vw,120px)", color: LIGHT }}>
              OUR <span style={{ color: O }}>PROCESS.</span>
            </h2>
          </ClipReveal>
        </FadeUp>
        <Stagger stagger={0.1} className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          {PROCESS.map(s => (
            <SItem key={s.n}>
              <ProcessCard s={s} />
            </SItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
