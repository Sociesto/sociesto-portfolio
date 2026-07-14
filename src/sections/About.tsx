import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { O, CREAM, DARK, LIGHT, FD, FB } from "../app/theme";
import { CurtainReveal, GridTex, SlideIn, ClipReveal, FadeUp, Float, Blob, Label } from "../components/primitives";
import { MagBtn } from "../components/MagBtn";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden" style={{ backgroundColor: LIGHT }}>
      <CurtainReveal color={CREAM} />
      <GridTex />
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 py-24">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <SlideIn from="left">
            <Label n="05" text="About Us" />
            <ClipReveal delay={0.05}>
              <h2 className="font-black leading-none tracking-tighter mb-8"
                style={{ fontFamily: FD, fontSize: "clamp(48px,8vw,110px)", color: DARK }}>
                WHO<br /><span style={{ color: O }}>WE ARE.</span>
              </h2>
            </ClipReveal>
            <FadeUp delay={0.15}>
              <p className="text-base leading-relaxed mb-4" style={{ fontFamily: FB, color: `${DARK}60` }}>
                Founded in 2016, SOCIESTO started as a two-person design studio and has grown into a 35-person creative agency working with brands across four continents.
              </p>
              <p className="text-base leading-relaxed mb-10" style={{ fontFamily: FB, color: `${DARK}60` }}>
                We believe great design is invisible — you only notice the results. Our process is collaborative, iterative, and always rooted in strategy. We don&apos;t just make things look good — we make things <em>work</em>.
              </p>
              <MagBtn href="#contact">Start a Project <ArrowUpRight size={14} /></MagBtn>
            </FadeUp>
          </SlideIn>

          <SlideIn from="right" delay={0.1} className="relative">
            <div className="grid grid-cols-2 gap-3">
              <Float amp={8} dur={7} className="rounded-2xl overflow-hidden" style={{ aspectRatio: "3/4" } as React.CSSProperties}>
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=800&fit=crop&auto=format"
                  alt="Team" className="w-full h-full object-cover" loading="lazy" decoding="async" />
              </Float>
              <div className="flex flex-col gap-3 pt-10">
                <Float amp={6} dur={9} delay={1.5} className="rounded-2xl overflow-hidden aspect-square">
                  <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop&auto=format"
                    alt="Strategy" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                </Float>
                <motion.div whileHover={{ scale: 1.03, y: -3 }}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  className="flex-1 rounded-2xl flex flex-col items-center justify-center p-4"
                  style={{ backgroundColor: O }}>
                  <span className="text-4xl font-black leading-none" style={{ fontFamily: FD, color: LIGHT }}>98%</span>
                  <span className="text-[10px] tracking-widest uppercase mt-1 text-center"
                    style={{ fontFamily: FB, color: `${LIGHT}70` }}>Client Satisfaction</span>
                </motion.div>
              </div>
            </div>
            <Blob className="-bottom-16 -right-16 w-48 h-48" fill={O} opacity={0.08} />
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
