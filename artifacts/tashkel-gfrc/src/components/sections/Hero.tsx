import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: 5 + ((i * 41) % 90),
  y: 5 + ((i * 67) % 90),
  size: 1 + (i % 2),
  duration: 8 + (i % 7),
  delay: (i * 0.5) % 6,
}));

const stagger = (i: number) => ({ delay: 0.1 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const });

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();
  const { scrollY } = useScroll();

  // Clean, no-spring scroll transforms
  const contentY = useTransform(scrollY, [0, 700], [0, -100]);
  const contentOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const bgScale = useTransform(scrollY, [0, 700], [1, 1.08]);
  const bgY = useTransform(scrollY, [0, 700], [0, 60]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background: Ken Burns + scroll parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale: bgScale, y: bgY }}
      >
        <motion.img
          src={getAssetUrl("facade-project.jpeg")}
          alt="Tashkel GFRC architectural facade"
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.32) saturate(0.55)" }}
          animate={{ scale: [1.0, 1.08] }}
          transition={{ duration: 18, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        />
      </motion.div>

      {/* Deep gradient overlays */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "linear-gradient(170deg, rgba(10,8,6,0.88) 0%, rgba(20,14,6,0.65) 45%, rgba(10,8,6,0.92) 100%)",
        }}
      />
      {/* Vignette */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 50% 50%, transparent 30%, rgba(10,8,6,0.8) 100%)",
        }}
      />

      {/* Central ambient bronze glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute z-[3] pointer-events-none"
        style={{
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 700,
          background: "radial-gradient(circle, hsl(44 54% 44% / 0.1) 0%, transparent 65%)",
        }}
      />

      {/* Subtle floating particles */}
      <div className="absolute inset-0 z-[4] pointer-events-none">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background: "hsl(44 54% 65%)",
            }}
            animate={{ y: [0, -28, 0], opacity: [0, 0.45, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Thin vertical gold accent lines */}
      <div className="absolute inset-0 z-[4] pointer-events-none overflow-hidden">
        {[0.28, 0.72].map((pos, i) => (
          <motion.div
            key={i}
            className="absolute top-0 bottom-0 w-px"
            style={{ left: `${pos * 100}%`, background: "linear-gradient(to bottom, transparent 0%, hsl(44 54% 54% / 0.15) 30%, hsl(44 54% 54% / 0.15) 70%, transparent 100%)" }}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.6 + i * 0.3, ease: "easeOut" }}
          />
        ))}
      </div>

      {/* ── MAIN CONTENT ── */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-20 max-w-6xl mx-auto"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={stagger(0)}
          className="flex items-center gap-3 mb-10"
        >
          <div className="w-8 h-px bg-primary/60" />
          <span className="text-[10px] tracking-[0.55em] text-primary/70 uppercase font-sans">
            Architectural GFRC Fabrication · Damascus
          </span>
          <div className="w-8 h-px bg-primary/60" />
        </motion.div>

        {/* Main title — split layout */}
        <div className="mb-6 w-full">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={stagger(1)}
              className="font-display text-[4.5rem] md:text-[7rem] lg:text-[9rem] font-bold tracking-tight text-white leading-[0.9] uppercase"
            >
              Tashkel
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={stagger(2)}
              className="font-display text-[4.5rem] md:text-[7rem] lg:text-[9rem] font-bold tracking-tight italic leading-[0.9] uppercase"
              style={{
                color: "hsl(44 54% 54%)",
                textShadow: "0 0 80px hsl(44 54% 54% / 0.4)",
              }}
            >
              GFRC
            </motion.h1>
          </div>
        </div>

        {/* Gold divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.6, ease: "easeOut" }}
          className="mb-8 h-px w-40"
          style={{
            background: "linear-gradient(to right, transparent, hsl(44 54% 54%), transparent)",
          }}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={stagger(3)}
          className="font-sans text-[10px] md:text-xs tracking-[0.45em] uppercase text-primary/75 mb-5 font-medium"
        >
          {t.hero.tagline}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={stagger(4)}
          className="font-sans text-base md:text-lg text-white/45 max-w-lg mx-auto mb-12 font-light leading-relaxed"
        >
          {t.hero.desc1} {t.hero.desc2}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={stagger(5)}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.03, boxShadow: "0 0 50px hsl(44 54% 44% / 0.45)" }}
            whileTap={{ scale: 0.97 }}
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#C9A84C] to-[#e8c96a] px-10 py-4 text-[#13100d] font-bold tracking-[0.2em] uppercase text-xs transition-all duration-300"
          >
            {t.hero.cta1}
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.03, borderColor: "hsl(44 54% 54%)", color: "hsl(44 54% 54%)" }}
            whileTap={{ scale: 0.97 }}
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="inline-flex items-center gap-2 border border-white/20 px-10 py-4 text-white/60 font-semibold tracking-[0.2em] uppercase text-xs transition-all duration-300 hover:border-primary/50"
          >
            {t.hero.cta2}
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="text-[9px] uppercase tracking-[0.5em] font-sans text-white/30">
          {t.hero.scroll}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 relative overflow-hidden"
          style={{ background: "rgba(255,255,255,0.1)" }}
        >
          <motion.div
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-1/2"
            style={{ background: "linear-gradient(to bottom, transparent, hsl(44 54% 54%), transparent)" }}
          />
        </motion.div>
      </motion.div>

      {/* Bottom fade to page */}
      <div
        className="absolute bottom-0 left-0 right-0 h-56 z-[6] pointer-events-none"
        style={{ background: "linear-gradient(to top, hsl(30 18% 4%) 0%, transparent 100%)" }}
      />
    </section>
  );
}
