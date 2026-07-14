import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { O, OL, DARK, LIGHT, FD, FB, EO } from "../app/theme";
import { PROJECTS } from "../app/constants";
import type { Project } from "../app/types";
import {
  CurtainReveal, GridTex, Parallax, Blob,
  FadeUp, ClipReveal, Stagger, SItem, TiltCard, Label,
} from "../components/primitives";
import { ProjectModal } from "../components/ProjectModal";

export function Work() {
  const [hov, setHov] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <section id="work" className="relative overflow-hidden" style={{ backgroundColor: DARK }}>
        <CurtainReveal color={LIGHT} />
        <GridTex light />
        <Parallax strength={55} className="absolute -top-40 -left-40 w-[500px] h-[500px]">
          <Blob className="inset-0 w-full h-full" fill={O} opacity={0.06} />
        </Parallax>
        <div className="max-w-[1400px] mx-auto px-8 lg:px-16 py-24">
          <FadeUp className="mb-14">
            <Label n="03" text="Selected Work" />
            <ClipReveal>
              <h2 className="font-black leading-none tracking-tighter"
                style={{ fontFamily: FD, fontSize: "clamp(48px,9vw,120px)", color: LIGHT }}>
                PROJECTS <span style={{ color: O }}>WE&apos;RE</span><br />PROUD OF.
              </h2>
            </ClipReveal>
          </FadeUp>
          <Stagger stagger={0.07} className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {PROJECTS.map((p, i) => (
              <SItem key={p.title} className={`relative ${p.wide ? "lg:col-span-2" : ""}`}>
                <motion.div className="absolute -inset-3 rounded-[28px] pointer-events-none"
                  animate={{ opacity: hov === i ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: EO }}
                  style={{
                    zIndex: 0,
                    background: `radial-gradient(120% 120% at 50% 0%, ${OL}55 0%, ${O}30 45%, transparent 75%)`,
                    filter: "blur(22px)",
                  }} />
                <motion.div layoutId={`card-${p.title}`}
                  onHoverStart={() => setHov(i)} onHoverEnd={() => setHov(null)}
                  onClick={() => setSelectedProject(p)}
                  role="button" tabIndex={0} aria-haspopup="dialog"
                  aria-label={`View case study: ${p.title}`}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSelectedProject(p); } }}
                  className="group relative z-10 rounded-2xl overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2"
                  style={{ aspectRatio: p.wide ? "16/9" : "4/5", ["--tw-ring-color" as any]: OL }}
                  animate={{
                    scale: hov === i ? 1.035 : 1,
                    boxShadow: hov === i
                      ? `0 30px 60px -12px ${DARK}66, 0 0 0 1px ${OL}40, 0 0 40px -8px ${OL}55`
                      : `0 0px 0px -12px ${DARK}00, 0 0 0 1px ${LIGHT}00, 0 0 0px -8px ${OL}00`,
                  }}
                  transition={{ duration: 0.55, ease: EO }}>
                  <TiltCard className="absolute inset-0" maxTilt={4} imageShift={6}
                    image={
                      <motion.img layoutId={`img-${p.title}`} src={p.img} alt={p.title}
                        className="w-full h-full object-cover"
                        loading="lazy" decoding="async"
                        initial={{ scale: 1.18, x: "0%" }}
                        animate={{
                          scale: hov === i ? 1.18 : 1.1,
                          x: hov === i ? (p.wide ? "-13%" : "-8%") : "0%",
                        }}
                        transition={
                          hov === i
                            ? { scale: { duration: 0.7, ease: EO }, x: { duration: p.wide ? 5.5 : 4.2, ease: "linear" } }
                            : { duration: 0.9, ease: EO }
                        } />
                    }>
                    <div className="absolute inset-0"
                      style={{ background: `linear-gradient(to top,${DARK}f0 0%,${DARK}40 50%,transparent 100%)` }} />
                    <motion.div className="absolute inset-0"
                      animate={{ opacity: hov === i ? 0.35 : 0 }}
                      transition={{ duration: 0.55, ease: EO }}
                      style={{ background: `linear-gradient(to top, ${DARK}f5 0%, ${DARK}90 38%, ${OL}22 100%)` }} />
                    <div className="absolute inset-0 p-6 flex flex-col justify-end" style={{ transform: "translateZ(24px)" }}>
                      <motion.p animate={{ y: hov === i ? 0 : 8, opacity: hov === i ? 1 : 0.65 }}
                        transition={{ duration: 0.45, ease: EO }}
                        className="text-[10px] tracking-[0.3em] uppercase font-bold mb-1.5"
                        style={{ fontFamily: FB, color: hov === i ? OL : O }}>{p.cat} · {p.year}</motion.p>
                      <motion.h3 animate={{ y: hov === i ? 0 : 8 }} transition={{ duration: 0.45, delay: 0.05, ease: EO }}
                        className="text-xl font-black leading-tight" style={{ fontFamily: FD, color: LIGHT }}>{p.title}</motion.h3>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.82, transformOrigin: "top left" }}
                        animate={{ opacity: hov === i ? 1 : 0, scale: hov === i ? 1 : 0.82 }}
                        transition={{ duration: hov === i ? 0.5 : 0.3, ease: hov === i ? [0.34, 1.56, 0.64, 1] : EO }}
                        className="mt-3 rounded-xl p-4"
                        style={{
                          backgroundColor: `${DARK}b3`,
                          backdropFilter: "blur(10px)",
                          border: `1px solid ${OL}45`,
                          transformOrigin: "top left",
                        }}>
                        <p className="text-sm leading-snug" style={{ fontFamily: FB, color: `${LIGHT}95` }}>
                          {p.blurb}
                        </p>
                        <div className="flex items-center gap-3 pt-3 mt-3 border-t text-[10px] tracking-wide uppercase font-bold"
                          style={{ fontFamily: FB, color: `${LIGHT}55`, borderColor: `${LIGHT}15` }}>
                          <span>{p.role}</span>
                          <span style={{ color: `${LIGHT}30` }}>·</span>
                          <span>{p.duration}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-bold pt-3"
                          style={{ fontFamily: FB, color: OL }}>
                          View Project <ArrowUpRight size={11} />
                        </div>
                      </motion.div>
                    </div>
                  </TiltCard>
                </motion.div>
              </SItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
