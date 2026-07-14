import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle } from "lucide-react";
import { O, CREAM, DARK, LIGHT, FD, FB, EO } from "../app/theme";
import { CurtainReveal, Parallax, Blob, SlideIn, ClipReveal, FadeUp, Label } from "../components/primitives";
import { MagBtn, FloatInput } from "../components/MagBtn";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative overflow-hidden py-24" style={{ backgroundColor: O }}>
      <CurtainReveal color={DARK} />
      <Parallax strength={55} className="absolute -top-40 -left-40 w-[500px] h-[500px]">
        <Blob className="inset-0 w-full h-full" fill={DARK} opacity={0.06} />
      </Parallax>
      <Parallax strength={45} className="absolute -bottom-40 -right-40 w-[400px] h-[400px]">
        <Blob className="inset-0 w-full h-full" fill={CREAM} opacity={0.07} />
      </Parallax>
      <div className="relative z-10 max-w-[1400px] mx-auto px-8 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <SlideIn from="left">
            <Label n="07" text="Get In Touch" />
            <ClipReveal delay={0.05}>
              <h2 className="font-black leading-none tracking-tight break-words"
                style={{ fontFamily: FD, fontSize: "clamp(34px,5.2vw,80px)", color: LIGHT }}>
                LET&apos;S<br />WORK<br />TOGETHER.
              </h2>
            </ClipReveal>
            <FadeUp delay={0.2} className="mt-10 flex flex-col gap-5">
              {[["hello@sociesto.co", "Email"], ["+1 (415) 000-0000", "Phone"], ["San Francisco, CA", "Location"]].map(([v, l]) => (
                <motion.div key={l} whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  className="flex items-center gap-4 border-b pb-5" style={{ borderColor: `${LIGHT}20` }}>
                  <span className="text-[10px] tracking-widest uppercase w-20 shrink-0"
                    style={{ fontFamily: FB, color: `${LIGHT}55` }}>{l}</span>
                  <span className="text-sm font-bold" style={{ fontFamily: FB, color: LIGHT }}>{v}</span>
                </motion.div>
              ))}
            </FadeUp>
          </SlideIn>

          <SlideIn from="right" delay={0.1}>
            <div className="rounded-3xl p-8 md:p-10" style={{ backgroundColor: LIGHT }}>
              <p className="text-lg font-black mb-6" style={{ fontFamily: FD, color: DARK }}>Start a project</p>
              <AnimatePresence mode="wait">
                {!sent ? (
                  <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EO }}
                    className="flex flex-col gap-3"
                    onSubmit={e => {
                      e.preventDefault();
                      const fd = new FormData(e.currentTarget);
                      const text = `Name: ${fd.get("name")}\nEmail: ${fd.get("email")}\nCompany: ${fd.get("company")}\nMessage: ${fd.get("message")}`;
                      window.open(`https://wa.me/919211783146?text=${encodeURIComponent(text)}`, "_self");
                      setSent(true);
                    }}>
                    <FloatInput type="text" label="Your name" name="name" required />
                    <FloatInput type="email" label="Email address" name="email" required />
                    <FloatInput type="text" label="Company / Brand" name="company" />
                    <textarea rows={3} placeholder="Tell us about your project..." name="message" required
                      className="w-full rounded-xl px-5 py-4 text-sm placeholder:opacity-35 resize-none focus:outline-none transition-all duration-300"
                      style={{ fontFamily: FB, backgroundColor: CREAM, color: DARK, border: `1.5px solid ${DARK}18` }}
                      onFocus={e => { e.target.style.border = `1.5px solid ${O}`; e.target.style.boxShadow = `0 0 0 3px ${O}1a`; }}
                      onBlur={e => { e.target.style.border = `1.5px solid ${DARK}18`; e.target.style.boxShadow = "none"; }} />
                    <MagBtn type="submit">
                      <Send size={13} /> Send Message
                    </MagBtn>
                  </motion.form>
                ) : (
                  <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: EO }}
                    className="flex flex-col items-center justify-center py-12 gap-4">
                    <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.1, type: "spring", stiffness: 240, damping: 18 }}>
                      <CheckCircle size={52} style={{ color: O }} />
                    </motion.div>
                    <p className="text-lg font-black" style={{ fontFamily: FD, color: DARK }}>Message Sent!</p>
                    <p className="text-sm text-center max-w-xs" style={{ fontFamily: FB, color: `${DARK}60` }}>
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
