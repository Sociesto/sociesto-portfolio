import { useEffect, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { X, ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Project } from "../app/types";
import { DARK, LIGHT, O, OL, FD, FB, EO } from "../app/theme";
import { ProjectGallery } from "./ProjectGallery";
import { TechBadge } from "./TechBadge";

/** Small labeled block, e.g. "Role · Brand Identity". Mirrors the stat-row style
 *  the rest of the site already uses for meta info. */
function MetaStat({ k, v }: { k: string; v: string }) {
  return (
    <div className="px-5 py-4" style={{ backgroundColor: DARK }}>
      <p className="text-[9px] tracking-widest uppercase mb-1" style={{ fontFamily: FB, color: `${LIGHT}35` }}>{k}</p>
      <p className="text-sm font-bold" style={{ fontFamily: FB, color: LIGHT }}>{v}</p>
    </div>
  );
}

/** A titled prose section — "Overview", "The Problem", "Challenges", etc. Only
 *  rendered by the caller when the corresponding project field is present. */
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-10">
      <p className="text-[10px] tracking-[0.4em] uppercase font-bold mb-3" style={{ fontFamily: FB, color: O }}>{title}</p>
      {children}
    </div>
  );
}

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const images = project ? [project.imgHi, ...(project.gallery ?? [])] : [];

  // The page uses Lenis for smooth scrolling, which drives scroll via its own
  // rAF loop rather than native scrolling. Radix's built-in body-scroll lock
  // doesn't stop that loop, so without this the background page keeps
  // scrolling underneath the modal. Pause it while open, resume on close.
  useEffect(() => {
    const lenis = (window as any).__lenis;
    if (!lenis) return;
    if (project) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => { lenis.start(); };
  }, [project]);

  return (
    <DialogPrimitive.Root open={!!project} onOpenChange={(open) => { if (!open) onClose(); }}>
      <AnimatePresence>
        {project && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[200]"
                style={{ backgroundColor: `${DARK}b3`, backdropFilter: "blur(8px)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EO }}
              />
            </DialogPrimitive.Overlay>

            <DialogPrimitive.Content
              forceMount
              onOpenAutoFocus={(e) => e.preventDefault()}
              aria-describedby={undefined}
              className="fixed inset-0 z-[201] flex items-start sm:items-center justify-center p-0 sm:p-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: EO }}
                className="relative w-full sm:max-w-[960px] my-0 sm:my-auto overflow-hidden sm:rounded-3xl"
                style={{
                  backgroundColor: DARK,
                  boxShadow: `0 40px 100px -20px ${DARK}b3, 0 0 0 1px ${LIGHT}10`,
                }}
              >
                {/* Single scroll owner: capped to the dynamic viewport height (not 100vh,
                    which on mobile browsers ignores the address bar and can leave the
                    modal taller than the visible area / mis-clipped on resize). */}
                <div className="overflow-y-auto overscroll-contain max-h-[100dvh] sm:max-h-[calc(100dvh-3rem)]">
                  {/* ── Hero ── */}
                  <div className="relative w-full" style={{ height: "min(46vh, 420px)" }}>
                    <ProjectGallery images={images} alt={project.title} />
                    <div className="absolute inset-0 pointer-events-none"
                      style={{ background: `linear-gradient(to bottom,${DARK}00 45%,${DARK}f5 100%)` }} />

                    <DialogPrimitive.Close asChild>
                      <button
                        aria-label="Close project details"
                        className="absolute top-5 right-5 flex items-center justify-center w-9 h-9 rounded-full"
                        style={{ color: LIGHT, border: `1px solid ${LIGHT}30`, backgroundColor: `${DARK}80`, backdropFilter: "blur(8px)" }}
                      >
                        <X size={15} />
                      </button>
                    </DialogPrimitive.Close>

                    <div className="absolute bottom-0 left-0 right-0 px-6 sm:px-10 pb-7 pointer-events-none">
                      <p className="text-[10px] tracking-[0.4em] uppercase font-bold mb-2" style={{ fontFamily: FB, color: O }}>
                        {project.cat} · {project.year}
                      </p>
                      <DialogPrimitive.Title asChild>
                        <h1 className="font-black leading-none tracking-tighter" style={{ fontFamily: FD, fontSize: "clamp(32px,5.5vw,58px)", color: LIGHT }}>
                          {project.title}
                        </h1>
                      </DialogPrimitive.Title>
                      {project.tagline && (
                        <DialogPrimitive.Description asChild>
                          <p className="text-sm sm:text-base mt-2 max-w-[560px]" style={{ fontFamily: FB, color: `${LIGHT}80` }}>
                            {project.tagline}
                          </p>
                        </DialogPrimitive.Description>
                      )}
                    </div>
                  </div>

                  {/* ── Body ── */}
                  <div className="px-6 sm:px-10 py-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-px mb-10" style={{ backgroundColor: `${LIGHT}10` }}>
                      <MetaStat k="Role" v={project.role} />
                      <MetaStat k="Duration" v={project.duration} />
                      <MetaStat k="Year" v={project.year} />
                      <MetaStat k="Category" v={project.cat} />
                    </div>

                    <div className="grid lg:grid-cols-[1fr_300px] gap-12">
                      {/* Narrative column */}
                      <div>
                        <Section title="Overview">
                          <p className="text-base leading-relaxed" style={{ fontFamily: FB, color: `${LIGHT}80` }}>{project.overview}</p>
                        </Section>

                        {project.problem && (
                          <Section title="The Problem">
                            <p className="text-base leading-relaxed" style={{ fontFamily: FB, color: `${LIGHT}70` }}>{project.problem}</p>
                          </Section>
                        )}

                        {project.process && project.process.length > 0 && (
                          <Section title="Process & Approach">
                            <div className="flex flex-col gap-4">
                              {project.process.map((step, i) => (
                                <div key={step} className="flex items-start gap-3">
                                  <span className="text-xs font-black shrink-0 mt-0.5" style={{ fontFamily: FD, color: `${O}90` }}>
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  <span className="text-sm leading-relaxed" style={{ fontFamily: FB, color: `${LIGHT}75` }}>{step}</span>
                                </div>
                              ))}
                            </div>
                          </Section>
                        )}

                        {project.features && project.features.length > 0 && (
                          <Section title="Key Features">
                            <div className="grid sm:grid-cols-2 gap-3">
                              {project.features.map((f) => (
                                <div key={f} className="flex items-start gap-2 py-2 border-b" style={{ borderColor: `${LIGHT}10` }}>
                                  <span className="w-1 h-1 rounded-full shrink-0 mt-2" style={{ backgroundColor: OL }} />
                                  <span className="text-sm font-medium" style={{ fontFamily: FB, color: `${LIGHT}80` }}>{f}</span>
                                </div>
                              ))}
                            </div>
                          </Section>
                        )}

                        {project.challenges && (
                          <Section title="Challenges">
                            <p className="text-base leading-relaxed" style={{ fontFamily: FB, color: `${LIGHT}70` }}>{project.challenges}</p>
                          </Section>
                        )}

                        {project.solutions && (
                          <Section title="Solutions">
                            <p className="text-base leading-relaxed" style={{ fontFamily: FB, color: `${LIGHT}70` }}>{project.solutions}</p>
                          </Section>
                        )}

                        <Section title="The Result">
                          <p className="text-base leading-relaxed" style={{ fontFamily: FB, color: `${LIGHT}70` }}>{project.result}</p>
                        </Section>
                      </div>

                      {/* Sidebar */}
                      <div>
                        {project.techStack && project.techStack.length > 0 && (
                          <div className="mb-10">
                            <p className="text-[10px] tracking-[0.4em] uppercase font-bold mb-4" style={{ fontFamily: FB, color: O }}>Tech Stack</p>
                            <div className="flex flex-wrap gap-2">
                              {project.techStack.map((t) => <TechBadge key={t} label={t} />)}
                            </div>
                          </div>
                        )}

                        <div className="mb-10">
                          <p className="text-[10px] tracking-[0.4em] uppercase font-bold mb-4" style={{ fontFamily: FB, color: O }}>Deliverables</p>
                          <div className="flex flex-col gap-3">
                            {project.deliverables.map((d, i) => (
                              <div key={d} className="flex items-center gap-3 py-2.5 border-b" style={{ borderColor: `${LIGHT}10` }}>
                                <span className="text-xs font-black" style={{ fontFamily: FD, color: `${O}80` }}>{String(i + 1).padStart(2, "0")}</span>
                                <span className="text-sm font-bold" style={{ fontFamily: FB, color: `${LIGHT}80` }}>{d}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {(project.liveUrl || project.githubUrl) && (
                          <div className="flex flex-col gap-3">
                            {project.liveUrl && (
                              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 text-xs font-bold px-5 py-3 rounded-full"
                                style={{ fontFamily: FB, color: DARK, backgroundColor: OL }}>
                                Live Demo <ExternalLink size={13} />
                              </a>
                            )}
                            {project.githubUrl && (
                              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 text-xs font-bold px-5 py-3 rounded-full border"
                                style={{ fontFamily: FB, color: LIGHT, borderColor: `${LIGHT}30` }}>
                                GitHub <Github size={13} />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-14 pt-8 border-t flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between" style={{ borderColor: `${LIGHT}10` }}>
                      <p className="text-sm" style={{ fontFamily: FB, color: `${LIGHT}30` }}>Want something like this?</p>
                      <DialogPrimitive.Close asChild>
                        <a href="#contact"
                          className="inline-flex items-center gap-2 text-xs font-bold px-6 py-3.5 rounded-full"
                          style={{ fontFamily: FB, color: DARK, backgroundColor: O }}>
                          Start a Project <ArrowUpRight size={14} />
                        </a>
                      </DialogPrimitive.Close>
                    </div>
                  </div>
                </div>
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
