import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { X, ArrowRight, MapPin, Calendar, Layers, ArrowUpRight } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";

const projects = [
  {
    id: 1,
    title: "Mosque Exterior Facade",
    category: "Sacred Architecture",
    image: "mosque-facade.jpeg",
    location: "Damascus, Syria",
    year: "2024",
    materials: "GFRC Screens, Arched Panels, Colonnades",
    description:
      "A sweeping exterior transformation featuring custom GFRC Islamic latticework screens, pointed arched openings, and a full colonnade portico — recreating classical Syrian mosque architecture with modern fabrication precision.",
    span: "full",
  },
  {
    id: 2,
    title: "Damascus University Mosque",
    category: "Full Facade & Cornices",
    image: "facade-project.jpeg",
    location: "Mezzah, Damascus, Syria",
    year: "2024",
    materials: "GFRC Cladding, Cornices",
    description:
      "A complete architectural transformation featuring custom white GFRC arched windows and extensive decorative cornices — blending classic Syrian heritage with modern fabrication precision.",
    span: "half",
  },
  {
    id: 3,
    title: "Mosque Installation",
    category: "Expert Craftsmanship",
    image: "mosque-install.jpeg",
    location: "Damascus, Syria",
    year: "2024",
    materials: "GFRC Cladding, Arch Frames",
    description:
      "On-site installation of large-scale GFRC arched cladding panels and ornamental frames on a sacred heritage building. Our team works with precision and care to ensure perfect alignment at every elevation.",
    span: "half",
  },
  {
    id: 4,
    title: "Arabesque Panel Collection",
    category: "Islamic Ornamental",
    image: "carved-panel.png",
    location: "Mezzah, Damascus, Syria",
    year: "2024",
    materials: "Cream GFRC",
    description:
      "Intricately cast GFRC panels featuring deep arabesque and floral scroll patterns rooted in Islamic artistic tradition. Each panel is a unique architectural sculpture.",
    span: "third",
  },
  {
    id: 5,
    title: "Classic Cornice Series",
    category: "Architectural Moldings",
    image: "cornice-panel.png",
    location: "Mezzah, Damascus, Syria",
    year: "2025",
    materials: "White GFRC",
    description:
      "Precision-cast architectural cornices providing elegant transitions between structural planes. Lightweight yet visually massive — reducing structural load without sacrificing grandeur.",
    span: "third",
  },
  {
    id: 6,
    title: "On-Site Installation",
    category: "Expert Installation",
    image: "project-install.jpeg",
    location: "Mezzah, Damascus, Syria",
    year: "2023",
    materials: "Structural GFRC",
    description:
      "Large-scale on-site installation of GFRC cornices on a residential facade. Our installation team ensures precise alignment and a seamless finish at every elevation.",
    span: "third",
  },
];

