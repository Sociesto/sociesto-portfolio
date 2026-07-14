import fs from 'fs';
import path from 'path';

const content = fs.readFileSync('src/app/App.tsx', 'utf-8');

const sections = content.split(/\/\/ ─+\r?\n/);

// sections[0] is imports
// sections[1] is primitive components
// sections[2] is Preloader
// sections[3] is ScrollToTop
// sections[4] is Nav
// sections[5] is 01 HERO
// sections[6] is 02 STATS
// sections[7] is 03 SERVICES
// sections[8] is 04 WORK
// sections[9] is 05 BRANDS
// sections[10] is 06 ABOUT
// sections[11] is 07 PROCESS
// sections[12] is MARQUEE DIVIDER
// sections[13] is 08 CONTACT
// sections[14] is FOOTER
// sections[15] is the main App component and export

const writeSection = (filename, code, imports) => {
  fs.writeFileSync(filename, imports + '\n\n' + code.trim() + '\n');
};

const commonImports = `import { useState, useEffect, useRef } from "react";
import Lenis from "lenis";
import {
  motion, AnimatePresence, useInView, useReducedMotion,
  useScroll, useSpring, useMotionValue, useTransform, useMotionTemplate,
} from "motion/react";
import {
  ArrowLeft, ArrowUp, ArrowUpRight,
  TrendingUp, MousePointer2, Send, CheckCircle, Zap,
} from "lucide-react";
import { O, OL, CREAM, DARK, LIGHT, FD, FB, EO, ES, EM } from "../app/theme";
import type { Project } from "../app/types";
import { ProjectModal } from "../app/components/ProjectModal";
`;

// We will just copy Primitives into src/components/primitives.tsx
const primitivesCode = commonImports + '\n\n' + sections[1].replace('//  PRIMITIVE COMPONENTS', '').trim();
// We need to export all primitive components from primitives.tsx
let exportedPrimitivesCode = primitivesCode;
const primitivesToExport = ['SmoothScroll', 'ScrollBar', 'AmbientBg', 'Float', 'ClipReveal', 'FadeUp', 'SlideIn', 'Stagger', 'SItem', 'TiltCard', 'CurtainReveal', 'ScaleReveal', 'Counter', 'DmIcon', 'MagBtn', 'FloatInput', 'Marquee', 'GridTex', 'Parallax', 'Label', 'Blob', 'useSpotlight', 'GradientRing'];
primitivesToExport.forEach(p => {
  exportedPrimitivesCode = exportedPrimitivesCode.replace(`function ${p}(`, `export function ${p}(`);
  exportedPrimitivesCode = exportedPrimitivesCode.replace(`function ${p} `, `export function ${p} `);
  exportedPrimitivesCode = exportedPrimitivesCode.replace(`const ${p} = `, `export const ${p} = `);
  // Also fix useSpotlight which is a function
});

fs.writeFileSync('src/components/primitives.tsx', exportedPrimitivesCode);

// Now for sections, we will use the primitives from Primitives
const sectionImports = commonImports + `\nimport { ${primitivesToExport.join(', ')} } from "../components/primitives";`;

writeSection('src/components/layout/Preloader.tsx', sections[2].replace('function Preloader', 'export function Preloader'), sectionImports);
writeSection('src/components/layout/ScrollToTop.tsx', sections[3].replace('function ScrollToTop', 'export function ScrollToTop'), sectionImports);
writeSection('src/components/layout/Nav.tsx', sections[4].replace('function Nav', 'export function Nav'), sectionImports);

writeSection('src/sections/Hero.tsx', sections[5].replace('function Hero', 'export function Hero'), sectionImports);
writeSection('src/sections/Stats.tsx', sections[6].replace('function Stats', 'export function Stats'), sectionImports);
writeSection('src/sections/Services.tsx', sections[7].replace('function Services', 'export function Services'), sectionImports);
writeSection('src/sections/Work.tsx', sections[8].replace('function Work', 'export function Work'), sectionImports);
writeSection('src/sections/Brands.tsx', sections[9].replace('function Brands', 'export function Brands'), sectionImports);
writeSection('src/sections/About.tsx', sections[10].replace('function About', 'export function About'), sectionImports);
writeSection('src/sections/Process.tsx', sections[11].replace('function Process', 'export function Process'), sectionImports);
writeSection('src/sections/MarqueeDivider.tsx', sections[12].replace('function MarqueeDivider', 'export function MarqueeDivider'), sectionImports);
writeSection('src/sections/Contact.tsx', sections[13].replace('function Contact', 'export function Contact'), sectionImports);
writeSection('src/components/layout/Footer.tsx', sections[14].replace('function Footer', 'export function Footer'), sectionImports);

const appImports = `import { useState, useEffect } from "react";
import { SmoothScroll, ScrollBar, AmbientBg } from "../components/primitives";
import { Preloader } from "../components/layout/Preloader";
import { ScrollToTop } from "../components/layout/ScrollToTop";
import { Nav } from "../components/layout/Nav";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../sections/Hero";
import { Stats } from "../sections/Stats";
import { Services } from "../sections/Services";
import { Work } from "../sections/Work";
import { Brands } from "../sections/Brands";
import { About } from "../sections/About";
import { Process } from "../sections/Process";
import { MarqueeDivider } from "../sections/MarqueeDivider";
import { Contact } from "../sections/Contact";
import { DARK } from "./theme";
`;

const appCode = sections[15].trim();
fs.writeFileSync('src/app/App.tsx', appImports + '\n\n' + appCode + '\n');
console.log("Refactoring complete");
