import { motion } from "framer-motion";
import { Layers, Cuboid, Triangle, Hexagon, Component, Grip } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function Services() {
  const { t } = useLanguage();

  const services = [
    { icon: <Layers size={40} />, title: t.services.s1title, desc: t.services.s1desc },
    { icon: <Triangle size={40} />, title: t.services.s2title, desc: t.services.s2desc },
    { icon: <Component size={40} />, title: t.services.s3title, desc: t.services.s3desc },
    { icon: <Hexagon size={40} />, title: t.services.s4title, desc: t.services.s4desc },
    { icon: <Cuboid size={40} />, title: t.services.s5title, desc: t.services.s5desc },
    { icon: <Grip size={40} />, title: t.services.s6title, desc: t.services.s6desc },
  ];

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
            <h2 className="font-sans text-sm tracking-[0.3em] text-primary uppercase mb-4">{t.services.label}</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-foreground">{t.services.heading}</h3>
          </div>
          <p className="text-muted-foreground font-light max-w-md text-sm md:text-base">{t.services.sub}</p>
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
              <div className="text-border group-hover:text-primary transition-colors duration-500 mb-6">{service.icon}</div>
              <h4 className="font-display text-2xl font-bold text-foreground mb-3">{service.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
