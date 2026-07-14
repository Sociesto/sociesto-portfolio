export interface Project {
  title: string;
  cat: string;
  year: string;
  wide: boolean;
  img: string;
  imgHi: string;
  role: string;
  duration: string;
  blurb: string;
  overview: string;
  deliverables: string[];
  result: string;

  // ── Case-study modal fields (all optional — modal renders sections only when present) ──
  tagline?: string;
  gallery?: string[];        // extra screenshots shown in the gallery, in addition to imgHi
  problem?: string;
  process?: string[];        // ordered approach/process steps
  features?: string[];       // key features
  techStack?: string[];      // rendered as badges
  challenges?: string;
  solutions?: string;
  liveUrl?: string;
  githubUrl?: string;
}
