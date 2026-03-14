import { Link } from "wouter";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center px-6"
      >
        <h1 className="font-display text-8xl md:text-9xl font-bold text-primary mb-6">404</h1>
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Page Not Found</h2>
        <p className="text-muted-foreground font-sans mb-8 max-w-md mx-auto">
          The architectural blueprint you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/">
          <a className="inline-flex items-center justify-center gap-2 border border-primary text-primary px-8 py-3 tracking-widest uppercase text-sm hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
            Return Home
          </a>
        </Link>
      </motion.div>
    </div>
  );
}
