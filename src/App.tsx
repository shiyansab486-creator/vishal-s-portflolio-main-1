import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import ReelWall from "./components/sections/ReelWall";
import Services from "./components/sections/Services";
import About from "./components/sections/About";
import { Approach, Tools } from "./components/sections/Process";
import ContactSection from "./components/sections/ContactSection";
import Footer from "./components/layout/Footer";
import { SocialDock } from "./components/social-icons";
import SwarmEngine from "./components/intro/SwarmEngine";
import SwarmGate from "./components/intro/SwarmGate";
import { GlassFilter } from "./components/ui/liquid-glass-button";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [firstBuildStarted, setFirstBuildStarted] = useState(false);

  const enterPortfolio = useCallback(() => {
    setFirstBuildStarted(false);
    setEntered(true);
  }, []);

  const handleFirstBuild = useCallback(() => {
    setFirstBuildStarted(true);
  }, []);

  useEffect(() => {
    const ready = entered && firstBuildStarted;
    document.body.style.overflow = ready ? "" : "hidden";
    if (ready) window.dispatchEvent(new Event("portfolio:entered"));
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered, firstBuildStarted]);

  return (
    <div className="public-portfolio min-h-screen font-sans text-paper">
      {!entered && <SwarmGate onEnter={enterPortfolio} />}
      <SwarmEngine active={entered} onBuildStart={handleFirstBuild} />

      <div className={!firstBuildStarted ? "invisible" : ""}>
        <Navbar />
        <main>
          <Hero />
          <ReelWall enabled={entered} />
          <Services />
          <About />
          <Approach />
          <Tools />
          <ContactSection />
        </main>
        <Footer />
        <SocialDock />
      </div>
      <GlassFilter />
    </div>
  );
}
