import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";
import { X, Play, Pause, ChevronRight } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";

// ── Animated SVG Vector Logo ──────────────────────────────────────────────────
// Tashkel GFRC mark: three ascending columns + arc sweep + wordmark
function TashkelLogoSVG({ variant = "dark" }: { variant?: "dark" | "light" | "gold" }) {
  const bg = variant === "light" ? "#F5EFE0" : variant === "gold" ? "#C9A84C" : "#13100d";
  const colFill = variant === "gold" ? "#13100d" : "#C9A84C";
  const textFill = variant === "light" ? "#13100d" : variant === "gold" ? "#13100d" : "#F5EFE0";
  const accentFill = variant === "gold" ? "#13100d" : "#C9A84C";

  return (
    <svg viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
      {/* Background rect */}
      <rect width="260" height="200" fill={bg} />

      {/* ── Three ascending columns (architectural mark) ── */}
      {/* Left column (shortest) */}
      <motion.rect
        x="70" y="100" width="28" height="54"
        fill={colFill}
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "70px 154px" }}
      />
      {/* Middle column (tallest) */}
      <motion.rect
        x="116" y="70" width="28" height="84"
        fill={colFill}
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "116px 154px" }}
      />
      {/* Right column (medium) */}
      <motion.rect
        x="162" y="85" width="28" height="69"
        fill={colFill}
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
        transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "162px 154px" }}
      />

      {/* ── Arc sweep below columns ── */}
      <motion.path
        d="M 62 158 Q 130 186 198 158"
        stroke={accentFill}
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
      />

      {/* ── Dot accents above each column ── */}
      {[{ cx: 84, delay: 0.8 }, { cx: 130, delay: 0.85 }, { cx: 176, delay: 0.9 }].map(({ cx, delay }, i) => (
        <motion.circle
          key={i}
          cx={cx} cy="96" r="3.5"
          fill={accentFill}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay }}
        />
      ))}

      {/* ── Wordmark: TASHKEL ── */}
      <motion.text
        x="130" y="178"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', serif"
        fontSize="14"
        fontWeight="700"
        letterSpacing="5"
        fill={textFill}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
      >
        TASHKEL
      </motion.text>
      {/* ── Sub: GFRC ── */}
      <motion.text
        x="130" y="191"
        textAnchor="middle"
        fontFamily="'Montserrat', sans-serif"
        fontSize="7"
        fontWeight="400"
        letterSpacing="4"
        fill={accentFill}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
      >
        GFRC
      </motion.text>
    </svg>
  );
}

const LOGO_VARIANTS: Array<{ variant: "dark" | "light" | "gold"; label: string; desc: string }> = [
  { variant: "dark", label: "Primary — Dark", desc: "On dark backgrounds" },
  { variant: "light", label: "Reversed — Light", desc: "On light/ivory surfaces" },
  { variant: "gold", label: "Premium — Gold", desc: "For luxury print applications" },
];

function AnimatedLogoShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const rotY = useMotionValue(0);

  // Continuous slow rotation
  useAnimationFrame((t) => {
    rotY.set((t / 40) % 360);
  });

  const face = LOGO_VARIANTS[activeIdx];

  return (
    <div className="flex flex-col items-center gap-8">
      {/* 3D spinning logo */}
      <div style={{ perspective: 900, perspectiveOrigin: "50% 50%" }} className="relative">
        <motion.div
          style={{
            rotateY: rotY,
            width: 300,
            height: 230,
            transformStyle: "preserve-3d",
          }}
          className="relative"
        >
          {/* Front face */}
          <div
            style={{ backfaceVisibility: "hidden", position: "absolute", inset: 0 }}
          >
            <TashkelLogoSVG variant={face.variant} />
          </div>
          {/* Back face (mirrored — shows different variant) */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              position: "absolute",
              inset: 0,
            }}
          >
            <TashkelLogoSVG variant={LOGO_VARIANTS[(activeIdx + 1) % 3].variant} />
          </div>
        </motion.div>

        {/* Reflection beneath */}
        <div
          style={{
            position: "absolute",
            left: 0, right: 0, bottom: -20, height: 40,
            background: "linear-gradient(to bottom, rgba(201,168,76,0.08), transparent)",
            transform: "scaleY(-0.3)",
            filter: "blur(4px)",
            transformOrigin: "top",
          }}
        />
      </div>

      {/* Active variant label */}
      <motion.div
        key={activeIdx}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center"
      >
        <p className="text-[10px] tracking-[0.5em] uppercase text-[#C9A84C] mb-1">{face.label}</p>
        <p className="text-xs text-[#6B6355]">{face.desc}</p>
      </motion.div>

      {/* Variant selector dots */}
      <div className="flex gap-3">
        {LOGO_VARIANTS.map((v, i) => (
          <button
            key={i}
            onClick={() => setActiveIdx(i)}
            className="flex items-center gap-2 px-4 py-2 border transition-all duration-300 text-[10px] tracking-widest uppercase"
            style={{
              borderColor: i === activeIdx ? "#C9A84C" : "#6B6355",
              color: i === activeIdx ? "#C9A84C" : "#6B6355",
              background: i === activeIdx ? "rgba(201,168,76,0.06)" : "transparent",
            }}
          >
            <span
              className="w-2.5 h-2.5 flex-shrink-0"
              style={{
                background: v.variant === "dark" ? "#13100d" : v.variant === "light" ? "#F5EFE0" : "#C9A84C",
                border: "1px solid #6B6355"
              }}
            />
            {v.variant}
          </button>
        ))}
      </div>
    </div>
  );
}

interface BrandIdentityProps {
  onClose: () => void;
}

const BRAND_COLORS = [
  { name: "Obsidian", hex: "#13100d", rgb: "19, 16, 13", role: "Primary Background" },
  { name: "Bronze Gold", hex: "#C9A84C", rgb: "201, 168, 76", role: "Brand Accent" },
  { name: "Warm Ivory", hex: "#F5EFE0", rgb: "245, 239, 224", role: "Light Surface" },
  { name: "Stone Grey", hex: "#6B6355", rgb: "107, 99, 85", role: "Secondary Text" },
  { name: "Deep Slate", hex: "#252219", rgb: "37, 34, 25", role: "Card Background" },
];

function LetterByLetter({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: delay + i * 0.035, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: char === " " ? "inline" : "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

function ColorCard({ color, index }: { color: typeof BRAND_COLORS[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative cursor-pointer overflow-hidden"
      style={{ height: hovered ? 220 : 120, transition: "height 0.5s cubic-bezier(0.16,1,0.3,1)" }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ backgroundColor: color.hex }}
        animate={{ scale: hovered ? 1.03 : 1 }}
        transition={{ duration: 0.5 }}
      />
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3 }}
              className="mb-3"
            >
              <p className="text-xs font-mono mb-0.5" style={{ color: color.hex === "#13100d" || color.hex === "#252219" ? "#C9A84C" : "#13100d" }}>
                HEX {color.hex.toUpperCase()}
              </p>
              <p className="text-xs font-mono" style={{ color: color.hex === "#13100d" || color.hex === "#252219" ? "#C9A84C" : "#13100d" }}>
                RGB ({color.rgb})
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: color.hex === "#13100d" || color.hex === "#252219" ? "#C9A84C" : "#252219" }}>
          {color.name}
        </p>
        <p className="text-[10px] tracking-wider" style={{ color: color.hex === "#13100d" || color.hex === "#252219" ? "#6B6355" : "#6B6355" }}>
          {color.role}
        </p>
      </div>
    </motion.div>
  );
}

const MOCKUPS = [
  { src: "brand-logo-improved.png", label: "Logo on Light", bg: "#F5EFE0" },
  { src: "brand-helmet.png", label: "Safety Equipment", bg: "#ffffff" },
  { src: "brand-vest.png", label: "Workwear Identity", bg: "#f0f0f0" },
  { src: "brand-signage.png", label: "Site Signage", bg: "#252219" },
  { src: "brand-all-logos.png", label: "Logo Variations", bg: "#e8e4da" },
];

