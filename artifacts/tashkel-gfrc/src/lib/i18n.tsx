import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type Lang = "en" | "ar";

const translations = {
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      about: "About",
      services: "Services",
      contact: "Contact",
      cta: "Start Project",
    },
    hero: {
      tagline: "Architectural Innovation in Concrete",
      desc1: "Precision-crafted architectural elements from the heart of Damascus.",
      desc2: "From ornate Islamic panels to sweeping cornices — built to endure.",
      cta1: "Explore Our Work",
      cta2: "Start a Project",
      scroll: "Scroll",
    },
    stats: {
      projects: "Projects Completed",
      years: "Years Experience",
      custom: "Custom Solutions",
    },
    about: {
      label: "About Us",
      headline1: "We Transform",
      headline2: "Architecture",
      headline3: "Into Art.",
      p1: "Tashkel GFRC is not just a fabrication company. We bring architectural vision to life through precision-crafted Glass Fiber Reinforced Concrete elements.",
      p2: "From ornate Islamic patterns that honor heritage, to bold modern facades that define city skylines, our expertise bridges the gap between imagination and structural reality.",
      f1title: "Precision Craftsmanship",
      f1desc: "Rigorous standards ensuring every mold and cast perfectly matches architectural intent.",
      f2title: "Custom Design",
      f2desc: "Unbounded geometric and organic form capabilities customized to your specific vision.",
      f3title: "Expert Installation",
      f3desc: "Seamless integration into your building's structure by our specialized engineering team.",
    },
    services: {
      label: "Our Expertise",
      heading: "What We Fabricate",
      sub: "Utilizing state-of-the-art Glass Fiber Reinforced Concrete to deliver elements that are 80% lighter than traditional precast.",
      s1title: "GFRC Cladding Panels",
      s1desc: "Lightweight, highly durable exterior skin solutions with unbounded textural possibilities.",
      s2title: "Cornices & Moldings",
      s2desc: "Crisp, precise architectural trim that reduces structural load while adding classical elegance.",
      s3title: "Ornamental Elements",
      s3desc: "Detailed decorative pieces cast with absolute fidelity to the original design intent.",
      s4title: "Islamic Geometric Patterns",
      s4desc: "Intricate perforated screens (Mashrabiya) providing cultural identity and environmental shading.",
      s5title: "Arches & Columns",
      s5desc: "Structural-aesthetic hybrids creating grand entranceways and monumental spaces.",
      s6title: "Custom Fabrication",
      s6desc: "Bespoke molds and mixes engineered to solve unique architectural challenges.",
    },
    projects: {
      label: "Portfolio",
      heading1: "Architectural",
      heading2: "Masterpieces",
      sub: "Every project begins with a vision. We bring it to life through the precision of Glass Fiber Reinforced Concrete.",
      view: "View Details",
      request: "Request Similar",
      location: "Location",
      year: "Year",
      materials: "Materials",
    },
    contact: {
      label: "Start Your Project",
      heading: "Let's Build The Extraordinary",
      sub: "Whether you have finalized blueprints or just an architectural vision, our engineering and fabrication team is ready to assist.",
      phone: "WhatsApp / Call",
      email: "Email",
      location: "Location",
      locationValue: "Alkiswah, Rural Damascus, Syria",
      nameLabel: "Full Name",
      namePlaceholder: "Your Name",
      emailLabel: "Email Address",
      emailPlaceholder: "you@company.com",
      typeLabel: "Project Type",
      typePlaceholder: "Select an option",
      t1: "Residential Facade",
      t2: "Commercial Building",
      t3: "Mosque / Sacred",
      t4: "Custom Elements",
      detailsLabel: "Project Details",
      detailsPlaceholder: "Briefly describe your vision...",
      submit: "Submit Request",
      successTitle: "Request Received",
      successMsg: "Our engineering team will review your project details and contact you shortly.",
    },
    footer: {
      work: "Work",
      about: "About",
      services: "Services",
      contact: "Contact",
      rights: "All Rights Reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      projects: "المشاريع",
      about: "عن الشركة",
      services: "الخدمات",
      contact: "تواصل معنا",
      cta: "ابدأ مشروعك",
    },
    hero: {
      tagline: "ابتكار معماري في الخرسانة",
      desc1: "عناصر معمارية مصنوعة بدقة عالية من قلب دمشق.",
      desc2: "من الألواح الإسلامية المزخرفة إلى الكورنيشات الشامخة — مصممة للصمود.",
      cta1: "استعرض أعمالنا",
      cta2: "ابدأ مشروعاً",
      scroll: "للأسفل",
    },
    stats: {
      projects: "مشروع منجز",
      years: "سنة خبرة",
      custom: "حلول مخصصة",
    },
    about: {
      label: "عن الشركة",
      headline1: "نحوّل",
      headline2: "العمارة",
      headline3: "إلى فن.",
      p1: "تشكيل GFRC ليست مجرد شركة تصنيع. نحن نحيي الرؤية المعمارية من خلال عناصر الخرسانة المسلحة بالألياف الزجاجية المصنوعة بدقة.",
      p2: "من الأنماط الإسلامية المزخرفة التي تُحيي التراث، إلى الواجهات الحديثة الجريئة التي تُشكّل ملامح المدن، تسدّ خبرتنا الهوّة بين الخيال والواقع الإنشائي.",
      f1title: "حرفية دقيقة",
      f1desc: "معايير صارمة تضمن أن كل قالب وصبّة تطابق النية المعمارية بشكل مثالي.",
      f2title: "تصميم مخصص",
      f2desc: "إمكانيات هندسية وعضوية غير محدودة مخصصة حسب رؤيتك الفريدة.",
      f3title: "تركيب متخصص",
      f3desc: "تكامل سلس مع هيكل مبنيك بواسطة فريقنا الهندسي المتخصص.",
    },
    services: {
      label: "خبرتنا",
      heading: "ما نصنعه",
      sub: "نستخدم خرسانة GFRC المتطورة لتقديم عناصر أخف بنسبة 80% من الخرسانة المسبقة الصنع التقليدية.",
      s1title: "ألواح تكسية GFRC",
      s1desc: "حلول كسوة خارجية خفيفة الوزن وعالية المتانة مع إمكانيات نسيج لا حدود لها.",
      s2title: "كورنيشات وزخارف",
      s2desc: "تشطيبات معمارية دقيقة تخفف الحمل الهيكلي مع إضافة الأناقة الكلاسيكية.",
      s3title: "عناصر زخرفية",
      s3desc: "قطع زخرفية مفصلة مصبوبة بأمانة مطلقة للنية التصميمية الأصلية.",
      s4title: "أنماط هندسية إسلامية",
      s4desc: "شاشات مشربية مثقبة معقدة توفر الهوية الثقافية والتظليل البيئي.",
      s5title: "أقواس وأعمدة",
      s5desc: "هجينات هيكلية وجمالية تخلق مداخل فخمة ومساحات رائعة.",
      s6title: "تصنيع مخصص",
      s6desc: "قوالب وخلطات مخصصة مصممة لحل التحديات المعمارية الفريدة.",
    },
    projects: {
      label: "أعمالنا",
      heading1: "روائع",
      heading2: "معمارية",
      sub: "كل مشروع يبدأ برؤية. نحن نجسّدها بدقة الخرسانة المسلحة بالألياف الزجاجية.",
      view: "عرض التفاصيل",
      request: "طلب مشابه",
      location: "الموقع",
      year: "السنة",
      materials: "المواد",
    },
    contact: {
      label: "ابدأ مشروعك",
      heading: "لنبنِ المستثنائي معاً",
      sub: "سواء كانت لديك مخططات نهائية أو مجرد رؤية معمارية، فريقنا الهندسي والتصنيعي مستعد للمساعدة.",
      phone: "واتساب / هاتف",
      email: "البريد الإلكتروني",
      location: "الموقع",
      locationValue: "الكسوة، ريف دمشق، سوريا",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "اسمك",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "you@company.com",
      typeLabel: "نوع المشروع",
      typePlaceholder: "اختر خياراً",
      t1: "واجهة سكنية",
      t2: "مبنى تجاري",
      t3: "مسجد / مبنى ديني",
      t4: "عناصر مخصصة",
      detailsLabel: "تفاصيل المشروع",
      detailsPlaceholder: "صف رؤيتك باختصار...",
      submit: "إرسال الطلب",
      successTitle: "تم استلام طلبك",
      successMsg: "سيراجع فريقنا الهندسي تفاصيل مشروعك ويتواصل معك قريباً.",
    },
    footer: {
      work: "أعمالنا",
      about: "عن الشركة",
      services: "الخدمات",
      contact: "تواصل معنا",
      rights: "جميع الحقوق محفوظة.",
      privacy: "سياسة الخصوصية",
      terms: "شروط الخدمة",
    },
  },
};

type Translations = typeof translations.en;

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: translations.en,
  isRTL: false,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  const setLang = (l: Lang) => {
    setLangState(l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  };

  useEffect(() => {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: translations[lang] as Translations,
        isRTL: lang === "ar",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
