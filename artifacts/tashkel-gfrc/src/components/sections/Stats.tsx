import { useEffect, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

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
      },
    });
    return () => controls.stop();
  }, [isInView, from, to, duration, suffix]);

  return <span ref={nodeRef} className="tabular-nums">{from}{suffix}</span>;
}

export function Stats() {
  const { t } = useLanguage();

  const stats = [
    { label: t.stats.projects, value: 20, suffix: "+" },
    { label: t.stats.years, value: 12, suffix: "+" },
    { label: t.stats.custom, value: 100, suffix: "%" },
  ];

  return (
    <section className="py-20 bg-background border-y border-border relative">
      <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 divide-y-0 md:divide-x divide-border">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.7 }}
              className="flex flex-col items-center text-center px-8 py-6 relative group"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + 0.3, duration: 0.6 }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-px bg-primary origin-center"
              />
              <div className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-primary mb-3 group-hover:text-primary/80 transition-colors">
                <Counter from={0} to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs font-sans tracking-[0.25em] text-muted-foreground uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
