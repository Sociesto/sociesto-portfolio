import { useState, useEffect, useRef } from "react";
import Lenis from "lenis";
import {
  motion, AnimatePresence, useInView, useReducedMotion,
  useScroll, useSpring, useMotionValue, useTransform, useMotionTemplate,
} from "motion/react";
import {
  ArrowLeft, ArrowUp, ArrowUpRight,
  TrendingUp, MousePointer2, Send, CheckCircle, Zap,
} from "lucide-react";
import { O, OL, CREAM, DARK, LIGHT, FD, FB, EO, ES, EM } from "./theme";
import type { Project } from "./types";
import { ProjectModal } from "../components/ProjectModal";

// ─────────────────────────────────────────────────────────────────────────────
//  PRIMITIVE COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

/** Buttery inertia scrolling — wraps the whole page in a Lenis smooth-scroll loop.
 *  Runs on the real window scroll position, so useScroll()/ScrollBar/useInView
 *  all keep working untouched. Pauses itself while the preloader is up so the
 *  page can't be scrolled underneath it, and respects reduced-motion. */
function SmoothScroll({ enabled = true }: { enabled?: boolean }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!enabled || reduce) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 3), // matches EO cubic feel
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.1,
    });

    // Exposed so anything mounted outside this component (e.g. a modal) can
    // pause/resume the smooth-scroll loop — see ProjectModal, which stops
    // Lenis while open so wheel input doesn't leak through to the page
    // scrolling underneath it.
    (window as any).__lenis = lenis;

    let raf: number;
    const tick = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      if ((window as any).__lenis === lenis) (window as any).__lenis = undefined;
    };
  }, [enabled]);

  return null;
}

/** Thin orange scroll-progress bar pinned to the top of the viewport */
function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[9000] origin-left"
      style={{ height: 2, scaleX, backgroundColor: O }}
    />
  );
}

/** Ambient floating blobs — fixed behind everything, never distracting */
function AmbientBg() {
  const circles = [
    { size: 560, top: "4%",  left: "68%", dur: 14, delay: 0,  color: `${O}09` },
    { size: 380, top: "52%", left: "6%",  dur: 20, delay: 4,  color: `${O}06` },
    { size: 260, top: "82%", left: "78%", dur: 11, delay: 8,  color: `${CREAM}28` },
  ];
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {circles.map((c, i) => (
        <motion.div key={i} className="absolute rounded-full"
          style={{ width: c.size, height: c.size, top: c.top, left: c.left,
            backgroundColor: c.color, filter: "blur(72px)", transform: "translate(-50%,-50%)" }}
          animate={{ y: [0, -28, 0], x: [0, 14, 0] }}
          transition={{ duration: c.dur, delay: c.delay, repeat: Infinity, ease: "easeInOut" }} />
      ))}
    </div>
  );
}

/** Continuous floating wrapper — hero image, about photos etc. */
function Float({ children, amp = 10, dur = 6, delay = 0, className = "" }:
  { children: React.ReactNode; amp?: number; dur?: number; delay?: number; className?: string }) {
  return (
    <motion.div className={className}
      animate={{ y: [-amp / 2, amp / 2, -amp / 2], rotate: [-0.35, 0.35, -0.35] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}>
      {children}
    </motion.div>
  );
}

/** Clip-path slide-up reveal — great for big headings */
function ClipReveal({ children, delay = 0, className = "" }:
  { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <div ref={ref} className={`overflow-y-hidden overflow-x-visible ${className}`}>
      <motion.div
        initial={{ y: "104%", opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.05, delay, ease: EO }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Fade + upward drift — for body copy, labels, smaller elements */
function FadeUp({ children, delay = 0, className = "" }:
  { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay, ease: EO }}>
      {children}
    </motion.div>
  );
}

/** Directional slide from left or right */
function SlideIn({ children, delay = 0, from = "left", className = "" }:
  { children: React.ReactNode; delay?: number; from?: "left" | "right"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, x: from === "left" ? -44 : 44 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: EO }}>
      {children}
    </motion.div>
  );
}

/** Stagger parent — waits for viewport entry then sequences children */
function Stagger({ children, stagger = 0.09, delay = 0, className = "", style }:
  { children: React.ReactNode; stagger?: number; delay?: number; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div ref={ref} className={className} style={style}
      initial="hidden" animate={inView ? "show" : "hidden"}
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
      {children}
    </motion.div>
  );
}

/** Stagger child — used directly inside <Stagger> */
function SItem({ children, className = "" }:
  { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className}
      variants={{
        hidden: { opacity: 0, y: 24 },
        show:   { opacity: 1, y: 0, transition: { duration: 0.75, ease: EO } },
      }}>
      {children}
    </motion.div>
  );
}

