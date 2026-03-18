import { useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";

export function Hero() {
  const { t } = useLanguage();

  // Only parallax on background — text is NOT moved by scroll (fixes interference)
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 360], [1, 0]);
  const springOpacity = useSpring(heroOpacity, { stiffness: 80, damping: 20 });

  // Mouse parallax
  const mouseX = useSpring(0, { stiffness: 30, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 30, damping: 20 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * -14);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * -8);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY]);

  const stagger = (i: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  });

  return (
    <section
      id="home"
      className="relative min-h-screen flex overflow-hidden"
    >
      {/* ── RIGHT PANEL: Facade photo ── */}
      <motion.div
        className="absolute right-0 top-0 bottom-0 w-full md:w-[62%] overflow-hidden"
        style={{ y: bgY }}
      >
        <motion.img
          src={getAssetUrl("facade-project.jpeg")}
          alt="Tashkel GFRC architectural facade"
          className="w-full h-full object-cover scale-110"
          style={{ x: mouseX, y: mouseY, filter: "brightness(0.72) saturate(0.7)" }}
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1.1 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        />
        {/* Left-to-right gradient blending photo into dark left */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, hsl(30 18% 4%) 0%, hsl(30 18% 4% / 0.85) 12%, hsl(30 18% 4% / 0.40) 38%, transparent 65%)",
          }}
        />
        {/* Top + bottom fades */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, hsl(30 18% 4% / 0.55) 0%, transparent 18%, transparent 74%, hsl(30 18% 4%) 100%)" }} />
      </motion.div>

      {/* ── LEFT SOLID BG ── */}
      <div className="absolute inset-y-0 left-0 w-full md:w-[50%]" style={{ background: "hsl(30 18% 4%)" }} />

      {/* ── AMBIENT BRONZE GLOW ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "28%", left: "28%", transform: "translate(-50%,-50%)",
          width: 480, height: 480,
          background: "radial-gradient(circle, hsl(44 54% 44% / 0.09) 0%, transparent 70%)",
        }}
      />

      {/* ── VERTICAL LABEL (left edge) ── */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 0.4, x: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute left-5 top-1/2 pointer-events-none z-10 hidden md:block"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg) translateY(50%)" }}
      >
        <span className="text-[9px] tracking-[0.55em] uppercase text-primary/60 font-sans">
          Architectural Fabrication · Damascus
        </span>
      </motion.div>

      {/* ── GOLD DIVIDER LINE ── */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.3, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-[48.5%] top-0 bottom-0 w-px pointer-events-none z-[5] hidden md:block"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, hsl(44 54% 54% / 0.22) 20%, hsl(44 54% 54% / 0.32) 50%, hsl(44 54% 54% / 0.22) 80%, transparent 100%)",
          transformOrigin: "top",
        }}
      />

      {/* ── CORNER BRACKETS ── */}
      {[
        { cls: "top-16 left-[52px] border-l border-t", delay: 0.9 },
        { cls: "bottom-20 left-[52px] border-l border-b", delay: 1.0 },
      ].map(({ cls, delay }, i) => (
        <motion.div
          key={i}
          className={`absolute w-9 h-9 ${cls} border-primary/20 z-[5] pointer-events-none`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay, duration: 0.5 }}
        />
      ))}

      {/* ────────── MAIN TEXT — NO SCROLL Y TRANSFORM ────────── */}
      <motion.div
        style={{ opacity: springOpacity }}
        className="relative z-10 flex flex-col justify-center min-h-screen px-12 md:px-16 lg:px-20 pt-24 pb-20 w-full md:max-w-[50%]"
      >
        {/* Location pill */}
        <motion.div {...stagger(0)} className="flex items-center gap-2 mb-10">
          <div className="w-6 h-px bg-primary/60" />
          <MapPin size={11} className="text-primary/70" />
          <span className="text-[10px] tracking-[0.35em] uppercase text-primary/70 font-sans">
            Alkiswah · Damascus · Syria
          </span>
        </motion.div>

        {/* Giant headline */}
        <div className="mb-8 overflow-hidden">
          <motion.h1
            initial={{ y: "106%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black leading-[0.88] text-foreground"
            style={{ fontSize: "clamp(3.8rem, 8.5vw, 8.5rem)" }}
          >
            Tashkel
          </motion.h1>
        </div>
        <div className="mb-8 overflow-hidden">
          <motion.h1
            initial={{ y: "106%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black leading-[0.88] italic"
            style={{
              fontSize: "clamp(3.8rem, 8.5vw, 8.5rem)",
              color: "hsl(44 54% 54%)",
              textShadow: "0 0 80px hsl(44 54% 44% / 0.4), 0 0 30px hsl(44 54% 44% / 0.2)",
            }}
          >
            GFRC
          </motion.h1>
        </div>

        {/* Gold rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.55, ease: "easeOut" }}
          className="h-px mb-8 origin-left"
          style={{ background: "linear-gradient(to right, hsl(44 54% 54%), hsl(44 54% 54% / 0.2), transparent)", width: "68%" }}
        />

        {/* Tagline + description */}
        <motion.div {...stagger(4)} className="mb-10">
          <p className="text-[10px] tracking-[0.45em] uppercase text-primary/80 mb-4 font-sans">
            {t.hero.tagline}
          </p>
          <p className="text-muted-foreground text-sm md:text-base font-light leading-relaxed max-w-sm">
            {t.hero.desc1} {t.hero.desc2}
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div {...stagger(5)} className="flex flex-col sm:flex-row gap-4 mb-16">
          <motion.a
            whileHover={{ scale: 1.03, x: 4 }}
            whileTap={{ scale: 0.97 }}
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
            className="inline-flex items-center gap-3 group"
          >
            <div className="w-12 h-12 flex items-center justify-center transition-all duration-300 group-hover:w-14" style={{ background: "hsl(44 54% 54%)" }}>
              <ArrowRight size={18} className="text-background" />
            </div>
            <span className="text-xs tracking-[0.25em] uppercase text-foreground font-semibold group-hover:text-primary transition-colors">{t.hero.cta1}</span>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.03, x: 4 }}
            whileTap={{ scale: 0.97 }}
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="inline-flex items-center gap-3 group"
          >
            <div className="w-12 h-12 border border-primary/30 flex items-center justify-center transition-all duration-300 group-hover:border-primary">
              <ArrowRight size={18} className="text-primary/60 group-hover:text-primary transition-colors" />
            </div>
            <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground font-semibold group-hover:text-foreground transition-colors">{t.hero.cta2}</span>
          </motion.a>
        </motion.div>

        {/* Stats row */}
        <motion.div {...stagger(6)} className="flex items-center gap-8">
          {[
            { num: "20+", label: "Projects" },
            { num: "12+", label: "Years" },
            { num: "100%", label: "Custom" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-display text-xl font-bold text-primary leading-none">{s.num}</p>
              <p className="text-[9px] uppercase tracking-widest text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Project label (image side) ── */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="absolute bottom-16 right-8 z-10 hidden md:flex flex-col items-end gap-2"
      >
        <p className="text-[9px] tracking-[0.4em] uppercase text-primary/60">Damascus University Mosque</p>
        <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground/50">GFRC Facade · Mezzah, 2024</p>
        <div className="w-16 h-px bg-primary/25" />
      </motion.div>

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none z-[6]"
        style={{ background: "linear-gradient(to top, hsl(30 18% 4%) 0%, transparent 100%)" }}
      />
    </section>
  );
}
