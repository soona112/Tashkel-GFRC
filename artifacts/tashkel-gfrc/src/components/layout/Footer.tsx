import { getAssetUrl } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-card border-t border-border pt-16 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-[0.02] mix-blend-overlay pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-border/50 pb-12 mb-8">
          <div className="flex items-center gap-4 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer">
            <img src={getAssetUrl("logo.png")} alt="Tashkel GFRC Logo" className="h-12 w-auto" />
            <span className="font-display font-bold text-2xl tracking-widest text-foreground">
              TASHKEL <span className="text-primary font-sans font-light text-base tracking-widest ml-1">GFRC</span>
            </span>
          </div>

          <div className="flex gap-6 text-sm font-sans tracking-wider text-muted-foreground uppercase">
            <a href="#projects" className="hover:text-primary transition-colors">{t.footer.work}</a>
            <a href="#about" className="hover:text-primary transition-colors">{t.footer.about}</a>
            <a href="#services" className="hover:text-primary transition-colors">{t.footer.services}</a>
            <a href="#contact" className="hover:text-primary transition-colors">{t.footer.contact}</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-muted-foreground/60">
          <p>&copy; 2026 Tashkel GFRC. {t.footer.rights}</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-primary transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