type Project = (typeof projects)[0];

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const isPng = project.image.endsWith(".png");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      className="relative group overflow-hidden cursor-pointer h-full"
      style={{ background: isPng ? "#1a1714" : "#0d0b09" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {/* Number */}
      <div className="absolute top-5 left-5 z-30 pointer-events-none">
        <span className="font-mono text-[10px] tracking-[0.3em] text-white/30">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Category */}
      <div className="absolute top-5 right-5 z-30 pointer-events-none">
        <span className="text-[9px] tracking-[0.3em] uppercase text-primary/70 font-sans font-medium">
          {project.category}
        </span>
      </div>

      {/* Image */}
      <motion.div
        animate={{ scale: hovered ? 1.06 : 1 }}
        transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src={getAssetUrl(project.image)}
          alt={project.title}
          className={`w-full h-full ${
            isPng
              ? "object-contain p-8 opacity-85"
              : "object-cover"
          }`}
        />
      </motion.div>

      {/* Always-on bottom vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to top, rgba(10,8,6,0.92) 0%, rgba(10,8,6,0.4) 40%, transparent 70%)",
        }}
      />

      {/* Hover overlay */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 pointer-events-none z-20"
        style={{
          background:
            "linear-gradient(to top, rgba(10,8,6,0.97) 0%, rgba(10,8,6,0.6) 55%, rgba(201,168,76,0.04) 100%)",
        }}
      />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 z-30 p-6 md:p-7">
        {/* Title */}
        <motion.h4
          animate={{ y: hovered ? 0 : 4 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold text-white leading-tight mb-2"
          style={{ fontSize: project.span === "full" ? "clamp(1.6rem, 3vw, 2.8rem)" : "clamp(1.2rem, 2vw, 1.8rem)" }}
        >
          {project.title}
        </motion.h4>

        {/* Location — always visible */}
        <div className="flex items-center gap-1.5 text-white/40 text-[11px] font-sans mb-4">
          <MapPin size={10} className="text-primary/60" />
          <span>{project.location}</span>
          <span className="mx-1 opacity-40">·</span>
          <span>{project.year}</span>
        </div>

        {/* View CTA — slides up on hover */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2"
        >
          <div className="w-6 h-px bg-primary/60" />
          <span className="text-[10px] tracking-[0.3em] uppercase text-primary font-semibold font-sans">
            View Project
          </span>
          <ArrowUpRight size={13} className="text-primary" />
        </motion.div>
      </div>

      {/* Bronze corner bracket */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.7 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 right-0 w-10 h-10 z-30 pointer-events-none"
        style={{ borderBottom: "1.5px solid hsl(44 54% 54% / 0.8)", borderRight: "1.5px solid hsl(44 54% 54% / 0.8)" }}
      />
    </motion.div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const fullProject = projects.find((p) => p.span === "full")!;
  const halfProjects = projects.filter((p) => p.span === "half");
  const thirdProjects = projects.filter((p) => p.span === "third");

  return (
    <section id="projects" ref={sectionRef} className="pt-32 pb-0 bg-background relative overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-px bg-primary/60" />
              <p className="font-sans text-[10px] tracking-[0.5em] text-primary uppercase font-semibold">
                {t.projects?.label ?? "Portfolio"}
              </p>
            </div>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.95]">
              Our <span className="text-primary italic">Work</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-5xl font-bold text-primary/20 leading-none">06</span>
              <span className="text-white/30 text-xs tracking-widest uppercase font-sans">Projects</span>
            </div>
            <p className="text-white/40 text-sm font-sans font-light max-w-xs md:text-right leading-relaxed">
              Every project begins with a vision — brought to life through the precision of Glass Fiber Reinforced Concrete.
            </p>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.3, delay: 0.3, ease: "easeOut" }}
          className="mt-6 h-px origin-left"
          style={{ background: "linear-gradient(to right, hsl(44 54% 54% / 0.5), hsl(44 54% 54% / 0.1), transparent)" }}
        />
      </div>

      {/* ─── GRID ─── */}
      <div className="flex flex-col gap-[3px]">

        {/* ROW 1: Hero full-width */}
        <div style={{ height: "clamp(380px, 58vh, 680px)" }}>
          <ProjectCard
            project={fullProject}
            index={0}
            onClick={() => setSelected(fullProject)}
          />
        </div>

        {/* ROW 2: Two halves */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[3px]" style={{ height: "clamp(300px, 46vh, 520px)" }}>
          {halfProjects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i + 1} onClick={() => setSelected(p)} />
          ))}
        </div>

        {/* ROW 3: Three thirds */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[3px]" style={{ height: "clamp(260px, 38vh, 420px)" }}>
          {thirdProjects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i + 3} onClick={() => setSelected(p)} />
          ))}
        </div>
      </div>

      {/* ─── MODAL ─── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10"
            style={{ background: "rgba(10,8,6,0.96)", backdropFilter: "blur(24px)" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 24 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row relative"
              style={{ background: "#141210", border: "1px solid rgba(201,168,76,0.12)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-50 w-9 h-9 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={18} />
              </button>

              {/* Image */}
              <div
                className="w-full md:w-[55%] flex-shrink-0 relative overflow-hidden"
                style={{ minHeight: 240 }}
              >
                <img
                  src={getAssetUrl(selected.image)}
                  alt={selected.title}
                  className={`w-full h-full ${
                    selected.image.endsWith(".png")
                      ? "object-contain p-10 bg-[#0d0b09]"
                      : "object-cover"
                  }`}
                  style={{ maxHeight: "70vh" }}
                />
                {/* Gradient on image */}
                <div
                  className="absolute inset-0 pointer-events-none hidden md:block"
                  style={{ background: "linear-gradient(to right, transparent 60%, #141210 100%)" }}
                />
              </div>

              {/* Info */}
              <div className="w-full md:w-[45%] p-8 md:p-12 flex flex-col justify-center overflow-y-auto">
                <span className="text-[9px] tracking-[0.4em] text-primary uppercase font-semibold font-sans mb-3">
                  {selected.category}
                </span>
                <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">
                  {selected.title}
                </h3>

                <div className="space-y-0 mb-8">
                  {[
                    { icon: <MapPin size={13} />, label: "Location", value: selected.location },
                    { icon: <Calendar size={13} />, label: "Year", value: selected.year },
                    { icon: <Layers size={13} />, label: "Materials", value: selected.materials },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 py-3.5"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                    >
                      <span className="text-primary/70 mt-0.5 flex-shrink-0">{item.icon}</span>
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-white/30 block mb-0.5 font-sans">
                          {item.label}
                        </span>
                        <span className="text-white/80 text-sm font-medium">{item.value}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-white/40 font-sans leading-relaxed text-sm mb-10">
                  {selected.description}
                </p>

                <a
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="group inline-flex items-center gap-3 self-start"
                  style={{
                    background: "linear-gradient(135deg, hsl(44 54% 44%), hsl(44 60% 52%))",
                    color: "#13100d",
                    padding: "12px 28px",
                    fontSize: "10px",
                    fontWeight: "700",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                  }}
                >
                  Request Similar
                  <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
