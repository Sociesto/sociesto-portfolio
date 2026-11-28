import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { O, DARK, LIGHT, FD, FB, EO } from "../app/theme";

export function Nav({ loaded }: { loaded: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={loaded ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.9, delay: 0.2, ease: EO }}
      className="fixed top-0 left-0 right-0 z-40"
      style={{
        backgroundColor: scrolled ? `${LIGHT}e0` : "transparent",
        backdropFilter: scrolled ? "blur(18px) saturate(1.8)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(18px) saturate(1.8)" : "none",
        borderBottom: scrolled ? `1px solid ${DARK}0d` : "none",
        transition: "background-color 300ms ease, border-color 300ms ease",
      }}>
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 flex items-center justify-between h-16">
        <a
          href="#"
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="font-black text-lg leading-none"
          style={{ fontFamily: FD }}>
          <span style={{ color: O }}>SOCIES</span>
          <span style={{ color: scrolled ? DARK : LIGHT, transition: "color 300ms ease" }}>TO</span>
        </a>
        <motion.a
          href="https://sociesto-pi.vercel.app"
          whileHover={{ x: -3 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full border transition-all duration-300"
          style={{
            fontFamily: FB,
            color: scrolled ? DARK : LIGHT,
            borderColor: scrolled ? `${DARK}25` : `${LIGHT}35`,
          }}>
          <ArrowLeft size={11} /> Back to Home
        </motion.a>
      </div>
    </motion.header>
  );
}
