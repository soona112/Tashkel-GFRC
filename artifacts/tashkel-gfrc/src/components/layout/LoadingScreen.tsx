import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getAssetUrl } from "@/lib/utils";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [phase, setPhase] = useState<"logo" | "text" | "bar" | "exit">("logo");
  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("text"), 800);
    const t2 = setTimeout(() => setPhase("bar"), 1500);
    const t3 = setTimeout(() => setBarWidth(100), 1600);
    const t4 = setTimeout(() => setPhase("exit"), 2800);
    const t5 = setTimeout(() => onComplete(), 3500);
    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "exit" ? (
        <motion.div
          key="loading"
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
          style={{ background: "#0a0806" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Ambient glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute pointer-events-none"
            style={{
              width: 500,
              height: 500,
              borderRadius: "50%",
              background: "radial-gradient(circle, hsl(44 54% 44% / 0.12) 0%, transparent 70%)",
            }}
          />

          {/* Expanding ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.3, 0], scale: [0, 1.8] }}
            transition={{ duration: 2.4, ease: "easeOut", delay: 0.2 }}
            className="absolute pointer-events-none"
            style={{
              width: 300,
              height: 300,
              border: "1px solid hsl(44 54% 54%)",
              borderRadius: "50%",
            }}
          />

          {/* Content stack */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="mb-8 relative"
            >
              <motion.div
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 -m-6 pointer-events-none"
                style={{
                  background: "radial-gradient(circle, hsl(44 54% 44% / 0.3) 0%, transparent 70%)",
                  filter: "blur(8px)",
                }}
              />
              <img
                src={getAssetUrl("logo.png")}
                alt="Tashkel GFRC"
                className="w-28 h-auto object-contain relative z-10"
                style={{ filter: "drop-shadow(0 0 20px hsl(44 54% 44% / 0.6))" }}
              />
            </motion.div>

            {/* Brand Name */}
            <AnimatePresence>
              {(phase === "text" || phase === "bar") && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="text-center mb-8"
                >
                  <div className="overflow-hidden">
                    <motion.p
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className="font-display text-2xl md:text-3xl font-bold tracking-[0.35em] text-white uppercase"
                    >
                      Tashkel
                      <span className="text-[#C9A84C] italic ml-3">GFRC</span>
                    </motion.p>
                  </div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="text-[9px] tracking-[0.5em] text-[#C9A84C]/60 uppercase mt-2 font-sans"
                  >
                    Shaping Surface · Defining Space
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Progress bar */}
            <AnimatePresence>
              {phase === "bar" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="w-48 h-[1px] bg-white/10 relative overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-y-0 left-0"
                    style={{
                      width: `${barWidth}%`,
                      background: "linear-gradient(to right, #C9A84C, #f5d98b)",
                      transition: "width 1.1s cubic-bezier(0.4,0,0.2,1)",
                    }}
                  />
                  {/* Shimmer */}
                  <motion.div
                    animate={{ x: ["-100%", "300%"] }}
                    transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
                    className="absolute inset-y-0 w-16"
                    style={{
                      background: "linear-gradient(to right, transparent, rgba(255,255,255,0.3), transparent)",
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Location stamp */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "bar" ? 0.35 : 0 }}
            transition={{ duration: 0.8 }}
            className="absolute bottom-10 text-[9px] tracking-[0.5em] text-[#C9A84C] uppercase font-sans"
          >
            Damascus · Syria
          </motion.p>
        </motion.div>
      ) : (
        // Exit curtain — two halves split top/bottom
        <motion.div key="curtain" className="fixed inset-0 z-[998] pointer-events-none">
          <motion.div
            className="absolute inset-x-0 top-0"
            initial={{ height: "50%" }}
            animate={{ height: 0 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            style={{ background: "#0a0806", transformOrigin: "top" }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0"
            initial={{ height: "50%" }}
            animate={{ height: 0 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            style={{ background: "#0a0806", transformOrigin: "bottom" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
