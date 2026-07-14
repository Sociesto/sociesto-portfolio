// ─── Design tokens ────────────────────────────────────────────────────────────
// Single source of truth for the palette/type/easing used across App.tsx and
// the project-modal components. Import from here instead of redefining.
export const O     = "#E85427";
export const OL    = "#FF8A5C"; // lighter, brighter orange — used on hover states
export const CREAM = "#F2EBE0";
export const DARK  = "#1C1C1C";
export const LIGHT = "#FAF5EE";
export const FD    = "Archivo Black, sans-serif";
export const FB    = "DM Sans, sans-serif";

// ─── Easing ───────────────────────────────────────────────────────────────────
export const EO: [number, number, number, number] = [0.16, 1, 0.3, 1];   // expo-out — reveals
export const ES: [number, number, number, number] = [0.76, 0, 0.24, 1];  // sharp   — curtains
export const EM: [number, number, number, number] = [0.45, 0, 0.55, 1];  // sine    — morphs