/** Cursor-reactive tilt + parallax wrapper — the mouse position inside the card
 *  drives a subtle 3D rotation on the card and an opposite drift on its inner
 *  image layer, so the image feels like it's "peeling" toward the cursor.
 *  Pass the image as `image` (rendered in its own parallax layer) and any
 *  overlay content as children (stays flat, on top). */
function TiltCard({ image, children, className = "", maxTilt = 8, imageShift = 18 }:
  { image: React.ReactNode; children?: React.ReactNode; className?: string; maxTilt?: number; imageShift?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5), py = useMotionValue(0.5); // 0..1 pointer position
  const rX = useSpring(0, { stiffness: 220, damping: 22 });
  const rY = useSpring(0, { stiffness: 220, damping: 22 });
  const imgX = useSpring(0, { stiffness: 150, damping: 20 });
  const imgY = useSpring(0, { stiffness: 150, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const nx = (e.clientX - r.left) / r.width;   // 0..1
    const ny = (e.clientY - r.top) / r.height;
    px.set(nx); py.set(ny);
    rY.set((nx - 0.5) * maxTilt * 2);   // rotateY follows horizontal offset
    rX.set(-(ny - 0.5) * maxTilt * 2);  // rotateX follows vertical offset (inverted)
    imgX.set(-(nx - 0.5) * imageShift * 2);
    imgY.set(-(ny - 0.5) * imageShift * 2);
  };
  const onLeave = () => { rX.set(0); rY.set(0); imgX.set(0); imgY.set(0); };

  return (
    <motion.div ref={ref} className={className} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ rotateX: rX, rotateY: rY, transformPerspective: 900, transformStyle: "preserve-3d" }}>
      <motion.div className="absolute inset-0" style={{ x: imgX, y: imgY, scale: 1.12 }}>
        {image}
      </motion.div>
      {children}
    </motion.div>
  );
}

/** Section-entrance curtain — a solid panel in the *previous* section's color
 *  sits over this section and wipes upward (mirrors the preloader's curtain)
 *  as it scrolls into view, so the handoff between sections feels like a
 *  reveal rather than a hard color cut. Drop as the first child of any
 *  `position: relative` section, passing the color it's covering. */
function CurtainReveal({ color }: { color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px -15% 0px" });
  return (
    <motion.div
      ref={ref}
      aria-hidden
      className="absolute inset-0 z-30 pointer-events-none origin-top"
      style={{ backgroundColor: color }}
      initial={{ scaleY: 1 }}
      animate={inView ? { scaleY: 0 } : {}}
      transition={{ duration: 0.85, ease: ES }}
    />
  );
}

/** Skill-card style reveal: blur + scale-up + fade */
function ScaleReveal({ children, delay = 0, className = "" }:
  { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, scale: 0.95, filter: "blur(6px)" }}
      animate={inView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.75, delay, ease: EO }}>
      {children}
    </motion.div>
  );
}

/** Eased counter — counts from 0 to target with ease-out quart */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now(), dur = 1600;
    let raf: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      setVal(Math.round((1 - Math.pow(1 - t, 4)) * to));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

// Accent color for hovers — distinct from orange so it never blends
const ACCENT = "#2DD4BF"; // teal — visible on both dark and cream backgrounds

/** Cycling digital-marketing icon: bar-chart pulse → cursor click → signal → send */
function DmIcon({ active }: { active: boolean }) {
  const icons = [TrendingUp, MousePointer2, Zap, Send];
  const [idx, setIdx] = useState(0);

  // Only cycle while the button is hovered
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setIdx(i => (i + 1) % icons.length), 600);
    return () => clearInterval(t);
  }, [active]);

  // Reset to first icon when hover ends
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
function MagBtn({ children, href, onClick, variant = "orange", className = "" }:
  { children: React.ReactNode; href?: string; onClick?: () => void; variant?: "orange" | "ghost"; className?: string }) {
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
    : <motion.button ref={ref as React.Ref<HTMLButtonElement>} onClick={onClick} {...props}>{content}</motion.button>;
}

