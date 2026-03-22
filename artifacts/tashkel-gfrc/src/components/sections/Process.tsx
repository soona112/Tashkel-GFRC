import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { getAssetUrl } from "@/lib/utils";

const steps = [
  {
    number: "01",
    title: "Consultation & Design",
    description:
      "We meet to understand your vision, take precise measurements, and produce detailed technical drawings tailored to your architectural requirements.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" stroke="currentColor" strokeWidth="1.2">
        <circle cx="20" cy="20" r="16" strokeDasharray="2 3" />
        <line x1="20" y1="4" x2="20" y2="36" />
        <line x1="4" y1="20" x2="36" y2="20" />
        <circle cx="20" cy="20" r="3" fill="currentColor" stroke="none" />
        <line x1="20" y1="20" x2="30" y2="10" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Mold Fabrication",
    description:
      "Custom molds are engineered in our workshop to exact specifications — the foundation of every precisely shaped and dimensionally accurate GFRC piece.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" stroke="currentColor" strokeWidth="1.2">
        <rect x="6" y="14" width="28" height="18" rx="1" />
        <path d="M6 14 L14 6 L34 6 L34 14" />
        <line x1="14" y1="6" x2="14" y2="14" />
        <path d="M12 22 Q20 18 28 22" strokeWidth="1" />
        <path d="M12 28 Q20 24 28 28" strokeWidth="1" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "GFRC Casting",
    description:
      "Glass fiber and concrete are precisely combined, cast into the molds, and cured under controlled conditions — producing lightweight yet extraordinarily durable elements.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" stroke="currentColor" strokeWidth="1.2">
        <path d="M10 10 L30 10 L26 30 L14 30 Z" />
        <path d="M15 10 Q20 4 25 10" />
        <line x1="14" y1="18" x2="26" y2="18" strokeWidth="0.8" />
        <line x1="13" y1="24" x2="27" y2="24" strokeWidth="0.8" />
        <circle cx="20" cy="35" r="2.5" />
        <line x1="20" y1="30" x2="20" y2="32.5" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "On-Site Installation",
    description:
      "Our specialist team delivers and installs every element on-site — perfectly fitted, precisely aligned, and built to last for generations.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" stroke="currentColor" strokeWidth="1.2">
        <rect x="8" y="24" width="24" height="10" />
        <rect x="14" y="16" width="12" height="8" />
        <line x1="20" y1="6" x2="20" y2="16" />
        <line x1="14" y1="10" x2="26" y2="10" strokeWidth="1.5" />
        <line x1="5" y1="34" x2="35" y2="34" strokeWidth="2" />
        <line x1="12" y1="24" x2="12" y2="34" />
        <line x1="28" y1="24" x2="28" y2="34" />
      </svg>
    ),
  },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({ target: parallaxRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden" style={{ background: "#0d0b09" }}>
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, hsl(44 54% 54% / 0.25), transparent)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-6 h-px bg-primary/60" />
            <p className="font-sans text-[10px] tracking-[0.5em] text-primary uppercase font-semibold">
              Our Process
            </p>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.95]">
              How We <span className="text-primary italic">Work</span>
            </h2>
            <p className="text-white/35 text-sm font-sans font-light max-w-xs md:text-right leading-relaxed">
              From first conversation to final installation — a seamless process built on precision and craft.
            </p>
          </div>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-[52px] left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-px bg-white/[0.06] z-0" />
          <motion.div
            ref={lineRef}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.6, delay: 0.4, ease: "easeInOut" }}
            className="hidden md:block absolute top-[52px] left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-px z-0 origin-left"
            style={{ background: "linear-gradient(to right, hsl(44 54% 54% / 0.6), hsl(44 54% 54% / 0.2))" }}
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.15 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-start md:items-center md:text-center relative z-10"
              >
                {/* Icon circle */}
                <div
                  className="w-[104px] h-[104px] rounded-full flex items-center justify-center mb-8 relative flex-shrink-0"
                  style={{
                    background: "radial-gradient(circle at 35% 35%, rgba(201,168,76,0.08) 0%, rgba(13,11,9,0.9) 80%)",
                    border: "1px solid hsl(44 54% 54% / 0.2)",
                  }}
                >
                  {/* Number badge */}
                  <span
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center font-mono text-[9px] font-bold"
                    style={{ background: "hsl(44 54% 44%)", color: "#0d0b09" }}
                  >
                    {step.number}
                  </span>

                  {/* Pulsing ring on hover */}
                  <div className="text-primary/70">{step.icon}</div>
                </div>

                {/* Content */}
                <div className="md:px-2">
                  <h3 className="font-display text-xl font-bold text-white mb-3 leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-white/40 text-sm font-sans font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Mobile connector arrow */}
                {i < steps.length - 1 && (
                  <div className="md:hidden mt-8 w-px h-8 self-center" style={{ background: "linear-gradient(to bottom, hsl(44 54% 54% / 0.4), transparent)" }} />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Parallax Image Strip ── */}
        <div
          ref={parallaxRef}
          className="mt-24 relative overflow-hidden"
          style={{ height: "clamp(280px, 42vh, 520px)" }}
        >
          {/* Parallax photo */}
          <motion.div
            style={{ y: bgY, top: "-15%", bottom: "-15%", position: "absolute", left: 0, right: 0 }}
          >
            <img
              src={getAssetUrl("mosque-install.jpeg")}
              alt="Tashkel GFRC on-site installation"
              className="w-full h-full object-cover"
              style={{ filter: "brightness(0.45) saturate(0.6)" }}
            />
          </motion.div>

          {/* Dark overlays */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, rgba(10,8,6,0.85) 0%, rgba(10,8,6,0.3) 50%, rgba(10,8,6,0.85) 100%)",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(10,8,6,0.7) 0%, transparent 30%, transparent 70%, rgba(10,8,6,0.7) 100%)",
            }}
          />

          {/* Centered quote overlay */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          >
            <div className="w-8 h-px bg-primary/60 mb-6" />
            <p className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
              Built to last{" "}
              <span className="text-primary italic">generations</span>
            </p>
            <p className="mt-4 text-white/40 text-sm font-sans font-light tracking-wide">
              Every panel we cast carries the weight of Syrian architectural heritage.
            </p>
            <div className="w-8 h-px bg-primary/60 mt-6" />
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <p className="text-white/30 text-sm font-sans">Ready to start your project?</p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="group inline-flex items-center gap-2 text-primary text-xs font-bold tracking-[0.25em] uppercase border-b border-primary/40 pb-0.5 hover:border-primary transition-colors duration-300"
          >
            Get in Touch
            <svg className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="2">
              <path d="M1 6h10M6 1l5 5-5 5" />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, hsl(44 54% 54% / 0.15), transparent)" }} />
    </section>
  );
}
