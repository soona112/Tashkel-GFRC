import { motion, useScroll, useTransform } from "framer-motion";
import { ShieldCheck, Palette, Wrench } from "lucide-react";
import { useRef } from "react";

const features = [
  {
    icon: <ShieldCheck size={32} className="text-primary" />,
    title: "Precision Craftsmanship",
    desc: "Rigorous standards ensuring every mold and cast perfectly matches architectural intent."
  },
  {
    icon: <Palette size={32} className="text-primary" />,
    title: "Custom Design",
    desc: "Unbounded geometric and organic form capabilities customized to your specific vision."
  },
  {
    icon: <Wrench size={32} className="text-primary" />,
    title: "Expert Installation",
    desc: "Seamless integration into your building's structure by our specialized engineering team."
  }
];

export function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const rotatePattern = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <section id="about" ref={containerRef} className="py-32 bg-background relative overflow-hidden">
      {/* Background Rotating Islamic Geometric Pattern (Abstracted with CSS) */}
      <motion.div 
        style={{ rotate: rotatePattern }}
        className="absolute top-[-20%] -right-20 w-[800px] h-[800px] opacity-[0.03] pointer-events-none"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-primary stroke-[0.2]">
          {/* Abstract geometric star pattern simulation */}
          {[...Array(12)].map((_, i) => (
            <motion.path 
              key={i}
              d="M 50 10 L 60 40 L 90 50 L 60 60 L 50 90 L 40 60 L 10 50 L 40 40 Z" 
              transform={`rotate(${i * 30} 50 50)`}
            />
          ))}
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="font-display text-5xl md:text-7xl font-bold leading-tight text-foreground">
              We Transform <br />
              <span className="text-gradient-gold italic">Architecture</span> <br />
              Into Art.
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <p className="text-muted-foreground text-lg font-light leading-relaxed mb-6">
              Tashkel GFRC is not just a fabrication company. We bring architectural vision to life through precision-crafted Glass Fiber Reinforced Concrete elements.
            </p>
            <p className="text-muted-foreground text-lg font-light leading-relaxed">
              From ornate Islamic patterns that honor heritage, to bold modern facades that define city skylines, our expertise bridges the gap between imagination and structural reality.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-card/50 p-10 border border-border/50 hover:border-primary/50 transition-colors duration-500 relative group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              <div className="mb-6 bg-background inline-flex p-4 rounded-full border border-border">
                {feat.icon}
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">{feat.title}</h3>
              <p className="text-muted-foreground font-sans leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
