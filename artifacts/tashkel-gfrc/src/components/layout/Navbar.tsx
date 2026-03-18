import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";

interface NavbarProps {
  onBrandIdentity?: () => void;
}

export function Navbar({ onBrandIdentity }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const links = [
    { name: t.nav.home, href: "#home" },
    { name: t.nav.projects, href: "#projects" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.services, href: "#services" },
    { name: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/50 py-3 shadow-lg shadow-black/20"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
          <a href="#home" onClick={(e) => scrollToSection(e, "#home")} className="flex items-center gap-3 group">
            <img
              src={getAssetUrl("logo.png")}
              alt="Tashkel GFRC Logo"
              className="h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
            />
            <span className="font-display font-bold text-xl tracking-widest text-foreground hidden sm:block">
              TASHKEL <span className="text-primary font-sans font-light text-sm tracking-widest ml-1">GFRC</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-medium tracking-wider text-muted-foreground hover:text-primary transition-colors duration-300 relative group uppercase"
              >
                {link.name}
                <span className="absolute -bottom-1.5 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            {/* Brand Identity */}
            <button
              onClick={() => { setMobileMenuOpen(false); onBrandIdentity?.(); }}
              className="text-sm font-medium tracking-wider text-primary/80 hover:text-primary transition-colors duration-300 relative group uppercase border-b border-primary/30 pb-0.5"
            >
              {lang === "ar" ? "هوية العلامة" : "Brand Identity"}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
            </button>

            {/* Language Toggle */}
            <div className="flex items-center gap-1 border border-border/50 overflow-hidden ml-2">
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1.5 text-xs font-semibold tracking-wider transition-all duration-300 ${
                  lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                EN
              </button>
              <div className="w-px h-4 bg-border/60" />
              <button
                onClick={() => setLang("ar")}
                className={`px-3 py-1.5 text-xs font-semibold tracking-wider transition-all duration-300 ${
                  lang === "ar" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
                style={{ fontFamily: "Tajawal, sans-serif" }}
              >
                ع
              </button>
            </div>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "#contact")}
              className="ml-2 px-5 py-2.5 border border-primary/50 text-primary text-xs tracking-widest font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              {t.nav.cta.toUpperCase()}
            </a>
          </div>

          <div className="md:hidden flex items-center gap-3">
            {/* Mobile language toggle */}
            <div className="flex items-center gap-0.5 border border-border/50 overflow-hidden">
              <button
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 text-xs font-semibold transition-all ${lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("ar")}
                className={`px-2.5 py-1 text-xs font-semibold transition-all ${lang === "ar" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
                style={{ fontFamily: "Tajawal, sans-serif" }}
              >
                ع
              </button>
            </div>
            <button className="text-foreground p-2 -mr-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 items-center">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="font-display text-2xl tracking-widest text-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => { setMobileMenuOpen(false); onBrandIdentity?.(); }}
                className="font-display text-2xl tracking-widest text-primary hover:text-primary/80 transition-colors"
              >
                {lang === "ar" ? "هوية العلامة" : "Brand Identity"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
