import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { BrandIdentity } from "@/components/brand/BrandIdentity";
import { LoadingScreen } from "@/components/layout/LoadingScreen";

const hasSeenLoading = () => {
  try { return sessionStorage.getItem("tashkel-loaded") === "1"; } catch { return false; }
};
const markLoaded = () => {
  try { sessionStorage.setItem("tashkel-loaded", "1"); } catch { /* noop */ }
};

export default function Home() {
  const [showLoading, setShowLoading] = useState(!hasSeenLoading());
  const [showBrand, setShowBrand] = useState(false);

  const handleLoadingComplete = () => {
    markLoaded();
    setShowLoading(false);
  };

  return (
    <>
      <AnimatePresence>
        {showLoading && (
          <LoadingScreen onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      <main className="bg-background min-h-screen text-foreground selection:bg-primary/30 selection:text-primary">
        <Navbar onBrandIdentity={() => setShowBrand(true)} />
        <Hero />
        <Stats />
        <Projects />
        <About />
        <Services />
        <Process />
        <Contact />
        <Footer />
        <WhatsAppButton />
      </main>

      <AnimatePresence>
        {showBrand && <BrandIdentity onClose={() => setShowBrand(false)} />}
      </AnimatePresence>
    </>
  );
}
