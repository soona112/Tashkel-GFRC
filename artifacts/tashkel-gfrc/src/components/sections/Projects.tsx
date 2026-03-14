import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { getAssetUrl } from "@/lib/utils";

const projects = [
  {
    id: 1,
    title: "Al Riyadh Residential Complex",
    category: "Full Facade & Elements",
    image: "facade-project.jpeg",
    size: "large",
    location: "Riyadh, KSA",
    year: "2024",
    materials: "GFRC Cladding, Cornices",
    description: "A complete transformation of a high-end residential complex featuring custom white GFRC arched windows and extensive decorative cornices that blend modern functionality with classic architectural lines."
  },
  {
    id: 2,
    title: "Ornamental Panel Series",
    category: "Islamic Arabesque Pattern",
    image: "carved-panel.png",
    size: "tall",
    location: "Jeddah, KSA",
    year: "2023",
    materials: "Cream GFRC",
    description: "Intricately carved GFRC panels featuring deep geometric and arabesque patterns. These panels provide aesthetic beauty alongside solar shading for commercial lobbies."
  },
  {
    id: 3,
    title: "Premium Cornice Collection",
    category: "Classic Moldings",
    image: "cornice-panel.png",
    size: "medium",
    location: "Dubai, UAE",
    year: "2025",
    materials: "White GFRC",
    description: "Precision-cast architectural cornices providing elegant transitions between structural planes. Highly durable and lightweight, reducing structural load while maintaining visual mass."
  },
  {
    id: 4,
    title: "Commercial Facade Installation",
    category: "On-site Craftsmanship",
    image: "project-install.jpeg",
    size: "medium",
    location: "Doha, UAE",
    year: "2023",
    materials: "Structural GFRC",
    description: "Expert installation of heavy-duty GFRC cornices on a high-rise commercial facade. Demonstrating our capacity for large-scale, high-elevation precision fitting."
  },
  {
    id: 5,
    title: "Grand Mosque Elements",
    category: "Sacred Architecture",
    image: "carved-panel.png",
    size: "full",
    location: "Mecca, KSA",
    year: "2024",
    materials: "Custom GFRC",
    description: "Monumental architectural elements designed specifically for sacred spaces. Combining profound artistic heritage with advanced concrete composite technology to create lasting masterpieces."
  }
];

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="py-32 bg-card relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 text-center"
        >
          <h2 className="font-sans text-sm tracking-[0.3em] text-primary uppercase mb-4">Our Work</h2>
          <h3 className="font-display text-4xl md:text-6xl font-bold text-foreground">
            Architectural Masterpieces
          </h3>
        </motion.div>

        {/* Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px]">
          {projects.map((project, i) => {
            const gridClass = 
              project.size === "large" ? "md:col-span-8 row-span-2" :
              project.size === "tall" ? "md:col-span-4 row-span-2" :
              project.size === "full" ? "md:col-span-12 row-span-2" :
              "md:col-span-6 row-span-1";

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`${gridClass} relative group overflow-hidden cursor-pointer`}
                onClick={() => setSelectedProject(project)}
              >
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 z-10" />
                
                {/* Image */}
                <img 
                  src={getAssetUrl(project.image)} 
                  alt={project.title}
                  className={`w-full h-full ${project.size === "tall" || project.size === "medium" ? "object-contain bg-secondary/20 p-8" : "object-cover"} transition-transform duration-700 group-hover:scale-105`}
                />
                
                {/* Hover Shimmer overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 mix-blend-overlay" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-8 z-30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="font-sans text-xs tracking-widest text-primary font-semibold uppercase mb-2">
                    {project.category}
                  </p>
                  <h4 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {project.title}
                  </h4>
                  <div className="flex items-center gap-2 text-sm text-foreground/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <span>View Project</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-background/95 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
              className="bg-card w-full max-w-6xl max-h-full overflow-y-auto flex flex-col md:flex-row relative border border-border/50 shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-50 p-2 bg-background/50 hover:bg-primary text-foreground hover:text-primary-foreground rounded-full backdrop-blur-sm transition-colors"
              >
                <X size={24} />
              </button>

              <div className="w-full md:w-3/5 bg-secondary/20 flex items-center justify-center p-10 relative">
                <img 
                  src={getAssetUrl(selectedProject.image)} 
                  alt={selectedProject.title} 
                  className={`max-h-[70vh] w-auto ${selectedProject.size === "large" ? "object-cover h-full w-full" : "object-contain drop-shadow-2xl"}`}
                />
              </div>
              
              <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col justify-center">
                <p className="font-sans text-xs tracking-widest text-primary uppercase mb-3">
                  {selectedProject.category}
                </p>
                <h3 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
                  {selectedProject.title}
                </h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex border-b border-border/50 pb-3">
                    <span className="w-1/3 text-muted-foreground font-sans text-sm">Location</span>
                    <span className="w-2/3 text-foreground font-medium">{selectedProject.location}</span>
                  </div>
                  <div className="flex border-b border-border/50 pb-3">
                    <span className="w-1/3 text-muted-foreground font-sans text-sm">Year</span>
                    <span className="w-2/3 text-foreground font-medium">{selectedProject.year}</span>
                  </div>
                  <div className="flex border-b border-border/50 pb-3">
                    <span className="w-1/3 text-muted-foreground font-sans text-sm">Materials</span>
                    <span className="w-2/3 text-foreground font-medium">{selectedProject.materials}</span>
                  </div>
                </div>

                <p className="text-muted-foreground font-sans leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="mt-10">
                  <a href="#contact" onClick={() => setSelectedProject(null)} className="inline-flex items-center gap-2 border border-primary text-primary px-6 py-3 text-sm tracking-widest font-semibold uppercase hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
                    Request Similar <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
