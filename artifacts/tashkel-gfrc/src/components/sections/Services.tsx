import { motion } from "framer-motion";
import { Layers, Cuboid, Triangle, Hexagon, Component, Grip } from "lucide-react";

const services = [
  { icon: <Layers size={40} />, title: "GFRC Cladding Panels", desc: "Lightweight, highly durable exterior skin solutions with unbounded textural possibilities." },
  { icon: <Triangle size={40} />, title: "Cornices & Moldings", desc: "Crisp, precise architectural trim that reduces structural load while adding classical elegance." },
  { icon: <Component size={40} />, title: "Ornamental Elements", desc: "Detailed decorative pieces cast with absolute fidelity to the original design intent." },
  { icon: <Hexagon size={40} />, title: "Islamic Geometric Patterns", desc: "Intricate perforated screens (Mashrabiya) providing cultural identity and environmental shading." },
  { icon: <Cuboid size={40} />, title: "Arches & Columns", desc: "Structural-aesthetic hybrids creating grand entranceways and monumental spaces." },
  { icon: <Grip size={40} />, title: "Custom Fabrication", desc: "Bespoke molds and mixes engineered to solve unique architectural challenges." }
];

export function Services() {
  return (
    <section id="services" className="py-32 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6"
        >
          <div>
            <h2 className="font-sans text-sm tracking-[0.3em] text-primary uppercase mb-4">Our Expertise</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              What We Fabricate
            </h3>
          </div>
          <p className="text-muted-foreground font-light max-w-md text-sm md:text-base">
            Utilizing state-of-the-art Glass Fiber Reinforced Concrete to deliver elements that are 80% lighter than traditional precast.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 border border-border bg-background group hover:shadow-[0_0_40px_rgba(201,168,76,0.05)] transition-all duration-500"
            >
              <div className="text-border group-hover:text-primary transition-colors duration-500 mb-6">
                {service.icon}
              </div>
              <h4 className="font-display text-2xl font-bold text-foreground mb-3">{service.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