/** Floating-label form input with focus glow */
function FloatInput({ type = "text", label }: { type?: string; label: string }) {
  const [focus, setFocus] = useState(false);
  const [filled, setFilled] = useState(false);
  const active = focus || filled;
  return (
    <div className="relative">
      <input type={type} placeholder=""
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

/** Scrolling marquee strip */
function Marquee({ items, reverse = false, speed = 24, color = "currentColor" }:
  { items: string[]; reverse?: boolean; speed?: number; color?: string }) {
  const all = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden whitespace-nowrap select-none">
      <motion.div className="inline-flex items-center"
        animate={{ x: reverse ? ["0%", "25%"] : ["0%", "-25%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}>
        {all.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-3 mx-4 group">
            <motion.span className="text-[3.8vw] md:text-[2.6vw] font-black tracking-tight inline-block"
              whileHover={{ scale: 1.08, color }}
              transition={{ duration: 0.3, ease: EO }}
              style={{
                fontFamily: FD, color: i % 2 === 0 ? color : "transparent",
                WebkitTextStroke: i % 2 !== 0 ? `2px ${color}` : "none",
              }}>{t}</motion.span>
            <span style={{ color: O, fontSize: "1.1em" }}>✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** Subtle crosshatch grid overlay */
function GridTex({ light = false }) {
  const c = light ? "rgba(250,245,238,0.04)" : "rgba(28,28,28,0.05)";
  return (
    <div className="absolute inset-0 pointer-events-none" style={{
      backgroundImage: `linear-gradient(${c} 1px,transparent 1px),linear-gradient(90deg,${c} 1px,transparent 1px)`,
      backgroundSize: "80px 80px",
    }} />
  );
}

/** Vertical scroll-parallax — drifts its children up/down as the page scrolls
 *  past them. Unlike the reveal primitives above (which fire once and stop),
 *  this tracks scroll continuously, so decorative elements stay in gentle
 *  motion the whole time they're on screen instead of just animating in.
 *  No-ops (renders children with zero transform) for reduced-motion users,
 *  so we skip the scroll math entirely rather than just capping the range. */
function Parallax({ children, strength = 50, className = "" }:
  { children: React.ReactNode; strength?: number; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-strength, strength]);
  return <motion.div ref={ref} className={className} style={{ y }}>{children}</motion.div>;
}

/** Section label chip */
function Label({ n, text }: { n: string; text: string }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="text-[10px] tracking-[0.4em] uppercase font-bold" style={{ fontFamily: FB, color: O }}>{n}</span>
      <div className="h-px flex-1 max-w-[40px]" style={{ backgroundColor: O }} />
      <span className="text-[10px] tracking-[0.4em] uppercase" style={{ fontFamily: FB, color: `${DARK}50` }}>{text}</span>
    </div>
  );
}

/** SVG blob morph */
const BP = [
  "M70,-65C85,-42,85,-18,76,10C67,38,49,70,24,82C-1,94,-33,86,-56,68C-79,50,-93,22,-92,-8C-91,-38,-75,-70,-51,-84C-27,-98,4,-114,30,-105C56,-96,55,-88,70,-65Z",
  "M62,-72C78,-52,82,-26,76,4C70,34,54,66,30,80C6,94,-26,90,-52,74C-78,58,-98,30,-98,-2C-98,-34,-78,-70,-51,-84C-24,-98,10,-110,36,-100C62,-90,46,-92,62,-72Z",
  "M55,-78C72,-58,80,-32,78,-4C76,24,64,54,42,72C20,90,-12,96,-42,84C-72,72,-100,42,-104,8C-108,-26,-88,-64,-60,-82C-32,-100,4,-118,30,-108C56,-98,38,-98,55,-78Z",
  "M68,-60C82,-38,84,-12,76,18C68,48,50,80,24,90C-2,100,-36,88,-60,66C-84,44,-98,12,-96,-20C-94,-52,-76,-84,-48,-94C-20,-104,18,-92,44,-82C70,-72,54,-82,68,-60Z",
];
function Blob({ className = "", fill = O, opacity = 0.1 }:
  { className?: string; fill?: string; opacity?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { margin: "200px" });
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce || !inView) return;
    const t = setInterval(() => setI(x => (x + 1) % BP.length), 4200);
    return () => clearInterval(t);
  }, [reduce, inView]);
  return (
    <svg ref={ref} viewBox="-120 -120 240 240" className={`pointer-events-none absolute ${className}`}>
      <motion.path animate={{ d: BP[i] }} transition={{ duration: 3.8, ease: EM }} fill={fill} fillOpacity={opacity} />
    </svg>
  );
}

/** Cursor-reactive spotlight — a soft glow that tracks the pointer inside a card and
 *  fades in/out smoothly. This is the signature "premium studio" hover micro-interaction:
 *  it reads as light, not a shape, so it never looks rough at the edges. */
function useSpotlight(color = OL, size = 320) {
  const mx = useMotionValue(-9999), my = useMotionValue(-9999);
  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${mx}px ${my}px, ${color}33, transparent 70%)`;
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  return { bg, onMove };
}

/** Slowly-rotating conic-gradient ring, revealed on hover — a subtle animated
 *  gradient border that traces the card's own radius exactly (no separate shape). */
function GradientRing({ show, colors = [O, OL, O] }: { show: boolean; colors?: string[] }) {
  return (
    <motion.div className="pointer-events-none absolute -inset-px rounded-[inherit] z-0 overflow-hidden"
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.4, ease: EO }}
      style={{
        padding: 1.5,
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}>
      <motion.div className="absolute inset-[-50%]"
        animate={{ rotate: show ? 360 : 0 }}
        transition={{ duration: 5, repeat: show ? Infinity : 0, ease: "linear" }}
        style={{ background: `conic-gradient(from 0deg, ${colors.join(",")}, ${colors[0]})` }} />
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  PRELOADER
// ─────────────────────────────────────────────────────────────────────────────
function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"count" | "reveal">("count");

  useEffect(() => {
    const start = performance.now(), dur = 2600;
    let raf: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      setCount(Math.floor((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else { setCount(100); setTimeout(() => setPhase("reveal"), 300); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden">
      <AnimatePresence>
        {phase === "count" && (
          <motion.div key="loader" exit={{ opacity: 0, transition: { duration: 0.18 } }}
            className="absolute inset-0 flex flex-col justify-between" style={{ backgroundColor: DARK }}>
            <div className="absolute inset-0 pointer-events-none" style={{
              backgroundImage: `linear-gradient(rgba(250,245,238,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(250,245,238,0.03) 1px,transparent 1px)`,
              backgroundSize: "80px 80px",
            }} />
            <div className="relative z-10 flex justify-between px-8 lg:px-14 pt-8">
              {["SOCIESTO", "Portfolio"].map((t, i) => (
                <motion.span key={t} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.1 }}
                  className="text-[10px] tracking-[0.45em] uppercase" style={{ fontFamily: FB, color: `${LIGHT}40` }}>{t}</motion.span>
              ))}
            </div>
            <div className="flex-1 flex items-center justify-center relative">
              <motion.div className="absolute select-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}
                style={{ color: `${LIGHT}04`, fontFamily: FD, fontSize: "30vw", lineHeight: 1 }}>BC</motion.div>
              <div className="relative z-10 overflow-hidden">
                <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: EO }}>
                  <span className="block leading-none tabular-nums" style={{
                    fontFamily: FD, fontSize: "clamp(100px,22vw,280px)", color: LIGHT, letterSpacing: "-0.04em",
                  }}>
                    {count}<span style={{ color: O, fontSize: "0.5em" }}>%</span>
                  </span>
                </motion.div>
              </div>
            </div>
            <div className="relative z-10 px-8 lg:px-14 pb-10">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="flex items-center gap-5 mb-4">
                <div className="flex-1 h-px relative overflow-hidden" style={{ backgroundColor: `${LIGHT}12` }}>
                  <motion.div className="absolute inset-y-0 left-0" style={{ backgroundColor: O }}
                    animate={{ width: `${count}%` }} transition={{ duration: 0.08, ease: "linear" }} />
                </div>
                <span className="text-[10px] tracking-widest shrink-0" style={{ fontFamily: FB, color: `${LIGHT}35` }}>Loading</span>
              </motion.div>
              <div className="flex justify-between">
                {["Digital Agency · Est. 2016", "120+ Projects"].map(t => (
                  <motion.p key={t} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                    className="text-[10px] tracking-[0.4em] uppercase" style={{ fontFamily: FB, color: `${LIGHT}25` }}>{t}</motion.p>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {phase === "reveal" && (
        <>
          <motion.div className="absolute inset-0" style={{ backgroundColor: O, zIndex: 2, transformOrigin: "top" }}
            initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.72, ease: ES }} />
          <motion.div className="absolute inset-0" style={{ backgroundColor: DARK, zIndex: 1, transformOrigin: "top" }}
            initial={{ scaleY: 1 }} animate={{ scaleY: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: ES }} onAnimationComplete={onDone} />
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  SCROLL TO TOP
// ─────────────────────────────────────────────────────────────────────────────
function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const h = () => setVisible(window.scrollY > 320);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 16, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.85 }}
          transition={{ duration: 0.4, ease: EO }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: O, color: LIGHT, boxShadow: `0 6px 28px ${O}55` }}>
          <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}>
            <ArrowUp size={18} />
          </motion.div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  NAV — back to home only
// ─────────────────────────────────────────────────────────────────────────────
const NAV_LINKS = ["Work", "Services", "About", "Process", "Contact"];

function Nav({ loaded }: { loaded: boolean }) {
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
        <a href="#" className="font-black text-lg leading-none" style={{ fontFamily: FD }}>
          <span style={{ color: O }}>SOCIES</span>
          <span style={{ color: scrolled ? DARK : LIGHT, transition: "color 300ms ease" }}>TO</span>
        </a>
        <motion.a href="/"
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

// ─────────────────────────────────────────────────────────────────────────────
//  01 HERO
// ─────────────────────────────────────────────────────────────────────────────
const HERO_WORDS = ["CRAFT.", "CREATE.", "CONVERT.", "CONNECT."];

function Hero({ loaded }: { loaded: boolean }) {
  const [wi, setWi] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  useEffect(() => {
    const t = setInterval(() => setWi(i => (i + 1) % HERO_WORDS.length), 2800);
    return () => clearInterval(t);
  }, []);

  // Cinematic stagger via custom variant — each element has its own delay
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
            {/* kicker */}
            <motion.p {...reveal(0.65)} className="text-xs tracking-[0.45em] uppercase mb-5"
              style={{ fontFamily: FB, color: O }}>We Help Brands</motion.p>

            {/* BRAND — slides up from clip */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }} animate={loaded ? { y: 0 } : {}}
                transition={{ duration: 1.1, delay: 0.72, ease: EO }}
                className="font-black leading-[0.88] tracking-tighter"
                style={{ fontFamily: FD, fontSize: "clamp(72px,12vw,180px)", color: LIGHT }}>
                BRAND
              </motion.h1>
            </div>

            {/* morphing word */}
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

          {/* hero image — entrance + continuous float */}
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

// ─────────────────────────────────────────────────────────────────────────────
//  02 STATS
// ─────────────────────────────────────────────────────────────────────────────
const STATS = [
  { val: 120, suf: "+",  label: "Projects Delivered",  sub: "Across 4 continents" },
  { val: 98,  suf: "%",  label: "Client Satisfaction", sub: "Measured every project" },
  { val: 8,   suf: "+",  label: "Years Active",         sub: "Est. 2016" },
  { val: 35,  suf: "+",  label: "Team Members",         sub: "Designers, devs & strategists" },
  { val: 40,  suf: "M+", label: "Users Reached",        sub: "Across all campaigns" },
  { val: 3,   suf: "×",  label: "Average ROI",          sub: "For brand clients" },
];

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

function Stats() {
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

// ─────────────────────────────────────────────────────────────────────────────
//  03 SERVICES
// ─────────────────────────────────────────────────────────────────────────────
const SERVICES = [
  { n: "01", title: "Brand Identity",    desc: "Strategy-led visual systems — logomarks, type, colour, and guidelines that make your brand impossible to ignore.", tags: ["Logomark", "Typography", "Guidelines"] },
  { n: "02", title: "Web Design & Dev",  desc: "Pixel-perfect, performance-first websites and web apps built for conversion, speed, and delight.",                  tags: ["UI/UX", "React", "Next.js"] },
  { n: "03", title: "Digital Marketing", desc: "Data-driven campaigns across search, social, and email that turn traffic into loyal customers.",                     tags: ["SEO", "Paid Ads", "CRM"] },
  { n: "04", title: "Motion & Video",    desc: "Animation and video production that brings your brand story to life across every touchpoint.",                       tags: ["Motion", "Explainers", "Reels"] },
];

function Services() {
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

// ─────────────────────────────────────────────────────────────────────────────
//  04 WORK
// ─────────────────────────────────────────────────────────────────────────────
const PROJECTS: Project[] = [
  { title: "NovaPay",     cat: "Fintech Rebrand",          year: "2024", wide: true,  img: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=700&fit=crop&auto=format",  imgHi: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1800&h=1200&fit=crop&auto=format", role: "Brand Identity · UI Design",  duration: "12 weeks", blurb: "Full rebrand + design system that helped land a $12M Series A.", overview: "NovaPay needed a complete visual overhaul to compete in the crowded fintech space. We redesigned everything — logomark, colour system, motion language, and a full design system.",             deliverables: ["Logomark & wordmark", "Full design system", "Motion guidelines", "App UI redesign", "Marketing site"],       result: "40% uplift in sign-ups within 60 days. NovaPay raised a $12M Series A three months post-rebrand.",
    tagline: "A fintech brand rebuilt from the logomark up, for a Series A raise.",
    problem: "NovaPay looked like a decade-old bank, not the fast, trustworthy payments layer it actually was. Investors and users alike were reading the dated UI as a signal of dated engineering.",
    process: ["Audit the existing brand and product against category leaders", "Design a new logomark, colour system and type scale", "Prototype the motion language in the actual product UI", "Roll the system out across app, marketing site and pitch deck"],
    features: ["Dynamic colour system", "Custom numeral set for balances", "Reusable motion primitives", "Dark and light app themes"],
    techStack: ["Figma", "React", "Framer Motion", "Tailwind CSS"],
    challenges: "The team needed to ship the new UI without pausing feature work, so the design system had to be adopted incrementally, screen by screen, without ever looking half-finished.",
    solutions: "We shipped a token-based design system first, then migrated screens in priority order — starting with onboarding and the dashboard, the two screens investors would see first.",
  },
  { title: "Bloom",       cat: "E-commerce Platform",      year: "2024", wide: false, img: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=700&h=800&fit=crop&auto=format",  imgHi: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=1200&h=1400&fit=crop&auto=format", role: "Web Design · Development",    duration: "16 weeks", blurb: "A luxury floral storefront that lifted conversion from 1.8% to 4.2%.", overview: "A luxury floral e-commerce brand that needed a digital presence as beautiful as its products. We built the full platform — from browsing to checkout to post-purchase.",              deliverables: ["UX research", "Visual design system", "Custom React storefront", "CMS integration", "Email flows"],             result: "Conversion rate increased from 1.8% to 4.2%. Average order value up 28%.",
    tagline: "A luxury floral storefront rebuilt end-to-end, from browsing to checkout.",
    problem: "The old storefront looked cheap next to the product it was selling — slow to load, generic templates, and a checkout flow that lost a third of buyers before payment.",
    process: ["Map the full purchase journey and find drop-off points", "Design a visual system worthy of the product photography", "Build a custom React storefront on a headless CMS", "Instrument and A/B test the checkout flow"],
    features: ["Same-day delivery scheduler", "Editorial-style product pages", "Guest checkout in two steps", "Post-purchase care email flows"],
    techStack: ["React", "Next.js", "Shopify Headless", "Framer Motion"],
    challenges: "Photography-heavy pages kept loading slowly on mobile, which was over 70% of traffic, directly hurting conversion.",
    solutions: "We rebuilt the image pipeline with responsive, lazily-loaded assets and moved checkout to a single scrollable step, cutting mobile load time by more than half.",
  },
  { title: "Forte",       cat: "Music App UI",             year: "2023", wide: false, img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=700&h=800&fit=crop&auto=format",  imgHi: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=1400&fit=crop&auto=format", role: "Product Design · Prototyping", duration: "10 weeks", blurb: "Music discovery app UI — 4.8★ launch, featured by Apple.", overview: "Forte is an independent music discovery app for serious listeners. We designed the full product experience — onboarding, listening, social sharing, and artist pages.",                 deliverables: ["User research", "Information architecture", "Full UI kit", "Interactive prototype", "Handoff docs"],            result: "4.8★ App Store rating at launch. Featured by Apple in 'Apps We Love'.",
    tagline: "A music discovery app designed for listeners, not algorithms.",
    problem: "Existing discovery apps optimised for endless scrolling, not actually finding music you'd love. Forte needed a product identity built around intentional listening.",
    process: ["Interview serious listeners about how they actually discover music", "Design an information architecture around artists and scenes, not just playlists", "Build a full UI kit and interactive prototype", "Test with beta listeners before handoff to engineering"],
    features: ["Scene-based discovery feed", "Artist-first social sharing", "Offline crate builder", "Adaptive dark mode player"],
    techStack: ["Figma", "React Native", "Principle"],
    challenges: "Balancing a rich, editorial visual style with the performance demands of a media-heavy mobile app was a constant tension throughout the build.",
    solutions: "We designed a lightweight component system with strict image and animation budgets per screen, keeping the editorial feel without sacrificing frame rate.",
  },
  { title: "GreenPath",   cat: "Sustainability Dashboard", year: "2023", wide: true,  img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=700&fit=crop&auto=format", imgHi: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1800&h=1200&fit=crop&auto=format", role: "Web App · Brand Identity",    duration: "20 weeks", blurb: "Carbon-tracking dashboard that onboarded 35 enterprise clients in Q1.", overview: "GreenPath helps enterprise companies track carbon footprint. We built a full-stack dashboard with real-time data visualisation, reporting tools, and a refreshed brand identity.", deliverables: ["Brand identity", "Dashboard UI", "Data viz system", "React web app", "API integration"],                         result: "35 enterprise clients onboarded in Q1 2024. Secured $8M seed funding.",
    tagline: "A carbon-tracking dashboard built to make sustainability reporting legible.",
    problem: "Enterprise sustainability teams were stuck exporting carbon data into spreadsheets just to make sense of it — GreenPath's own dashboard was too dense to use in board meetings.",
    process: ["Shadow sustainability teams to understand their reporting workflow", "Design a data visualisation system for non-technical stakeholders", "Build the dashboard and reporting exports in React", "Integrate with clients' existing emissions APIs"],
    features: ["Real-time emissions dashboard", "Board-ready PDF exports", "Multi-site comparison view", "Custom alert thresholds"],
    techStack: ["React", "D3.js", "TypeScript", "Node.js"],
    challenges: "Emissions data arrived in wildly inconsistent formats from client to client, which made a single unified dashboard hard to guarantee.",
    solutions: "We built a normalisation layer with clear validation feedback, so onboarding a new client's data became a guided process rather than a manual cleanup job.",
  },
  { title: "Luma Hotels", cat: "Digital Experience",       year: "2023", wide: false, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&h=800&fit=crop&auto=format",  imgHi: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=1400&fit=crop&auto=format", role: "Brand · Web · Booking UX",    duration: "14 weeks", blurb: "Rebuilt booking UX — direct bookings up 62%, OTA reliance cut.", overview: "A boutique hotel group entering three new markets. We created a cohesive digital identity and rebuilt the booking experience to reduce drop-off and increase direct bookings.",    deliverables: ["Brand refresh", "Website redesign", "Booking flow UX", "Photography art direction", "Email campaigns"],        result: "Direct bookings up 62%. OTA dependency reduced from 70% to 41%.",
    tagline: "A boutique hotel group's booking experience, rebuilt to compete with OTAs.",
    problem: "Guests were booking through third-party sites even after visiting Luma's own website, because the booking flow was slower and less trustworthy-feeling than the OTA alternatives.",
    process: ["Benchmark the booking flow against leading OTAs", "Refresh the brand identity across all three new markets", "Redesign and rebuild the booking flow end to end", "Art-direct new photography for each property"],
    features: ["One-page booking flow", "Real-time rate comparison vs OTAs", "Property-specific micro-sites", "Automated confirmation email flows"],
    techStack: ["Webflow", "React", "Stripe"],
    challenges: "Each property had its own inconsistent rate data and photography, making a cohesive cross-property experience difficult without a shared design system.",
    solutions: "We built a shared component library and content model so every property site inherited the same booking flow and visual system, customised only where it mattered.",
  },
  { title: "Nexus SaaS",  cat: "Marketing Site",           year: "2024", wide: false, img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&h=800&fit=crop&auto=format",  imgHi: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=1400&fit=crop&auto=format", role: "Web Design · Development",    duration: "8 weeks",  blurb: "High-converting Series B site — trial sign-ups doubled MoM.", overview: "Nexus needed a high-converting marketing site for their Series B fundraise. We designed and built a performant site with strong storytelling, social proof, and lead-gen.",          deliverables: ["Messaging strategy", "Visual design", "Next.js build", "CMS setup", "Analytics & A/B testing"],                 result: "Trial sign-ups doubled MoM. Site cited by investors as a key trust signal.",
    tagline: "A high-converting marketing site built for a Series B fundraise.",
    problem: "Nexus's existing site buried its product story under generic SaaS marketing copy, and investors kept asking the founders to just explain the product in the room instead.",
    process: ["Workshop core messaging with the founding team", "Design a narrative-led homepage and pricing page", "Build on Next.js with CMS-driven case studies", "Set up analytics and A/B testing from day one"],
    features: ["Interactive product walkthrough", "Investor-ready metrics section", "CMS-driven case studies", "Built-in A/B testing framework"],
    techStack: ["Next.js", "Tailwind CSS", "Sanity CMS", "Vercel"],
    challenges: "The founders wanted to show every feature on the homepage, which was diluting the core story that mattered most to both trial users and investors.",
    solutions: "We restructured the homepage around a single core narrative, moving the full feature list to a dedicated page — sign-ups and time-on-page both improved.",
  },
];

function Work() {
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
                {/* Smooth rounded-rectangle ambient glow — matches the card's own radius so it
                    never reads as a jagged/irregular halo, unlike a free-floating blob shape */}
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
                    {/* pan-out darkening: pulls back further and dims to give the detail text room to breathe */}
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
                      {/* The "window" — a distinct glass panel that pops open on hover, framed with its own
                          border so it visually reads as a window swinging open over the photo rather than
                          text simply fading in. Scale + overshoot ease gives it that snap-open feel. */}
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

// ─────────────────────────────────────────────────────────────────────────────
//  05 BRANDS
// ─────────────────────────────────────────────────────────────────────────────
const BRANDS = [
  ["Spotify", "Nike", "Airbnb", "Stripe", "Notion", "Figma"],
  ["Shopify", "Atlassian", "Webflow", "Linear", "Vercel", "Framer"],
  ["Intercom", "Loom", "Miro", "Airtable", "Monday", "Asana"],
];

function Brands() {
  return (
    <section id="brands" className="relative overflow-hidden" style={{ backgroundColor: CREAM }}>
      <CurtainReveal color={DARK} />
      <GridTex />
      <Parallax strength={40} className="absolute -bottom-20 -right-20 w-80 h-80">
        <Blob className="inset-0 w-full h-full" fill={O} opacity={0.07} />
      </Parallax>
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 pt-24 pb-16">
        <FadeUp className="mb-14">
          <Label n="04" text="Trusted By" />
          <ClipReveal>
            <h2 className="font-black leading-none tracking-tighter"
              style={{ fontFamily: FD, fontSize: "clamp(48px,9vw,120px)", color: DARK }}>
              BRANDS <span style={{ color: O }}>WE&apos;VE</span><br />WORKED WITH.
            </h2>
          </ClipReveal>
        </FadeUp>
      </div>
      <div className="border-t border-b overflow-hidden" style={{ borderColor: `${DARK}10` }}>
        {BRANDS.map((row, ri) => (
          <div key={ri} className="py-3.5 border-b last:border-0 overflow-hidden"
            style={{ borderColor: `${DARK}08`, backgroundColor: ri === 1 ? O : "transparent" }}>
            <Marquee items={row} reverse={ri % 2 !== 0} speed={ri === 1 ? 18 : 26}
              color={ri === 1 ? LIGHT : `${DARK}70`} />
          </div>
        ))}
      </div>
      <div className="py-10" />
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  06 ABOUT
// ─────────────────────────────────────────────────────────────────────────────
function About() {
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

// ─────────────────────────────────────────────────────────────────────────────
//  07 PROCESS
// ─────────────────────────────────────────────────────────────────────────────
const PROCESS = [
  { n: "01", title: "Discovery", body: "Deep-dive research: market analysis, audience mapping, and competitor audits before a single concept." },
  { n: "02", title: "Strategy",  body: "One clear direction. Positioning, voice, and success criteria locked in before design begins." },
  { n: "03", title: "Design",    body: "Explore, iterate, refine — until the solution is both beautiful and purposeful." },
  { n: "04", title: "Launch",    body: "Ship, monitor, and optimise. Your launch day is the beginning, not the finish line." },
];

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

function Process() {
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

// ─────────────────────────────────────────────────────────────────────────────
//  MARQUEE DIVIDER
// ─────────────────────────────────────────────────────────────────────────────
function MarqueeDivider() {
  return (
    <div className="py-4 overflow-hidden border-t border-b"
      style={{ backgroundColor: DARK, borderColor: `${LIGHT}08`, color: `${LIGHT}35` }}>
      <Marquee items={["CRAFT", "CREATE", "CONVERT", "CONNECT"]} reverse speed={20} color={`${LIGHT}35`} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  08 CONTACT
// ─────────────────────────────────────────────────────────────────────────────
function Contact() {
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
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EO }}
                    className="flex flex-col gap-3">
                    <FloatInput type="text" label="Your name" />
                    <FloatInput type="email" label="Email address" />
                    <FloatInput type="text" label="Company / Brand" />
                    <textarea rows={3} placeholder="Tell us about your project..."
                      className="w-full rounded-xl px-5 py-4 text-sm placeholder:opacity-35 resize-none focus:outline-none transition-all duration-300"
                      style={{ fontFamily: FB, backgroundColor: CREAM, color: DARK, border: `1.5px solid ${DARK}18` }}
                      onFocus={e => { e.target.style.border = `1.5px solid ${O}`; e.target.style.boxShadow = `0 0 0 3px ${O}1a`; }}
                      onBlur={e => { e.target.style.border = `1.5px solid ${DARK}18`; e.target.style.boxShadow = "none"; }} />
                    <MagBtn onClick={() => setSent(true)}>
                      <Send size={13} /> Send Message
                    </MagBtn>
                  </motion.div>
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

// ─────────────────────────────────────────────────────────────────────────────
//  FOOTER
// ─────────────────────────────────────────────────────────────────────────────
function Footer() {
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
              <motion.a href="/" whileHover={{ x: -3, opacity: 0.7 }}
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

// ─────────────────────────────────────────────────────────────────────────────
//  APP MAIN
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <Preloader onDone={() => setLoaded(true)} />
      <SmoothScroll enabled={loaded} />
      <ScrollBar />
      <AmbientBg />
      <Nav loaded={loaded} />
      <main>
        <Hero loaded={loaded} />
        <Stats />
        <Services />
        <Work />
        <Brands />
        <About />
        <Process />
        <MarqueeDivider />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
