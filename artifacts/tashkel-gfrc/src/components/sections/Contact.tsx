import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const makeSchema = (isAr: boolean) =>
  z.object({
    name: z.string().min(2, isAr ? "الاسم مطلوب" : "Name is required"),
    email: z.string().email(isAr ? "البريد الإلكتروني غير صحيح" : "Invalid email address"),
    projectType: z.string().min(1, isAr ? "الرجاء اختيار نوع المشروع" : "Please select a project type"),
    description: z.string().min(10, isAr ? "الرجاء وصف مشروعك باختصار" : "Please describe your project briefly"),
  });

type ContactFormValues = {
  name: string;
  email: string;
  projectType: string;
  description: string;
};

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { t, isRTL } = useLanguage();

  const schema = makeSchema(isRTL);

  const { register, handleSubmit, formState: { errors } } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log("Form submitted", data);
    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-32 bg-background relative border-t border-border">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-sans text-sm tracking-[0.3em] text-primary uppercase mb-4">{t.contact.label}</h2>
            <h3 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-8">
              {t.contact.heading}
            </h3>
            <p className="text-muted-foreground text-lg font-light mb-12 max-w-md">
              {t.contact.sub}
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-card border border-border group-hover:border-primary transition-colors flex-shrink-0">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-foreground font-display text-xl font-bold mb-1">{t.contact.phone}</h4>
                  <a
                    href="https://wa.me/963933295100"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    0933295100
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-card border border-border group-hover:border-primary transition-colors flex-shrink-0">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-foreground font-display text-xl font-bold mb-1">{t.contact.email}</h4>
                  <a
                    href="mailto:ms.amini@hotmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    ms.amini@hotmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="p-3 bg-card border border-border group-hover:border-primary transition-colors flex-shrink-0">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-foreground font-display text-xl font-bold mb-1">{t.contact.location}</h4>
                  <p className="text-muted-foreground">{t.contact.locationValue}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card border border-border/50 p-8 md:p-12 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-card z-20 text-center px-8"
                >
                  <CheckCircle2 size={80} className="text-primary mb-6" />
                  <h3 className="font-display text-3xl font-bold text-foreground mb-4">{t.contact.successTitle}</h3>
                  <p className="text-muted-foreground">{t.contact.successMsg}</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">{t.contact.nameLabel}</label>
                    <input
                      {...register("name")}
                      className={`w-full bg-background border ${errors.name ? "border-destructive" : "border-border"} px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all`}
                      placeholder={t.contact.namePlaceholder}
                    />
                    {errors.name && <span className="text-destructive text-xs mt-1 block">{errors.name.message}</span>}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">{t.contact.emailLabel}</label>
                    <input
                      {...register("email")}
                      className={`w-full bg-background border ${errors.email ? "border-destructive" : "border-border"} px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all`}
                      placeholder={t.contact.emailPlaceholder}
                    />
                    {errors.email && <span className="text-destructive text-xs mt-1 block">{errors.email.message}</span>}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">{t.contact.typeLabel}</label>
                    <select
                      {...register("projectType")}
                      className={`w-full bg-background border ${errors.projectType ? "border-destructive" : "border-border"} px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none`}
                    >
                      <option value="">{t.contact.typePlaceholder}</option>
                      <option value="residential">{t.contact.t1}</option>
                      <option value="commercial">{t.contact.t2}</option>
                      <option value="mosque">{t.contact.t3}</option>
                      <option value="custom">{t.contact.t4}</option>
                    </select>
                    {errors.projectType && <span className="text-destructive text-xs mt-1 block">{errors.projectType.message}</span>}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">{t.contact.detailsLabel}</label>
                    <textarea
                      {...register("description")}
                      rows={4}
                      className={`w-full bg-background border ${errors.description ? "border-destructive" : "border-border"} px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none`}
                      placeholder={t.contact.detailsPlaceholder}
                    />
                    {errors.description && <span className="text-destructive text-xs mt-1 block">{errors.description.message}</span>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold tracking-widest uppercase text-sm py-4 hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] transition-shadow duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                  >
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full"
                      />
                    ) : t.contact.submit}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
