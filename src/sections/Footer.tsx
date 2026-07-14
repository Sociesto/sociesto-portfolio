import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { O, DARK, LIGHT, FD, FB } from "../app/theme";
import { NAV_LINKS } from "../app/constants";
import { CurtainReveal, FadeUp } from "../components/primitives";

export function Footer() {
  return (
    <FadeUp>
      <footer className="relative overflow-hidden" style={{ backgroundColor: DARK, borderTop: `1px solid ${LIGHT}08` }}>
        <CurtainReveal color={O} />
        <div className="max-w-[1400px] mx-auto px-8 lg:px-16 py-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <motion.span whileHover={{ opacity: 0.8 }} className="font-black text-xl leading-none block"
                style={{ fontFamily: FD }}>
                <span style={{ color: O }}>SOCIES</span><span style={{ color: LIGHT }}>TO</span>
              </motion.span>
              <p className="text-xs mt-2" style={{ fontFamily: FB, color: `${LIGHT}30` }}>Strategy-led creative studio</p>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {NAV_LINKS.map(l => (
                <motion.a key={l} href={`#${l.toLowerCase()}`}
                  whileHover={{ y: -2 }}
                  className="text-xs tracking-wider uppercase font-bold transition-colors duration-200 hover:text-[#2DD4BF]"
                  style={{ fontFamily: FB, color: `${LIGHT}40` }}>{l}</motion.a>
              ))}
            </div>
            <div className="flex flex-col items-end gap-2">
              <motion.a href="https://www.smarrtifai.com" whileHover={{ x: -3, opacity: 0.7 }}
                className="flex items-center gap-1.5 text-xs font-bold"
                style={{ fontFamily: FB, color: `${LIGHT}40` }}>
                <ArrowLeft size={11} /> Back to Home
              </motion.a>
              <p className="text-xs" style={{ fontFamily: FB, color: `${LIGHT}20` }}>© 2024 SOCIESTO.</p>
            </div>
          </div>
        </div>
      </footer>
    </FadeUp>
  );
}