function MockupCard({ item, index }: { item: typeof MOCKUPS[0]; index: number }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative flex-shrink-0 overflow-hidden cursor-pointer"
      style={{ width: 340, height: 260, background: item.bg }}
    >
      <motion.img
        src={getAssetUrl(item.src)}
        alt={item.label}
        className="w-full h-full object-contain p-6"
        animate={{ scale: hovered ? 1.07 : 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        className="absolute inset-0 flex items-end p-6"
        style={{ background: "linear-gradient(to top, rgba(19,16,13,0.85) 0%, transparent 60%)" }}
      >
        <p className="text-white font-display text-lg font-bold tracking-wide">{item.label}</p>
      </motion.div>
      {/* Bronze corner */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.7 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-[#C9A84C]/70"
      />
    </motion.div>
  );
}

export function BrandIdentity({ onClose }: BrandIdentityProps) {
  const [playMode, setPlayMode] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });
  const logoHscrollRef = useRef<HTMLDivElement>(null);

  // Parallax for hero
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const heroBgScale = useTransform(scrollYProgress, [0, 0.15], [1.1, 1.2]);

  // Spring mouse for logo
  const mouseX = useSpring(0, { stiffness: 40, damping: 18 });
  const mouseY = useSpring(0, { stiffness: 40, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    mouseX.set((e.clientX - rect.left - rect.width / 2) * 0.12);
    mouseY.set((e.clientY - rect.top - rect.height / 2) * 0.12);
  };

  // Play Animation mode: auto-scroll
  useEffect(() => {
    if (!playMode || !containerRef.current) return;
    const el = containerRef.current;
    const total = el.scrollHeight - el.clientHeight;
    const duration = 22000;
    let start: number | null = null;
    let frame: number;

    const animate = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      el.scrollTop = progress * total;
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        setPlayMode(false);
      }
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playMode]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[200] bg-[#13100d] overflow-hidden"
    >
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#C9A84C] to-[#f5d98b] z-[210] origin-left"
        style={{ width: progressWidth }}
      />

      {/* Top Controls */}
      <div className="fixed top-0 left-0 right-0 z-[210] flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <img src={getAssetUrl("logo.png")} alt="Logo" className="h-8 w-auto opacity-70" />
          <span className="text-[10px] tracking-[0.4em] text-[#C9A84C]/60 uppercase font-sans hidden sm:block">Brand Identity</span>
        </div>
        <div className="flex items-center gap-3">
          {/* Play mode toggle */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setPlayMode((p) => !p)}
            className="flex items-center gap-2 border border-[#C9A84C]/30 px-4 py-2 text-[10px] tracking-widest uppercase text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors"
          >
            {playMode ? <Pause size={12} /> : <Play size={12} />}
            {playMode ? "Pause" : "Play Mode"}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center border border-[#6B6355]/40 text-[#6B6355] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors"
          >
            <X size={18} />
          </motion.button>
        </div>
      </div>

      {/* Scrollable content */}
      <div ref={containerRef} className="h-full overflow-y-auto overflow-x-hidden scroll-smooth">

        {/* ──────────── 1. CINEMATIC HERO ──────────── */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* BG — blurred brand visual */}
          <motion.div className="absolute inset-0" style={{ scale: heroBgScale, y: heroY }}>
            <img
              src={getAssetUrl("brand-all-logos.png")}
              alt=""
              className="w-full h-full object-cover"
              style={{ filter: "blur(24px) brightness(0.15) saturate(0.4)" }}
            />
          </motion.div>
          {/* Radial glow */}
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, hsl(44 54% 44% / 0.12) 0%, transparent 70%)" }} />
          {/* Vignette */}
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 40%, rgba(19,16,13,0.9) 100%)" }} />

          <motion.div className="relative z-10 text-center px-6 max-w-5xl" style={{ opacity: heroOpacity }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mb-6"
            >
              <span className="text-[10px] tracking-[0.6em] text-[#C9A84C]/70 uppercase font-sans">Tashkel GFRC · Brand Identity</span>
            </motion.div>

            <div className="overflow-hidden mb-4">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight"
              >
                Crafting Identity
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-10">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-5xl md:text-7xl lg:text-8xl font-bold italic leading-tight"
                style={{ color: "#C9A84C", textShadow: "0 0 80px hsl(44 54% 44% / 0.4)" }}
              >
                Through Design
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1.2, delay: 1 }}
              className="w-32 h-px mx-auto mb-8"
              style={{ background: "linear-gradient(to right, transparent, #C9A84C, transparent)" }}
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="text-[#6B6355] text-base md:text-lg font-light max-w-xl mx-auto font-sans tracking-wide"
            >
              Every element of Tashkel GFRC is intentional — a unified visual language built on craftsmanship, heritage, and precision.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#6B6355]"
            >
              <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
              <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
                <ChevronRight size={16} className="rotate-90 text-[#C9A84C]" />
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* ──────────── 2. LOGO SHOWCASE ──────────── */}
        <section className="py-32 relative overflow-hidden" style={{ background: "#0d0b09" }}>
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="mb-20">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-[10px] tracking-[0.5em] text-[#C9A84C]/70 uppercase mb-4"
              >
                01 · Logo System
              </motion.p>
              <LetterByLetter
                text="The Mark of Excellence"
                className="font-display text-4xl md:text-6xl font-bold text-white block"
              />
            </div>

            {/* Hero logo — animated 3D vector rotation */}
            <div className="flex flex-col lg:flex-row gap-12 items-start mb-20">
              {/* Animated SVG logo showcase */}
              <motion.div
                className="w-full lg:w-1/2 flex items-center justify-center py-12"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                style={{ background: "rgba(201,168,76,0.03)", border: "1px solid rgba(201,168,76,0.08)" }}
              >
                <AnimatedLogoShowcase />
              </motion.div>

              <div className="w-full lg:w-1/2">
                <p className="text-[10px] tracking-[0.4em] text-[#C9A84C]/60 uppercase mb-3">Tagline</p>
                <p className="font-display text-2xl md:text-3xl font-bold text-white mb-6 italic">
                  "Shaping Surface, Defining Space."
                </p>
                <p className="text-[#6B6355] font-light leading-relaxed mb-8">
                  The Tashkel GFRC logomark features three ascending architectural columns, unified by a sweeping arc — symbolizing construction, precision, and upward ambition. Every curve is intentional.
                </p>
                <div className="space-y-3">
                  {[
                    ["Symbol", "Three columns + arc sweep"],
                    ["Primary Font", "Cormorant Garamond / Display"],
                    ["Clearspace", "Equal to logo height × 0.25"],
                    ["Minimum Size", "32px digital · 12mm print"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-4 border-b border-[#252219] pb-3">
                      <span className="text-[10px] uppercase tracking-widest text-[#6B6355] w-28 flex-shrink-0">{k}</span>
                      <span className="text-sm text-[#F5EFE0]/80">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* All logo variations */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative overflow-hidden"
              style={{ borderRadius: 0 }}
            >
              <img
                src={getAssetUrl("brand-all-logos.png")}
                alt="All Logo Variations"
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between"
                style={{ background: "linear-gradient(to top, rgba(13,11,9,0.9) 0%, transparent 100%)" }}>
                <p className="text-white font-display text-xl font-bold">9 Logo Variations</p>
                <p className="text-[#C9A84C] text-xs tracking-widest uppercase">Dark · Light · Mono</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ──────────── 3. COLOR SYSTEM ──────────── */}
        <section className="py-32" style={{ background: "#13100d" }}>
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="mb-20">
              <motion.p
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                className="text-[10px] tracking-[0.5em] text-[#C9A84C]/70 uppercase mb-4"
              >
                02 · Color System
              </motion.p>
              <LetterByLetter
                text="A Palette Built on Permanence"
                className="font-display text-4xl md:text-6xl font-bold text-white block"
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-[#6B6355] mt-6 max-w-lg font-light leading-relaxed"
              >
                Inspired by ancient stone, golden heritage, and Damascus craft. Hover each color to reveal its values.
              </motion.p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {BRAND_COLORS.map((color, i) => (
                <ColorCard key={color.name} color={color} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ──────────── 4. TYPOGRAPHY ──────────── */}
        <section className="py-32 relative overflow-hidden" style={{ background: "#F5EFE0" }}>
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="mb-16">
              <motion.p
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                className="text-[10px] tracking-[0.5em] text-[#C9A84C] uppercase mb-4"
              >
                03 · Typography
              </motion.p>
              <LetterByLetter
                text="Words That Carry Weight"
                className="font-display text-4xl md:text-6xl font-bold block"
                delay={0.1}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Display font */}
              <motion.div
                initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <p className="text-[10px] tracking-[0.4em] text-[#6B6355] uppercase mb-6">Display · Cormorant Garamond</p>
                <div className="space-y-4 mb-8">
                  {[
                    { text: "Architecture", size: "text-6xl", weight: "font-bold" },
                    { text: "Precision", size: "text-4xl", weight: "font-semibold" },
                    { text: "Craftsmanship", size: "text-2xl", weight: "font-medium" },
                    { text: "Detail", size: "text-xl", weight: "font-light italic" },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.6 }}
                      className={`font-display ${item.size} ${item.weight} text-[#13100d] leading-none`}
                    >
                      {item.text}
                    </motion.div>
                  ))}
                </div>
                <div className="border-t border-[#13100d]/10 pt-4">
                  <p className="text-xs text-[#6B6355]">Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm</p>
                  <p className="text-xs text-[#6B6355]">Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz</p>
                </div>
              </motion.div>

              {/* Body font */}
              <motion.div
                initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <p className="text-[10px] tracking-[0.4em] text-[#6B6355] uppercase mb-6">Body · Montserrat / Sans-Serif</p>
                <div className="space-y-6 mb-8">
                  {[
                    { label: "Regular 400", text: "Glass Fiber Reinforced Concrete brings together structural strength and artistic form.", weight: "font-normal" },
                    { label: "Medium 500", text: "Precision molds, site delivery, expert installation across Damascus.", weight: "font-medium" },
                    { label: "SemiBold 600", text: "20+ Projects · 12+ Years · 100% Custom", weight: "font-semibold" },
                  ].map((item, i) => (
                    <div key={i}>
                      <p className="text-[9px] tracking-widest text-[#C9A84C] uppercase mb-1">{item.label}</p>
                      <p className={`text-sm text-[#252219] leading-relaxed font-sans ${item.weight}`}>{item.text}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#13100d]/10 pt-4">
                  <p className="text-xs text-[#6B6355] font-sans">0 1 2 3 4 5 6 7 8 9</p>
                  <p className="text-xs text-[#6B6355] font-sans mt-1">! @ # $ % ^ & * ( ) _ + - = { } | [ ] \</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ──────────── 5. REAL-WORLD MOCKUPS — Horizontal Scroll ──────────── */}
        <section className="py-32 overflow-hidden" style={{ background: "#0d0b09" }}>
          <div className="max-w-6xl mx-auto px-6 lg:px-8 mb-16">
            <motion.p
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="text-[10px] tracking-[0.5em] text-[#C9A84C]/70 uppercase mb-4"
            >
              04 · Brand In The World
            </motion.p>
            <LetterByLetter
              text="Identity Worn With Pride"
              className="font-display text-4xl md:text-6xl font-bold text-white block mb-6"
            />
            <p className="text-[#6B6355] font-light max-w-lg">
              From construction sites in Damascus to architectural offices — the Tashkel brand speaks with authority at every touchpoint.
            </p>
          </div>

          {/* Horizontal scroll strip */}
          <div ref={logoHscrollRef} className="flex gap-5 overflow-x-auto pb-6 px-6 lg:px-8 scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            {MOCKUPS.map((item, i) => (
              <MockupCard key={i} item={item} index={i} />
            ))}
          </div>

          <div className="flex justify-center mt-8">
            <div className="flex gap-2">
              {MOCKUPS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (logoHscrollRef.current) {
                      logoHscrollRef.current.scrollTo({ left: i * 360, behavior: "smooth" });
                    }
                  }}
                  className="w-2 h-2 bg-[#6B6355] hover:bg-[#C9A84C] transition-colors"
                />
              ))}
            </div>
          </div>
        </section>

        {/* ──────────── 6. BRAND PATTERNS / GFRC TEXTURES ──────────── */}
        <section className="py-32 relative overflow-hidden" style={{ background: "#252219" }}>
          <motion.div
            className="absolute inset-0 opacity-20 pointer-events-none"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          >
            <img src={getAssetUrl("carved-panel.png")} alt="" className="w-full h-full object-cover" style={{ filter: "blur(3px)" }} />
          </motion.div>
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 30%, rgba(37,34,25,0.95) 100%)" }} />

          <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="mb-16">
              <motion.p
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                className="text-[10px] tracking-[0.5em] text-[#C9A84C]/70 uppercase mb-4"
              >
                05 · Brand Patterns
              </motion.p>
              <LetterByLetter
                text="Texture Is Our Language"
                className="font-display text-4xl md:text-6xl font-bold text-white block"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { src: "carved-panel.png", title: "Arabesque Relief", desc: "Deep carved patterns echoing Islamic geometric heritage" },
                { src: "cornice-panel.png", title: "Classical Cornice", desc: "Precision-cast moldings for elegant architectural transitions" },
                { src: "facade-project.jpeg", title: "Facade Application", desc: "GFRC elements integrated into full building elevations" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.7 }}
                  className="relative overflow-hidden group"
                  style={{ height: 280, background: "#13100d" }}
                >
                  <motion.img
                    src={getAssetUrl(item.src)}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.8 }}
                    style={{ filter: "brightness(0.6) saturate(0.5)" }}
                  />
                  <div className="absolute inset-0 flex flex-col justify-end p-6"
                    style={{ background: "linear-gradient(to top, rgba(13,16,13,0.9) 0%, transparent 60%)" }}>
                    <p className="font-display text-lg font-bold text-white mb-1">{item.title}</p>
                    <p className="text-[#6B6355] text-xs leading-relaxed">{item.desc}</p>
                  </div>
                  <motion.div
                    className="absolute top-4 right-4 text-[9px] tracking-widest uppercase text-[#C9A84C]/70"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    GFRC Texture
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ──────────── 7. IMPACT ENDING ──────────── */}
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: "#13100d" }}>
          {/* Animated ambient background */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "center" }}
          >
            <svg className="w-full h-full" viewBox="0 0 100 100">
              {[...Array(8)].map((_, i) => (
                <circle
                  key={i}
                  cx="50" cy="50" r={20 + i * 8}
                  fill="none"
                  stroke="hsl(44 54% 44%)"
                  strokeWidth="0.15"
                  opacity={0.08 - i * 0.008}
                />
              ))}
            </svg>
          </motion.div>
          {/* Central glow */}
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle 400px at 50% 50%, hsl(44 54% 44% / 0.10) 0%, transparent 70%)" }} />

          <div className="relative z-10 text-center px-6 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="w-24 h-px mx-auto mb-12"
              style={{ background: "linear-gradient(to right, transparent, #C9A84C, transparent)" }}
            />

            <LetterByLetter
              text="Design That"
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white block mb-2"
            />
            <LetterByLetter
              text="Defines Identity"
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold italic block mb-10"
              delay={0.4}
            />

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              style={{ color: "#C9A84C" }}
              className="font-display text-5xl md:text-7xl lg:text-8xl"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 }}
              className="text-[#6B6355] text-base font-light max-w-lg mx-auto mb-12 leading-relaxed"
            >
              Alkiswah, Rural Damascus · Since 2012 · Shaping surfaces across Syria.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0 0 40px hsl(44 54% 44% / 0.4)" }}
                whileTap={{ scale: 0.96 }}
                onClick={onClose}
                className="inline-flex items-center gap-2 px-10 py-4 text-xs tracking-[0.25em] font-semibold uppercase transition-all"
                style={{ background: "linear-gradient(135deg, #C9A84C, #b8943a)", color: "#13100d" }}
              >
                Explore Our Work
                <ChevronRight size={14} />
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.04, borderColor: "#C9A84C" }}
                whileTap={{ scale: 0.96 }}
                href="https://wa.me/963933295100"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#6B6355]/50 text-[#6B6355] px-10 py-4 text-xs tracking-[0.25em] font-semibold uppercase hover:text-[#C9A84C] transition-all"
              >
                Get In Touch
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.3 }}
              className="mt-16"
            >
              <img src={getAssetUrl("logo.png")} alt="Tashkel GFRC" className="h-12 w-auto mx-auto opacity-20" />
            </motion.div>
          </div>
        </section>

      </div>
    </motion.div>
  );
}
