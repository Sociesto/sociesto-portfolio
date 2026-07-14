/// <reference types="react" />
import React, { useState } from "react";
import { SmoothScroll, ScrollBar, AmbientBg } from "../components/primitives";
import { Preloader } from "../components/Preloader";
import { ScrollToTop } from "../components/ScrollToTop";
import { Nav } from "../sections/Nav";
import { Hero } from "../sections/Hero";
import { Stats } from "../sections/Stats";
import { Services } from "../sections/Services";
import { Work } from "../sections/Work";
import { Brands } from "../sections/Brands";
import { About } from "../sections/About";
import { Process } from "../sections/Process";
import { MarqueeDivider } from "../sections/MarqueeDivider";
import { Contact } from "../sections/Contact";
import { Footer } from "../sections/Footer";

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
