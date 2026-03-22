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
  const [activeSection, setActiveSection] = useState("home");
  const { lang, setLang, t } = useLanguage();

  const links = [
    { name: t.nav.home, href: "#home", id: "home" },
    { name: t.nav.projects, href: "#projects", id: "projects" },
    { name: t.nav.about, href: "#about", id: "about" },
    { name: t.nav.services, href: "#services", id: "services" },
    { name: t.nav.contact, href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
      // Active section detection
      const sections = ["home", "projects", "about", "services", "contact"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY + 120 >= el.offsetTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = (element as HTMLElement).offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-0 w-full z-50"
      >
        {/* Top gold line — only visible when scrolled */}
        <motion.div
          animate={{ scaleX: isScrolled ? 1 : 0, opacity: isScrolled ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute top-0 left-0 right-0 h-[1px] origin-left"
          style={{ background: "linear-gradient(to right, transparent, hsl(44 54% 54%), transparent)" }}
        />

        <div
          className={`transition-all duration-500 ${
            isScrolled
              ? "border-b border-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
              : ""
          }`}
          style={{
            background: isScrolled
              ? "rgba(13, 11, 9, 0.82)"
              : "transparent",
            backdropFilter: isScrolled ? "blur(20px) saturate(1.4)" : "none",
          }}
        >
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex items-center justify-between h-[68px]">

            {/* Left: Logo */}
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, "#home")}
              className="flex items-center gap-2.5 group flex-shrink-0"
            >
              <motion.img
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.3 }}
                src={getAssetUrl("logo.png")}
                alt="Tashkel GFRC"
                className="h-9 w-auto object-contain"
                style={{ filter: "drop-shadow(0 0 8px hsl(44 54% 44% / 0.4))" }}
              />
              <div className="hidden lg:flex flex-col leading-none">
                <span className="font-display font-bold text-[11px] tracking-[0.3em] text-white/90 uppercase">
                  Tashkel
                </span>
                <span className="font-sans font-light text-[9px] tracking-[0.4em] text-primary/80 uppercase">
                  GFRC
                </span>
              </div>
            </a>

            {/* Center: Numbered Nav Links */}
            <div className="hidden md:flex items-center gap-0">
              {links.map((link, i) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="relative group px-4 py-2 flex flex-col items-center"
                  >
                    <span className={`text-[8px] font-mono tracking-widest mb-0.5 transition-colors duration-300 ${isActive ? "text-primary" : "text-white/25 group-hover:text-primary/50"}`}>
                      0{i + 1}
                    </span>
                    <span className={`text-[10px] font-medium tracking-[0.2em] uppercase transition-colors duration-300 ${isActive ? "text-primary" : "text-white/55 group-hover:text-white/90"}`}>
                      {link.name}
                    </span>
                    {/* Active / hover underline */}
                    <motion.span
                      animate={{ scaleX: isActive ? 1 : 0 }}
                      className="absolute bottom-0.5 left-4 right-4 h-[1px] origin-center"
                      style={{ background: "hsl(44 54% 54%)" }}
                    />
                    <span className="absolute bottom-0.5 left-4 right-4 h-[1px] bg-primary/0 group-hover:bg-primary/30 transition-colors duration-300 scale-x-0 group-hover:scale-x-100 origin-center" />
                  </a>
                );
              })}

              {/* Thin separator */}
              <div className="w-px h-5 bg-white/15 mx-3" />

              {/* Brand Identity — special */}
              <button
                onClick={() => { setMobileMenuOpen(false); onBrandIdentity?.(); }}
                className="group relative px-4 py-2 flex flex-col items-center"
              >
                <span className="text-[8px] font-mono tracking-widest mb-0.5 text-primary/40 group-hover:text-primary/70 transition-colors duration-300">⬡</span>
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-primary/70 group-hover:text-primary transition-colors duration-300">
                  {lang === "ar" ? "الهوية" : "Brand"}
                </span>
                <span className="absolute bottom-0.5 left-4 right-4 h-[1px] bg-primary/0 group-hover:bg-primary/50 transition-colors duration-300 scale-x-0 group-hover:scale-x-100 origin-center" />
              </button>
            </div>

            {/* Right: Language toggle + CTA */}
            <div className="hidden md:flex items-center gap-4 flex-shrink-0">
              {/* Language toggle — minimal pill */}
              <div className="flex items-center gap-0 border border-white/[0.12] overflow-hidden" style={{ borderRadius: 2 }}>
                <button
                  onClick={() => setLang("en")}
                  className={`px-3 py-1.5 text-[9px] font-bold tracking-[0.15em] transition-all duration-300 ${
                    lang === "en" ? "bg-primary text-[#13100d]" : "text-white/40 hover:text-white/70"
                  }`}
                >
                  EN
                </button>
                <div className="w-px h-3.5 bg-white/[0.12]" />
                <button
                  onClick={() => setLang("ar")}
                  className={`px-3 py-1.5 text-[10px] font-bold tracking-[0.1em] transition-all duration-300 ${
                    lang === "ar" ? "bg-primary text-[#13100d]" : "text-white/40 hover:text-white/70"
                  }`}
                  style={{ fontFamily: "Tajawal, sans-serif" }}
                >
                  ع
                </button>
              </div>

              {/* CTA */}
              <motion.a
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px hsl(44 54% 44% / 0.35)" }}
                whileTap={{ scale: 0.97 }}
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className="relative px-5 py-2 text-[9px] font-bold tracking-[0.25em] uppercase overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, hsl(44 54% 44%), hsl(44 60% 52%))",
                  color: "#13100d",
                }}
              >
                <span className="relative z-10">{t.nav.cta.toUpperCase()}</span>
                <motion.div
                  className="absolute inset-0"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.4 }}
                  style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.2), transparent)" }}
                />
              </motion.a>
            </div>

            {/* Mobile: language + hamburger */}
            <div className="md:hidden flex items-center gap-3">
              <div className="flex items-center border border-white/[0.12] overflow-hidden">
                <button
                  onClick={() => setLang("en")}
                  className={`px-2.5 py-1 text-[9px] font-bold transition-all ${lang === "en" ? "bg-primary text-[#13100d]" : "text-white/40"}`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLang("ar")}
                  className={`px-2.5 py-1 text-[10px] font-bold transition-all ${lang === "ar" ? "bg-primary text-[#13100d]" : "text-white/40"}`}
                  style={{ fontFamily: "Tajawal, sans-serif" }}
                >
                  ع
                </button>
              </div>
              <button
                className="text-white/70 hover:text-white p-1.5 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-40 pt-[68px] md:hidden"
            style={{ background: "rgba(10, 8, 6, 0.97)", backdropFilter: "blur(24px)" }}
          >
            {/* Top gold line */}
            <div className="h-[1px] w-full" style={{ background: "linear-gradient(to right, transparent, hsl(44 54% 54% / 0.5), transparent)" }} />

            <div className="flex flex-col items-center justify-center h-full gap-8 -mt-10">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="flex items-baseline gap-3 group"
                >
                  <span className="text-[9px] font-mono text-primary/40 group-hover:text-primary transition-colors">0{i + 1}</span>
                  <span className="font-display text-2xl tracking-widest text-white/70 group-hover:text-white transition-colors uppercase">
                    {link.name}
                  </span>
                </motion.a>
              ))}
              <motion.button
                onClick={() => { setMobileMenuOpen(false); onBrandIdentity?.(); }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.07, duration: 0.4 }}
                className="font-display text-2xl tracking-widest text-primary/80 hover:text-primary transition-colors uppercase"
              >
                {lang === "ar" ? "هوية العلامة" : "Brand Identity"}
              </motion.button>

              {/* CTA in mobile */}
              <motion.a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (links.length + 1) * 0.07, duration: 0.4 }}
                className="mt-4 px-10 py-3 text-[10px] font-bold tracking-[0.3em] uppercase text-[#13100d]"
                style={{ background: "linear-gradient(135deg, hsl(44 54% 44%), hsl(44 60% 52%))" }}
              >
                {t.nav.cta.toUpperCase()}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
