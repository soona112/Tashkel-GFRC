import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: 5 + ((i * 37) % 90),
  y: 5 + ((i * 61) % 90),
  size: 1 + (i % 3),
  duration: 7 + (i % 6),
  delay: (i * 0.4) % 5,
}));

// Animated Islamic-inspired geometric path segments
const GEO_PATHS = [
  "M 640 300 L 740 400 L 640 500 L 540 400 Z",          // center diamond
  "M 640 240 L 760 340 L 760 460 L 640 560 L 520 460 L 520 340 Z", // hexagon
  "M 640 180 L 800 300 L 800 500 L 640 620 L 480 500 L 480 300 Z", // outer hex
  "M 640 120 L 820 260 L 860 500 L 720 640 L 560 640 L 420 500 L 460 260 Z",
];

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [phase, setPhase] = useState(0); // 0=lines, 1=logo, 2=text
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  const rawY = useTransform(scrollY, [0, 900], [0, 160]);
  const rawOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const bgY = useTransform(scrollY, [0, 900], [0, 80]);
  const y1 = useSpring(rawY, { stiffness: 70, damping: 20 });
  const opacity = useSpring(rawOpacity, { stiffness: 70, damping: 20 });

  const springX = useSpring(0, { stiffness: 35, damping: 18 });
  const springY = useSpring(0, { stiffness: 35, damping: 18 });

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1600);
    const t2 = setTimeout(() => setPhase(2), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 38;
      const ny = (e.clientY / window.innerHeight - 0.5) * 38;
      setMousePosition({ x: nx, y: ny });
      springX.set(nx * 0.45);
      springY.set(ny * 0.45);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [springX, springY]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Real background: facade project photo with dark overlay */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        <img
          src={getAssetUrl("facade-project.jpeg")}
          alt="Tashkel GFRC architectural facade"
          className="w-full h-full object-cover scale-110"
          style={{ filter: "brightness(0.35) saturate(0.5)" }}
        />
      </motion.div>

      {/* Warm bronze gradient overlay on top of photo */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: "linear-gradient(160deg, rgba(13,11,9,0.92) 0%, rgba(30,20,8,0.78) 40%, rgba(13,11,9,0.95) 100%)",
        }}
      />

      {/* Vignette edges */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 70% at 50% 45%, transparent 40%, rgba(13,11,9,0.75) 100%)",
        }}
      />

      {/* Central bronze glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 3, ease: "easeOut", delay: 0.5 }}
        className="absolute z-[3] pointer-events-none"
        style={{
          top: "30%", left: "50%", transform: "translate(-50%,-50%)",
          width: 600, height: 600,
          background: "radial-gradient(circle, hsl(44 54% 44% / 0.14) 0%, transparent 65%)",
        }}
      />

      {/* Animated geometric drafting lines */}
      <div className="absolute inset-0 z-[4] pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
          {/* Horizontal rule lines */}
          {[180, 360, 540].map((y, i) => (
            <motion.line
              key={`h${i}`}
              x1={-100} y1={y} x2={1400} y2={y}
              stroke="hsl(44 54% 50%)"
              strokeWidth="0.4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.12 }}
              transition={{ duration: 2.5, delay: i * 0.3, ease: "easeInOut" }}
            />
          ))}
          {/* Vertical rule lines */}
          {[320, 640, 960].map((x, i) => (
            <motion.line
              key={`v${i}`}
              x1={x} y1={-50} x2={x} y2={820}
              stroke="hsl(44 54% 50%)"
              strokeWidth="0.4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.12 }}
              transition={{ duration: 2.5, delay: 0.2 + i * 0.3, ease: "easeInOut" }}
            />
          ))}
          {/* Islamic geometric shapes — draw from center out */}
          {GEO_PATHS.map((d, i) => (
            <motion.path
              key={`geo${i}`}
              d={d}
              stroke="hsl(44 54% 54%)"
              strokeWidth={0.5 - i * 0.08}
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.18 - i * 0.04 }}
              transition={{ duration: 2.8, delay: 0.4 + i * 0.35, ease: "easeInOut" }}
            />
          ))}
          {/* Rotating large arc */}
          <motion.path
            d="M 640 50 A 360 360 0 0 1 1000 360 A 360 360 0 0 1 640 670 A 360 360 0 0 1 280 360 A 360 360 0 0 1 640 50 Z"
            stroke="hsl(44 54% 54%)"
            strokeWidth="0.35"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.09 }}
            transition={{ duration: 4, delay: 1.2, ease: "easeInOut" }}
          />
        </svg>
      </div>

      {/* Floating bronze dust particles */}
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
              background: "hsl(44 54% 60%)",
            }}
            animate={{ y: [0, -35, 0], opacity: [0, 0.5, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Corner bracket accents */}
      {[
        "top-16 left-8 border-l border-t",
        "top-16 right-8 border-r border-t",
        "bottom-28 left-8 border-l border-b",
        "bottom-28 right-8 border-r border-b",
      ].map((cls, i) => (
        <motion.div
          key={i}
          className={`absolute w-16 h-16 ${cls} border-primary/25 z-[5] pointer-events-none`}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 2.4 + i * 0.12 }}
        />
      ))}

      {/* Slim horizontal gold line across mid */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 1.5, ease: "easeOut" }}
        className="absolute z-[5] pointer-events-none"
        style={{
          top: "48%", left: 0, right: 0, height: 1,
          background: "linear-gradient(to right, transparent 0%, hsl(44 54% 50% / 0.3) 30%, hsl(44 54% 50% / 0.3) 70%, transparent 100%)",
          transformOrigin: "center",
        }}
      />

      {/* ── MAIN CONTENT ── */}
      <motion.div
        style={{ y: y1, opacity }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-16"
      >
        {/* Logo with parallax + glow */}
        <motion.div
          style={{ x: springX, y: springY }}
          className="mb-8 relative"
        >
          <AnimatePresence>
            {phase >= 1 && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 -m-10 rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, hsl(44 54% 44% / 0.22) 0%, transparent 70%)" }}
              />
            )}
          </AnimatePresence>
          <motion.img
            initial={{ scale: 0.5, opacity: 0, filter: "blur(20px)" }}
            animate={{ scale: 1, opacity: phase >= 1 ? 1 : 0, filter: "blur(0px)" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            src={getAssetUrl("logo.png")}
            alt="Tashkel GFRC"
            className="w-40 md:w-56 h-auto drop-shadow-2xl relative z-10"
            style={{ filter: "drop-shadow(0 0 24px hsl(44 54% 44% / 0.5))" }}
          />
        </motion.div>

        {/* Divider rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: phase >= 2 ? 1 : 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-32 h-px mb-8"
          style={{ background: "linear-gradient(to right, transparent, hsl(44 54% 54%), transparent)" }}
        />

        {/* Headline */}
        <AnimatePresence>
          {phase >= 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="max-w-5xl"
            >
              <div className="overflow-hidden mb-1">
                <motion.h1
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-6xl md:text-8xl lg:text-[8rem] font-bold tracking-tight text-foreground leading-none"
                >
                  Tashkel
                </motion.h1>
              </div>
              <div className="overflow-hidden mb-6">
                <motion.h1
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
                  className="font-display text-6xl md:text-8xl lg:text-[8rem] font-bold tracking-tight text-primary italic leading-none"
                  style={{ textShadow: "0 0 60px hsl(44 54% 54% / 0.35)" }}
                >
                  GFRC
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="font-sans text-xs md:text-sm tracking-[0.4em] uppercase text-primary/80 mb-6"
              >
                Architectural Innovation in Concrete
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="font-sans text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-12 font-light leading-relaxed"
              >
                Precision-crafted architectural elements from the heart of Damascus.
                From ornate Islamic panels to sweeping cornices — built to endure.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.65 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <motion.a
                  whileHover={{ scale: 1.04, boxShadow: "0 0 40px hsl(44 54% 44% / 0.4)" }}
                  whileTap={{ scale: 0.96 }}
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/90 to-primary px-10 py-4 text-primary-foreground font-semibold tracking-[0.2em] uppercase text-xs transition-all duration-300"
                >
                  Explore Our Work
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.04, borderColor: "hsl(44 54% 54%)", color: "hsl(44 54% 54%)" }}
                  whileTap={{ scale: 0.96 }}
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 border border-primary/30 px-10 py-4 text-muted-foreground font-semibold tracking-[0.2em] uppercase text-xs transition-all duration-300"
                >
                  Start a Project
                </motion.a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: phase >= 2 ? 1 : 0 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground z-10"
      >
        <span className="text-[10px] uppercase tracking-[0.35em] font-sans">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-primary" />
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 z-[6] pointer-events-none"
        style={{ background: "linear-gradient(to top, hsl(30 18% 4%) 0%, transparent 100%)" }}
      />
    </section>
  );
}
