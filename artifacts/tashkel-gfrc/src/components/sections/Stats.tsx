import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

interface CounterProps {
  from: number;
  to: number;
  duration?: number;
  suffix?: string;
}

function Counter({ from, to, duration = 2, suffix = "" }: CounterProps) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    const controls = animate(from, to, {
      duration,
      ease: "easeOut",
      onUpdate(value) {
        if (nodeRef.current) {
          nodeRef.current.textContent = Math.round(value) + suffix;
        }
      }
    });

    return () => controls.stop();
  }, [isInView, from, to, duration, suffix]);

  return <span ref={nodeRef} className="tabular-nums">{from}{suffix}</span>;
}

export function Stats() {
  const stats = [
    { label: "Projects Completed", value: 150, suffix: "+" },
    { label: "Years Experience", value: 12, suffix: "+" },
    { label: "GCC Presence", value: 4, suffix: " Regions" },
    { label: "Custom Solutions", value: 100, suffix: "%" }
  ];

  return (
    <section className="py-20 bg-background border-y border-border relative">
      <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 divide-x-0 md:divide-x divide-border">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col items-center text-center px-4"
            >
              <div className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-3">
                <Counter from={0} to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm font-sans tracking-widest text-muted-foreground uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
