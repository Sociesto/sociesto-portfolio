import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { O, CREAM, DARK, LIGHT, FD, FB, EO } from "../app/theme";
import { HERO_WORDS } from "../app/constants";
import { GridTex, Parallax, Blob, Float, Marquee } from "../components/primitives";
import { MagBtn } from "../components/MagBtn";

export function Hero({ loaded }: { loaded: boolean }) {
  const [wi, setWi] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  useEffect(() => {
    const t = setInterval(() => setWi(i => (i + 1) % HERO_WORDS.length), 2800);
    return () => clearInterval(t);
  }, []);

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    transition: { duration: 0.85, delay, ease: EO },
  });

  return (
    <section id="hero" ref={heroRef} className="min-h-screen flex flex-col overflow-hidden relative"
      style={{ backgroundColor: DARK, position: "relative" }}>
      <GridTex light />
      <Parallax strength={70} className="absolute -top-40 -right-40 w-[700px] h-[700px]">
        <Blob className="inset-0 w-full h-full" fill={O} opacity={0.07} />
      </Parallax>
      <Parallax strength={50} className="absolute -bottom-40 -left-40 w-[500px] h-[500px]">
        <Blob className="inset-0 w-full h-full" fill={CREAM} opacity={0.04} />
      </Parallax>

      <div className="relative z-10 flex-1 flex flex-col">
        {/* meta bar */}
        <motion.div {...reveal(0.55)}
          className="flex justify-between items-center px-8 lg:px-16 pt-24 pb-8 border-b"
          style={{ borderColor: `${LIGHT}08` }}>
          {["Portfolio — 2024", "Est. 2016 · 35 People", "120+ Projects"].map((t, i) => (
            <p key={i} className={`text-[10px] tracking-[0.5em] uppercase${i === 2 ? " hidden sm:block" : ""}`}
              style={{ fontFamily: FB, color: `${LIGHT}35` }}>{t}</p>
          ))}
        </motion.div>

        {/* headline + image */}
        <div className="flex-1 grid md:grid-cols-[1fr_auto] min-h-0">
          <div className="px-8 lg:px-16 flex flex-col justify-center py-12">
            <motion.p {...reveal(0.65)} className="text-xs tracking-[0.45em] uppercase mb-5"
              style={{ fontFamily: FB, color: O }}>We Help Brands</motion.p>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }} animate={loaded ? { y: 0 } : {}}
                transition={{ duration: 1.1, delay: 0.72, ease: EO }}
                className="font-black leading-[0.88] tracking-tighter"
                style={{ fontFamily: FD, fontSize: "clamp(72px,12vw,180px)", color: LIGHT }}>
                BRAND
              </motion.h1>
            </div>

            <div style={{ height: "clamp(60px,10vw,150px)" }} className="overflow-hidden flex items-end">
              <AnimatePresence mode="wait">
                <motion.h1 key={wi}
                  initial={{ y: "100%", filter: "blur(18px)", opacity: 0 }}
                  animate={{ y: 0, filter: "blur(0px)", opacity: 1 }}
                  exit={{ y: "-28%", filter: "blur(18px)", opacity: 0 }}
                  transition={{ duration: 0.68, ease: EO }}
                  className="font-black leading-none tracking-tighter block"
                  style={{ fontFamily: FD, fontSize: "clamp(58px,10vw,148px)", color: O }}>
                  {HERO_WORDS[wi]}
                </motion.h1>
              </AnimatePresence>
            </div>
          </div>

          {/* hero image */}
          <motion.div
            initial={{ opacity: 0, x: 52 }}
            animate={loaded ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.88, ease: EO }}
            style={{ y: imgY, borderColor: `${LIGHT}10` }}
            className="hidden md:block w-[28vw] max-w-[420px] min-w-[240px] self-stretch overflow-hidden border-l">
            <Float amp={10} dur={7} className="w-full h-full">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=840&h=1200&fit=crop&auto=format"
                alt="Fashion editorial" className="w-full h-full object-cover scale-105"
                loading="eager" decoding="async" fetchPriority="high" />
            </Float>
          </motion.div>
        </div>

        {/* bottom info bar */}
        <motion.div {...reveal(1.1)}
          className="px-8 lg:px-16 py-6 border-t grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 items-center"
          style={{ borderColor: `${LIGHT}08` }}>
          <p className="text-sm leading-relaxed max-w-xs" style={{ fontFamily: FB, color: `${LIGHT}45` }}>
            Strategy-led creative studio crafting digital experiences that drive measurable results.
          </p>
          <div className="flex items-center justify-center gap-6">
            {["Brand", "Web", "Motion"].map(tag => (
              <span key={tag} className="text-[10px] tracking-widest uppercase font-bold px-3 py-1.5 rounded-full"
                style={{ fontFamily: FB, backgroundColor: `${LIGHT}08`, color: `${LIGHT}50` }}>{tag}</span>
            ))}
          </div>
          <div className="flex sm:justify-end">
            <MagBtn href="#work" variant="ghost">View Work <ArrowUpRight size={12} /></MagBtn>
          </div>
        </motion.div>
      </div>

      {/* ticker */}
      <div className="relative z-10 py-4 border-t overflow-hidden" style={{ borderColor: `${LIGHT}08`, color: `${LIGHT}40` }}>
        <Marquee items={["SOCIESTO", "DIGITAL AGENCY", "EST. 2016", "120+ PROJECTS", "98% SATISFACTION"]}
          speed={32} color={`${LIGHT}40`} />
      </div>
    </section>
  );
}
