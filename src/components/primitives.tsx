import { useState, useEffect, useRef } from "react";
import Lenis from "lenis";
import {
  motion, AnimatePresence, useInView, useReducedMotion,
  useScroll, useSpring, useMotionValue, useTransform, useMotionTemplate,
} from "motion/react";
import { O, OL, CREAM, DARK, LIGHT, FD, FB, EO, ES, EM } from "../app/theme";
import { BP } from "../app/constants";

/** Buttery inertia scrolling — wraps the whole page in a Lenis smooth-scroll loop. */
export function SmoothScroll({ enabled = true }: { enabled?: boolean }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!enabled || reduce) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.1,
    });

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
export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[9000] origin-left pointer-events-none"
      style={{ height: 2, scaleX, backgroundColor: O }}
    />
  );
}

/** Ambient floating blobs — fixed behind everything */
export function AmbientBg() {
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

/** Continuous floating wrapper */
export function Float({ children, amp = 10, dur = 6, delay = 0, className = "", style }:
  { children: React.ReactNode; amp?: number; dur?: number; delay?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <motion.div className={className} style={style}
      animate={{ y: [-amp / 2, amp / 2, -amp / 2], rotate: [-0.35, 0.35, -0.35] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}>
      {children}
    </motion.div>
  );
}

/** Clip-path slide-up reveal — great for big headings */
export function ClipReveal({ children, delay = 0, className = "" }:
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
export function FadeUp({ children, delay = 0, className = "" }:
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
export function SlideIn({ children, delay = 0, from = "left", className = "" }:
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
export function Stagger({ children, stagger = 0.09, delay = 0, className = "", style }:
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
export function SItem({ children, className = "" }:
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

/** Cursor-reactive tilt + parallax wrapper */
export function TiltCard({ image, children, className = "", maxTilt = 8, imageShift = 18 }:
  { image: React.ReactNode; children?: React.ReactNode; className?: string; maxTilt?: number; imageShift?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const rX = useSpring(0, { stiffness: 220, damping: 22 });
  const rY = useSpring(0, { stiffness: 220, damping: 22 });
  const imgX = useSpring(0, { stiffness: 150, damping: 20 });
  const imgY = useSpring(0, { stiffness: 150, damping: 20 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    px.set(nx); py.set(ny);
    rY.set((nx - 0.5) * maxTilt * 2);
    rX.set(-(ny - 0.5) * maxTilt * 2);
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

/** Section-entrance curtain */
export function CurtainReveal({ color }: { color: string }) {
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
export function ScaleReveal({ children, delay = 0, className = "" }:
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
export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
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

/** Scrolling marquee strip */
export function Marquee({ items, reverse = false, speed = 24, color = "currentColor" }:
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
export function GridTex({ light = false }) {
  const c = light ? "rgba(250,245,238,0.04)" : "rgba(28,28,28,0.05)";
  return (
    <div className="absolute inset-0 pointer-events-none" style={{
      backgroundImage: `linear-gradient(${c} 1px,transparent 1px),linear-gradient(90deg,${c} 1px,transparent 1px)`,
      backgroundSize: "80px 80px",
    }} />
  );
}

/** Vertical scroll-parallax */
export function Parallax({ children, strength = 50, className = "" }:
  { children: React.ReactNode; strength?: number; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-strength, strength]);
  return <motion.div ref={ref} className={`pointer-events-none ${className}`} style={{ y }}>{children}</motion.div>;
}

/** Section label chip */
export function Label({ n, text }: { n: string; text: string }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="text-[10px] tracking-[0.4em] uppercase font-bold" style={{ fontFamily: FB, color: O }}>{n}</span>
      <div className="h-px flex-1 max-w-[40px]" style={{ backgroundColor: O }} />
      <span className="text-[10px] tracking-[0.4em] uppercase" style={{ fontFamily: FB, color: `${DARK}50` }}>{text}</span>
    </div>
  );
}

/** SVG blob morph */
export function Blob({ className = "", fill = O, opacity = 0.1 }:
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

/** Cursor-reactive spotlight */
export function useSpotlight(color = OL, size = 320) {
  const mx = useMotionValue(-9999), my = useMotionValue(-9999);
  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${mx}px ${my}px, ${color}33, transparent 70%)`;
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  return { bg, onMove };
}

/** Slowly-rotating conic-gradient ring */
export function GradientRing({ show, colors = [O, OL, O] }: { show: boolean; colors?: string[] }) {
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
