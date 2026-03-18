import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { ChatBox } from "@/components/chat/ChatBox";
import { BrandIdentity } from "@/components/brand/BrandIdentity";

export default function Home() {
  const [showBrand, setShowBrand] = useState(false);

  return (
    <>
      <main className="bg-background min-h-screen text-foreground selection:bg-primary/30 selection:text-primary">
        <Navbar onBrandIdentity={() => setShowBrand(true)} />
        <Hero />
        <Stats />
        <Projects />
        <About />
        <Services />
        <Contact />
        <Footer />
        <ChatBox />
      </main>
      <AnimatePresence>
        {showBrand && <BrandIdentity onClose={() => setShowBrand(false)} />}
      </AnimatePresence>
    </>
  );
}
