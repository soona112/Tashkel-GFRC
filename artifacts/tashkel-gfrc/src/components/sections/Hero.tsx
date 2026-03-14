import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 4,
}));

const ARCH_LINES = [
  { d: "M -50 200 L 1500 200", delay: 0.2 },
  { d: "M -50 600 L 1500 600", delay: 0.5 },
  { d: "M 200 -50 L 200 1100", delay: 0.3 },
  { d: "M 900 -50 L 900 1100", delay: 0.6 },
  { d: "M 1200 -50 L 1200 1100", delay: 0.8 },
];

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const rawY = useTransform(scrollY, [0, 900], [0, 180]);
  const rawOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const y1 = useSpring(rawY, { stiffness: 80, damping: 20 });
  const opacity = useSpring(rawOpacity, { stiffness: 80, damping: 20 });

  const springX = useSpring(mousePosition.x * 0.4, { stiffness: 40, damping: 18 });
  const springY = useSpring(mousePosition.y * 0.4, { stiffness: 40, damping: 18 });

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      setMousePosition({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, hsl(var(--primary) / 0.07) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary) / 0.07) 1px, transparent 1px)`,
          backgroundSize: "5rem 5rem",
        }}
      />

      {/* Radial glow center */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 45%, hsl(var(--primary) / 0.10) 0%, transparent 70%)",
        }}
      />

      {/* Animated architectural drafting lines */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          {ARCH_LINES.map((line, i) => (
            <motion.path
              key={i}
              d={line.d}
              stroke="hsl(var(--primary))"
              strokeWidth="0.6"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.15 }}
              transition={{ duration: 3, ease: "easeInOut", delay: line.delay }}
            />
          ))}
          {/* Architectural arc */}
          <motion.path
            d="M 550 750 Q 640 350 730 750"
            stroke="hsl(var(--primary))"
            strokeWidth="0.6"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.25 }}
            transition={{ duration: 3.5, ease: "easeInOut", delay: 1 }}
          />
          {/* Large circle behind logo */}
          <motion.circle
            cx="640" cy="400" r="200"
            stroke="hsl(var(--primary))"
            strokeWidth="0.5"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.12 }}
            transition={{ duration: 4, ease: "easeInOut", delay: 0.8 }}
          />
          {/* Inner diamond */}
          <motion.path
            d="M 640 200 L 840 400 L 640 600 L 440 400 Z"
            stroke="hsl(var(--primary))"
            strokeWidth="0.4"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.08 }}
            transition={{ duration: 4.5, ease: "easeInOut", delay: 1.5 }}
          />
        </svg>
      </div>

      {/* Floating dust particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary pointer-events-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: 0,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0, 0.35, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Corner accent lines */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute top-20 left-10 w-24 h-24 border-l border-t border-primary/20 pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute top-20 right-10 w-24 h-24 border-r border-t border-primary/20 pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-32 left-10 w-24 h-24 border-l border-b border-primary/20 pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
        className="absolute bottom-32 right-10 w-24 h-24 border-r border-b border-primary/20 pointer-events-none"
      />

      {/* Main Content with scroll parallax */}
      <motion.div
        style={{ y: y1, opacity }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 mt-16"
      >
        {/* Logo with mouse parallax */}
        <motion.div
          style={{ x: springX, y: springY }}
          className="mb-10 relative"
        >
          {/* Glow ring behind logo */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 0.6, ease: "easeOut" }}
            className="absolute inset-0 -m-8 rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(var(--primary) / 0.18) 0%, transparent 70%)",
            }}
          />
          <motion.img
            initial={{ scale: 0.7, opacity: 0, filter: "blur(16px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            src={getAssetUrl("logo.png")}
            alt="Tashkel GFRC Logo"
            className="w-44 md:w-60 h-auto drop-shadow-2xl relative z-10"
          />
        </motion.div>

        {/* Bronze rule line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.0, ease: "easeOut" }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-8"
        />

        {/* Headline — staggered letter entrance */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-display text-6xl md:text-8xl lg:text-[7rem] font-bold tracking-tight text-foreground leading-none mb-2">
              Tashkel
            </h1>
          </motion.div>
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-display text-6xl md:text-8xl lg:text-[7rem] font-bold tracking-tight text-primary italic leading-none mb-6">
              GFRC
            </h1>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent mb-6"
          />

          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.6, ease: "easeOut" }}
            className="font-sans text-xs md:text-sm font-medium tracking-[0.45em] uppercase text-primary/90 mb-7"
          >
            Architectural Innovation in Concrete
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.85, ease: "easeOut" }}
            className="font-sans text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          >
            Crafting extraordinary architectural elements with precision and artistry.
            Transforming visionary concepts into enduring concrete reality.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 2.1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.04, boxShadow: "0 0 36px rgba(201,168,76,0.35)" }}
              whileTap={{ scale: 0.96 }}
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary/90 to-primary px-10 py-4 text-primary-foreground font-semibold tracking-[0.2em] uppercase text-sm transition-shadow duration-300"
            >
              Explore Our Work
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center gap-2 border border-primary/40 hover:border-primary px-10 py-4 text-muted-foreground hover:text-primary font-semibold tracking-[0.2em] uppercase text-sm transition-all duration-300"
            >
              Start a Project
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-[10px] uppercase tracking-[0.35em] font-sans">Scroll</span>
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-primary" />
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent z-0" />
    </section>
  );
}
