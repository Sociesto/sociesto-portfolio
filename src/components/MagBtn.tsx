import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";
import { TrendingUp, MousePointer2, Zap, Send } from "lucide-react";
import { O, OL, CREAM, DARK, LIGHT, FD, FB, EO } from "../app/theme";

/** Cycling digital-marketing icon: bar-chart pulse → cursor click → signal → send */
function DmIcon({ active }: { active: boolean }) {
  const icons = [TrendingUp, MousePointer2, Zap, Send];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setIdx(i => (i + 1) % icons.length), 600);
    return () => clearInterval(t);
  }, [active]);

  useEffect(() => { if (!active) setIdx(0); }, [active]);

  const Icon = icons[idx];
  return (
    <AnimatePresence mode="wait">
      <motion.span key={`${idx}-${active}`}
        initial={{ opacity: 0, rotate: -30, scale: 0.5 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        exit={{ opacity: 0, rotate: 20, scale: 0.5 }}
        transition={{ duration: 0.2, ease: EO }}>
        <Icon size={14} />
      </motion.span>
    </AnimatePresence>
  );
}

/** Magnetic CTA button — shimmer sweep + cycling DM icon on hover */
export function MagBtn({ children, href, onClick, variant = "orange", className = "", type = "button" }:
  { children: React.ReactNode; href?: string; onClick?: () => void; variant?: "orange" | "ghost"; className?: string; type?: "button" | "submit" | "reset" }) {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 22 });
  const sy = useSpring(my, { stiffness: 220, damping: 22 });
  const [hov, setHov] = useState(false);

  const track = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width  / 2) * 0.22);
    my.set((e.clientY - r.top  - r.height / 2) * 0.22);
  };
  const reset = () => { mx.set(0); my.set(0); setHov(false); };

  const base = "inline-flex items-center gap-2 text-sm font-black px-7 py-3.5 rounded-full overflow-hidden relative";
  const colors = variant === "orange"
    ? { backgroundColor: O,               color: LIGHT, boxShadow: `0 4px 22px ${O}38` }
    : { backgroundColor: "rgba(0,0,0,0)", color: LIGHT, border: `1.5px solid ${LIGHT}35` };

  const props = {
    style: { ...colors, x: sx, y: sy, fontFamily: FD } as React.CSSProperties,
    className: `${base} ${className}`,
    whileHover: {
      scale: 1.06,
      backgroundColor: variant === "orange" ? "#c93d12" : "rgba(255,255,255,0.08)",
      boxShadow: `0 12px 38px ${O}50`,
    },
    whileTap: { scale: 0.95 },
    onMouseMove: track,
    onMouseEnter: () => setHov(true),
    onMouseLeave: reset,
    transition: { type: "spring", stiffness: 260, damping: 24 },
  };

  const content = (
    <>
      {/* shimmer sweep */}
      <motion.span className="absolute inset-0 pointer-events-none"
        initial={{ x: "-120%" }}
        animate={hov ? { x: "120%" } : { x: "-120%" }}
        transition={{ duration: 0.5, ease: EO }}
        style={{
          background: "linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.22) 50%,transparent 100%)",
          transform: "skewX(-14deg)",
        }} />
      {/* pulsing ring on hover */}
      <AnimatePresence>
        {hov && (
          <motion.span className="absolute inset-0 rounded-full pointer-events-none"
            initial={{ opacity: 0.5, scale: 1 }}
            animate={{ opacity: 0, scale: 1.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{ border: `2px solid ${LIGHT}`, borderRadius: 9999 }} />
        )}
      </AnimatePresence>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        <DmIcon active={hov} />
      </span>
    </>
  );

  return href
    ? <motion.a ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...props}>{content}</motion.a>
    : <motion.button ref={ref as React.Ref<HTMLButtonElement>} onClick={onClick} type={type} {...props}>{content}</motion.button>;
}

/** Floating-label form input with focus glow */
export function FloatInput({ type = "text", label, name, required }: { type?: string; label: string; name?: string; required?: boolean }) {
  const [focus, setFocus] = useState(false);
  const [filled, setFilled] = useState(false);
  const active = focus || filled;
  return (
    <div className="relative">
      <input type={type} placeholder="" name={name} required={required}
        onFocus={() => setFocus(true)}
        onBlur={e => { setFocus(false); setFilled(!!e.target.value); }}
        className="w-full rounded-xl px-5 pt-7 pb-3 text-sm focus:outline-none transition-all duration-300"
        style={{
          fontFamily: FB, backgroundColor: CREAM, color: DARK,
          border: `1.5px solid ${focus ? O : `${DARK}18`}`,
          boxShadow: focus ? `0 0 0 3px ${O}1a` : "none",
        }} />
      <motion.label
        className="absolute left-5 pointer-events-none origin-left"
        animate={{
          y: active ? -10 : 0,
          scale: active ? 0.72 : 1,
          color: focus ? O : `${DARK}60`,
        }}
        transition={{ duration: 0.22, ease: EO }}
        style={{ fontFamily: FB, fontSize: 14, top: "50%", marginTop: "-0.5em" }}>
        {label}
      </motion.label>
    </div>
  );
}
