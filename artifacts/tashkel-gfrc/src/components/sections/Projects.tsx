import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, MapPin, Calendar, Layers } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";

const projects = [
  {
    id: 1,
    title: "Damascus University Mosque",
    category: "Full Facade & Cornices",
    image: "facade-project.jpeg",
    layout: "hero",
    location: "Mezzah, Damascus, Syria",
    year: "2024",
    materials: "GFRC Cladding, Cornices",
    description: "A complete architectural transformation featuring custom white GFRC arched windows and extensive decorative cornices — blending classic Syrian architectural heritage with modern fabrication precision.",
  },
  {
    id: 2,
    title: "Arabesque Panel Collection",
    category: "Islamic Ornamental",
    image: "carved-panel.png",
    layout: "portrait",
    location: "Mezzah, Damascus, Syria",
    year: "2024",
    materials: "Cream GFRC",
    description: "Intricately cast GFRC panels featuring deep arabesque and floral scroll patterns rooted in the Islamic artistic tradition. Each panel is a unique work of architectural sculpture.",
  },
  {
    id: 3,
    title: "Classic Cornice Series",
    category: "Architectural Moldings",
    image: "cornice-panel.png",
    layout: "landscape",
    location: "Mezzah, Damascus, Syria",
    year: "2025",
    materials: "White GFRC",
    description: "Precision-cast architectural cornices providing elegant transitions between structural planes. Lightweight yet visually massive — reducing structural load without sacrificing grandeur.",
  },
  {
    id: 4,
    title: "On-Site Installation",
    category: "Expert Craftsmanship",
    image: "project-install.jpeg",
    layout: "landscape",
    location: "Mezzah, Damascus, Syria",
    year: "2023",
    materials: "Structural GFRC",
    description: "Large-scale on-site installation of GFRC cornices on a residential facade. Our specialized installation team ensures precise alignment and a seamless finish at every elevation.",
  },
  {
    id: 5,
    title: "Ornamental Facade Program",
    category: "Sacred & Heritage",
    image: "carved-panel.png",
    layout: "wide",
    location: "Mezzah, Damascus, Syria",
    year: "2024",
    materials: "Custom GFRC",
    description: "A landmark project blending ancient Syrian architectural motifs with advanced GFRC composite technology — creating lasting ornamental elements that honor heritage while meeting modern building standards.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

type Project = typeof projects[0];

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  const isPortrait = project.layout === "portrait";
  const isHero = project.layout === "hero";
  const isWide = project.layout === "wide";
  const { t } = useLanguage();

  return (
    <motion.div
      variants={cardVariants}
      className={`relative group overflow-hidden cursor-pointer bg-card border border-border/30 hover:border-primary/40 transition-colors duration-500
        ${isHero ? "md:col-span-8 row-span-2" : ""}
        ${isPortrait ? "md:col-span-4 row-span-2" : ""}
        ${isWide ? "md:col-span-12 row-span-1" : ""}
        ${!isHero && !isPortrait && !isWide ? "md:col-span-6 row-span-1" : ""}
      `}
      onClick={onClick}
      whileHover="hover"
    >
      {/* Image */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        variants={{ hover: { scale: 1.05 }, initial: { scale: 1 } }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <img
          src={getAssetUrl(project.image)}
          alt={project.title}
          className={`w-full h-full transition-transform duration-700
            ${isPortrait ? "object-contain bg-secondary/30 p-6" : ""}
            ${project.image.endsWith(".png") && !isPortrait ? "object-contain bg-secondary/30 p-10" : ""}
            ${project.image.endsWith(".jpeg") ? "object-cover" : ""}
          `}
        />
      </motion.div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-500 z-10" />

      {/* Bronze shimmer on hover */}
      <motion.div
        variants={{ hover: { opacity: 1 }, initial: { opacity: 0 } }}
        transition={{ duration: 0.5 }}
        className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent z-20 mix-blend-overlay"
      />

      {/* Top category tag */}
      <div className="absolute top-5 left-5 z-30">
        <motion.span
          variants={{ hover: { y: 0, opacity: 1 }, initial: { y: -8, opacity: 0.7 } }}
          transition={{ duration: 0.3 }}
          className="text-[10px] tracking-[0.3em] uppercase text-primary bg-background/60 backdrop-blur-sm px-3 py-1 font-semibold"
        >
          {project.category}
        </motion.span>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 z-30">
        <motion.h4
          variants={{ hover: { y: -4 }, initial: { y: 0 } }}
          transition={{ duration: 0.4 }}
          className="font-display text-2xl md:text-3xl font-bold text-foreground mb-1"
        >
          {project.title}
        </motion.h4>

        <div className="flex items-center gap-1 text-muted-foreground text-xs mb-4">
          <MapPin size={11} className="text-primary/70" />
          <span className="tracking-wide">{project.location}</span>
        </div>

        <motion.div
          variants={{ hover: { opacity: 1, y: 0 }, initial: { opacity: 0, y: 8 } }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="flex items-center gap-2 text-primary text-xs tracking-widest uppercase font-semibold"
        >
          <span>{t.projects.view}</span>
          <ArrowRight size={14} />
        </motion.div>
      </div>

      {/* Bronze corner accent */}
      <motion.div
        variants={{ hover: { opacity: 1, scale: 1 }, initial: { opacity: 0, scale: 0.8 } }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-primary/60 z-30"
      />
    </motion.div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-32 bg-card relative">
      {/* Subtle noise texture */}
      <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="font-sans text-xs tracking-[0.35em] text-primary uppercase mb-4">Portfolio</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h3 className="font-display text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Architectural<br />
              <span className="text-primary italic">Masterpieces</span>
            </h3>
            <p className="text-muted-foreground max-w-sm font-light leading-relaxed text-sm">
              Every project begins with a vision. We bring it to life through the precision of Glass Fiber Reinforced Concrete.
            </p>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="mt-8 h-px bg-gradient-to-r from-primary/60 via-primary/20 to-transparent origin-left"
          />
        </motion.div>

        {/* Staggered Masonry Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5"
          style={{ gridAutoRows: "280px" }}
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-background/95 backdrop-blur-2xl"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.93, opacity: 0, y: 30 }}
              transition={{ duration: 0.45, type: "spring", bounce: 0.2 }}
              className="bg-card w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row border border-border/40 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-50 w-9 h-9 flex items-center justify-center bg-background/60 hover:bg-primary text-muted-foreground hover:text-primary-foreground backdrop-blur-sm transition-colors"
              >
                <X size={18} />
              </button>

              {/* Image panel */}
              <div className="w-full md:w-[55%] bg-secondary/20 flex items-center justify-center p-8 min-h-[260px]">
                <img
                  src={getAssetUrl(selectedProject.image)}
                  alt={selectedProject.title}
                  className={`max-h-[65vh] w-auto ${selectedProject.image.endsWith(".jpeg") ? "object-cover w-full h-full" : "object-contain drop-shadow-2xl"}`}
                />
              </div>

              {/* Info panel */}
              <div className="w-full md:w-[45%] p-8 md:p-12 flex flex-col justify-center">
                <span className="text-[10px] tracking-[0.35em] text-primary uppercase font-semibold mb-3">
                  {selectedProject.category}
                </span>
                <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                  {selectedProject.title}
                </h3>

                {/* Meta */}
                <div className="space-y-3 mb-8">
                  {[
                    { icon: <MapPin size={14} />, label: "Location", value: selectedProject.location },
                    { icon: <Calendar size={14} />, label: "Year", value: selectedProject.year },
                    { icon: <Layers size={14} />, label: "Materials", value: selectedProject.materials },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3 pb-3 border-b border-border/40">
                      <span className="text-primary mt-0.5 flex-shrink-0">{item.icon}</span>
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground block mb-0.5">{item.label}</span>
                        <span className="text-foreground text-sm font-medium">{item.value}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-muted-foreground font-sans leading-relaxed text-sm mb-10">
                  {selectedProject.description}
                </p>

                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 border border-primary text-primary px-7 py-3 text-xs tracking-[0.25em] font-semibold uppercase hover:bg-primary hover:text-primary-foreground transition-colors duration-300 self-start"
                >
                  Request Similar <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
