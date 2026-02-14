import { type JSX } from "react";
import { motion, type Variants } from "framer-motion";

type TextTone = "light" | "dark";

type Category = {
  ar: string;
  en: string;
  desc: string;
  bg: string;
  text: TextTone;
  span?: string;
};

type CategoryCardProps = Category;

type ShowcaseItem = {
  title: string;
  ar: string;
  desc: string;
  bg: string;
  tone: TextTone;
};

type ProcessStep = {
  k: string;
  title: string;
  ar: string;
  desc: string;
  bg: string;
  tone: TextTone;
};

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  bg: string;
  tone: TextTone;
  span?: string;
};

type Faq = {
  qEn: string;
  qAr: string;
  a: string;
  bg: string;
  tone: TextTone;
};

type InfoCardProps = {
  title: "About" | "Contact";
  subtitle: string;
};

type BrandTextProps = {
  dark?: boolean;
  light?: boolean; // kept to preserve your API (not used)
  large?: boolean;
};

type FlowerIconProps = {
  color?: string;
  small?: boolean;
  animated?: boolean;
};

/* ==================== MOTION PRESETS ==================== */

const ease = [0.22, 1, 0.36, 1] as const;

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(2px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.55, ease } },
};

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } },
};

const headerRowVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const onceView = { once: true, amount: 0.25 } as const;

export default function HossamHouseGrid(): JSX.Element {
  return (
    <div className="min-h-screen bg-black text-white font-arabic">
      {/* ====== HERO GRID (AS-IS) ====== */}
      <div className="flex items-center justify-center p-2 sm:p-8">
        <div className="w-full max-w-250 grid grid-cols-3 grid-rows-3 gap-2 sm:gap-6">
          {/* LEFT: MENU (tall) */}
          <div className="row-span-1 sm:row-span-3 bg-[#d7b37a] relative flex items-center justify-center p-8">
            <MenuPanel />
          </div>

          {/* RIGHT TOP: BRAND (beige) */}
          <div className="col-span-2 sm:col-span-2  row-span-1 bg-[#e3caa6] flex items-center justify-center p-10">
            <BrandText dark />
          </div>

          {/* MIDDLE: ABOUT */}
          <div className="col-span-3  sm:col-span-1 row-span-1 bg-[#b40d17] flex items-center justify-center p-8">
            <InfoCard title="About" subtitle="نبذة" />
          </div>

          {/* MIDDLE: CONTACT */}
          <div className=" col-span-2 sm:col-span-1 row-span-2 bg-[#e76f51] flex items-center justify-center p-8">
            <InfoCard title="Contact" subtitle="تواصل" />
          </div>

          {/* RIGHT: BIG HERO (charcoal) */}
          <div className="col-span-1 row-span-2 sm:row-span-1 bg-[#3e4346] flex items-center justify-center p-12">
            <BrandText light large />
          </div>
        </div>
      </div>

      {/* ====== CATEGORIES (NEW) ====== */}
      <CategorySection />

      {/* ====== MORE SECTIONS (ADDED BELOW CATEGORIES) ====== */}
      <ShowcaseSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <Footer />
    </div>
  );
}

/* ==================== NEW: CATEGORY SECTION ==================== */

function CategorySection(): JSX.Element {
  const categories: Category[] = [
    {
      ar: "الهوية",
      en: "Branding",
      desc: "شعارات، ألوان، وأنظمة بصرية.",
      bg: "#3e4346",
      text: "light",
      span: "col-span-2",
    },
    {
      ar: "واجهات",
      en: "UI/UX",
      desc: "تصميم مواقع وتطبيقات.",
      bg: "#e3caa6",
      text: "dark",
      span: "col-span-1",
    },
    {
      ar: "محتوى",
      en: "Content",
      desc: "قوالب، منشورات، وكتابة.",
      bg: "#e76f51",
      text: "light",
      span: "col-span-1",
    },
    {
      ar: "تطوير",
      en: "Development",
      desc: "React / Tailwind / APIs.",
      bg: "#b40d17",
      text: "light",
      span: "col-span-1",
    },
    {
      ar: "متجر",
      en: "Shop",
      desc: "منتجات وتجارب رقمية.",
      bg: "#d7b37a",
      text: "dark",
      span: "col-span-1",
    },
    {
      ar: "استشارات",
      en: "Consulting",
      desc: "استراتيجية، تدقيق، وتوجيه.",
      bg: "#3e4346",
      text: "light",
      span: "col-span-2",
    },
  ];

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="show"
      viewport={onceView}
      className="w-full flex justify-center px-2 sm:px-8 pb-14 font-arabic">
      <div className="w-full max-w-250">
        {/* Header */}
        <motion.div
          variants={headerRowVariants}
          className="flex items-end justify-between mt-6 sm:mt-10 mb-4 sm:mb-6">
          <div className="font-arabic">
            <div className="text-xs tracking-[0.35em] uppercase text-white/60 font-arabic">
              Categories
            </div>
            <div
              dir="rtl"
              className="mt-2 text-3xl sm:text-4xl font-semibold text-white font-arabic">
              الأقسام
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-white/70 font-arabic">
            <FlowerIcon color="#e8d7b4" small animated />
            <div className="text-xs tracking-[0.25em] uppercase font-arabic">WEBSCHEMA</div>
          </div>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={onceView}
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
          {categories.map((c, idx) => (
            <CategoryCard key={idx} {...c} />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

function CategoryCard({ ar, en, desc, bg, text, span }: CategoryCardProps): JSX.Element {
  const isDarkText = text === "dark";
  const fg = isDarkText ? "text-[#2c2c2c]" : "text-[#e8d7b4]";
  const sub = isDarkText ? "text-black/60" : "text-white/70";
  const border = isDarkText ? "border-black/15" : "border-white/10";

  return (
    <motion.div
      variants={cardVariants}
      className={[
        "font-arabic",
        span || "col-span-1",
        "relative overflow-hidden",
        "p-6 sm:p-8",
        "min-h-42.5",
        "flex flex-col justify-between",
        "border",
        border,
        "transition-transform duration-300 hover:-translate-y-0.5",
      ].join(" ")}
      style={{ backgroundColor: bg }}>
      {/* soft shine */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.22), transparent 55%)",
        }}
      />

      <div className="relative font-arabic">
        <div className="flex items-start justify-between gap-4">
          <div className={`text-xs tracking-[0.3em] uppercase ${sub} font-arabic`}>{en}</div>
          <FlowerIcon color={isDarkText ? "#2c2c2c" : "#e8d7b4"} small animated />
        </div>

        <div dir="rtl" className={`mt-4 text-2xl sm:text-3xl font-semibold ${fg} font-arabic`}>
          {ar}
        </div>

        <div className={`mt-3 text-sm leading-relaxed ${sub} font-arabic`} dir="rtl">
          {desc}
        </div>
      </div>

      {/* bottom action row */}
      <div className={`relative mt-6 flex items-center justify-between ${sub} font-arabic`}>
        <div className="text-xs tracking-[0.25em] uppercase font-arabic">View</div>
        <div className="text-lg leading-none font-arabic">→</div>
      </div>
    </motion.div>
  );
}

/* ==================== ADDED: SHOWCASE SECTION ==================== */

function ShowcaseSection(): JSX.Element {
  const items: ShowcaseItem[] = [
    {
      title: "Identity Tiles",
      ar: "نماذج هوية",
      desc: "مجموعة صغيرة لعرض الشعار والألوان والأنماط.",
      bg: "#3e4346",
      tone: "light",
    },
    {
      title: "Landing UI",
      ar: "واجهة هبوط",
      desc: "تخطيط نظيف مع هرمية واضحة وتجربة سلسة.",
      bg: "#e3caa6",
      tone: "dark",
    },
    {
      title: "Social Kit",
      ar: "حزمة محتوى",
      desc: "قوالب منشورات وستوري جاهزة للاستخدام.",
      bg: "#e76f51",
      tone: "light",
    },
    {
      title: "Design System",
      ar: "نظام تصميم",
      desc: "مكوّنات، أزرار، حالات، وتوثيق سريع.",
      bg: "#d7b37a",
      tone: "dark",
    },
  ];

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="show"
      viewport={onceView}
      className="w-full flex justify-center px-2 sm:px-8 pb-14 font-arabic">
      <div className="w-full max-w-250">
        {/* Header */}
        <motion.div
          variants={headerRowVariants}
          className="flex items-end justify-between mb-4 sm:mb-6">
          <div className="font-arabic">
            <div className="text-xs tracking-[0.35em] uppercase text-white/60 font-arabic">
              Selected Work
            </div>
            <div
              dir="rtl"
              className="mt-2 text-3xl sm:text-4xl font-semibold text-white font-arabic">
              أعمال مختارة
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-white/70 font-arabic">
            <div className="text-xs tracking-[0.25em] uppercase font-arabic">GRID</div>
            <FlowerIcon color="#e8d7b4" small animated />
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={onceView}
          className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6">
          {items.map((it, idx) => (
            <ShowcaseCard key={idx} {...it} />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

function ShowcaseCard({ title, ar, desc, bg, tone }: ShowcaseItem): JSX.Element {
  const isDarkText = tone === "dark";
  const fg = isDarkText ? "text-[#2c2c2c]" : "text-[#e8d7b4]";
  const sub = isDarkText ? "text-black/60" : "text-white/70";
  const border = isDarkText ? "border-black/15" : "border-white/10";

  return (
    <motion.div
      variants={cardVariants}
      className={[
        "font-arabic",
        "relative overflow-hidden",
        "p-6 sm:p-7",
        "min-h-45",
        "flex flex-col justify-between",
        "border",
        border,
        "transition-transform duration-300 hover:-translate-y-0.5",
      ].join(" ")}
      style={{ backgroundColor: bg }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(circle at 70% 25%, rgba(255,255,255,0.18), transparent 58%)",
        }}
      />
      <div className="relative font-arabic">
        <div className="flex items-start justify-between gap-4">
          <div className={`text-xs tracking-[0.3em] uppercase ${sub} font-arabic`}>{title}</div>
          <FlowerIcon color={isDarkText ? "#2c2c2c" : "#e8d7b4"} small animated />
        </div>

        <div dir="rtl" className={`mt-4 text-2xl font-semibold ${fg} font-arabic`}>
          {ar}
        </div>

        <div className={`mt-3 text-sm leading-relaxed ${sub} font-arabic`} dir="rtl">
          {desc}
        </div>
      </div>

      <div className={`relative mt-6 flex items-center justify-between ${sub} font-arabic`}>
        <div className="text-xs tracking-[0.25em] uppercase font-arabic">Open</div>
        <div className="text-lg leading-none font-arabic">↗</div>
      </div>
    </motion.div>
  );
}

/* ==================== ADDED: PROCESS SECTION ==================== */

function ProcessSection(): JSX.Element {
  const steps: ProcessStep[] = [
    {
      k: "01",
      title: "Discovery",
      ar: "استكشاف",
      desc: "نحدد الهدف، الجمهور، والاتجاه العام.",
      bg: "#3e4346",
      tone: "light",
    },
    {
      k: "02",
      title: "Design",
      ar: "تصميم",
      desc: "نحوّل الفكرة لنظام بصري وتجربة واضحة.",
      bg: "#e3caa6",
      tone: "dark",
    },
    {
      k: "03",
      title: "Build",
      ar: "تنفيذ",
      desc: "تطوير مكوّنات وتجهيز ملفات التسليم.",
      bg: "#b40d17",
      tone: "light",
    },
    {
      k: "04",
      title: "Launch",
      ar: "إطلاق",
      desc: "مراجعة نهائية + دعم بعد الإطلاق.",
      bg: "#d7b37a",
      tone: "dark",
    },
  ];

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="show"
      viewport={onceView}
      className="w-full flex justify-center px-2 sm:px-8 pb-14 font-arabic">
      <div className="w-full max-w-250">
        <motion.div
          variants={headerRowVariants}
          className="flex items-end justify-between mb-4 sm:mb-6">
          <div className="font-arabic">
            <div className="text-xs tracking-[0.35em] uppercase text-white/60 font-arabic">
              Process
            </div>
            <div
              dir="rtl"
              className="mt-2 text-3xl sm:text-4xl font-semibold text-white font-arabic">
              كيف نشتغل
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-white/70 font-arabic">
            <FlowerIcon color="#e8d7b4" small animated />
            <div className="text-xs tracking-[0.25em] uppercase font-arabic">SIMPLE / CLEAN</div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={onceView}
          className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6">
          {steps.map((s, idx) => (
            <ProcessCard key={idx} {...s} />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

function ProcessCard({ k, title, ar, desc, bg, tone }: ProcessStep): JSX.Element {
  const isDarkText = tone === "dark";
  const fg = isDarkText ? "text-[#2c2c2c]" : "text-[#e8d7b4]";
  const sub = isDarkText ? "text-black/60" : "text-white/70";
  const border = isDarkText ? "border-black/15" : "border-white/10";

  return (
    <motion.div
      variants={cardVariants}
      className={[
        "font-arabic",
        "relative overflow-hidden",
        "p-6 sm:p-7",
        "min-h-47.5",
        "flex flex-col justify-between",
        "border",
        border,
      ].join(" ")}
      style={{ backgroundColor: bg }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background: "radial-gradient(circle at 35% 25%, rgba(255,255,255,0.18), transparent 55%)",
        }}
      />
      <div className="relative font-arabic">
        <div className="flex items-start justify-between gap-4">
          <div className={`text-xs tracking-[0.35em] uppercase ${sub} font-arabic`}>{title}</div>
          <div className={`text-xs tracking-[0.3em] uppercase ${sub} font-arabic`}>{k}</div>
        </div>

        <div dir="rtl" className={`mt-4 text-2xl font-semibold ${fg} font-arabic`}>
          {ar}
        </div>

        <div className={`mt-3 text-sm leading-relaxed ${sub} font-arabic`} dir="rtl">
          {desc}
        </div>
      </div>

      <div className={`relative mt-6 flex items-center justify-between ${sub} font-arabic`}>
        <div className="text-xs tracking-[0.25em] uppercase font-arabic">Step</div>
        <FlowerIcon color={isDarkText ? "#2c2c2c" : "#e8d7b4"} small animated />
      </div>
    </motion.div>
  );
}

/* ==================== ADDED: TESTIMONIALS SECTION ==================== */

function TestimonialsSection(): JSX.Element {
  const quotes: Testimonial[] = [
    {
      name: "Client A",
      role: "Brand Owner",
      quote: "نظام بصري واضح ومرن. التسليم كان مرتب وسهل الاستخدام.",
      bg: "#3e4346",
      tone: "light",
      span: "sm:col-span-2",
    },
    {
      name: "Client B",
      role: "Product Lead",
      quote: "واجهة نظيفة، تجربة سلسة، والنتيجة ممتازة على الجوال.",
      bg: "#e3caa6",
      tone: "dark",
      span: "sm:col-span-1",
    },
    {
      name: "Client C",
      role: "Founder",
      quote: "تنفيذ سريع وتواصل ممتاز. التعديلات كانت دقيقة وواضحة.",
      bg: "#e76f51",
      tone: "light",
      span: "sm:col-span-1",
    },
  ];

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="show"
      viewport={onceView}
      className="w-full flex justify-center px-2 sm:px-8 pb-14 font-arabic">
      <div className="w-full max-w-250">
        <motion.div
          variants={headerRowVariants}
          className="flex items-end justify-between mb-4 sm:mb-6">
          <div className="font-arabic">
            <div className="text-xs tracking-[0.35em] uppercase text-white/60 font-arabic">
              Testimonials
            </div>
            <div
              dir="rtl"
              className="mt-2 text-3xl sm:text-4xl font-semibold text-white font-arabic">
              آراء العملاء
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-white/70 font-arabic">
            <div className="text-xs tracking-[0.25em] uppercase font-arabic">TRUST</div>
            <FlowerIcon color="#e8d7b4" small animated />
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={onceView}
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
          {quotes.map((q, idx) => (
            <TestimonialCard key={idx} {...q} />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

function TestimonialCard({ name, role, quote, bg, tone, span }: Testimonial): JSX.Element {
  const isDarkText = tone === "dark";
  const sub = isDarkText ? "text-black/60" : "text-white/70";
  const border = isDarkText ? "border-black/15" : "border-white/10";

  return (
    <motion.div
      variants={cardVariants}
      className={[
        "font-arabic",
        span || "sm:col-span-1",
        "relative overflow-hidden",
        "p-6 sm:p-8",
        "min-h-47.5",
        "flex flex-col justify-between",
        "border",
        border,
      ].join(" ")}
      style={{ backgroundColor: bg }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.18), transparent 55%)",
        }}
      />
      <div className="relative font-arabic">
        <div className="flex items-start justify-between gap-4">
          <div className={`text-xs tracking-[0.3em] uppercase ${sub} font-arabic`}>{role}</div>
          <FlowerIcon color={isDarkText ? "#2c2c2c" : "#e8d7b4"} small animated />
        </div>

        <div dir="rtl" className={`mt-4 text-sm leading-relaxed ${sub} font-arabic`}>
          “{quote}”
        </div>
      </div>

      <div className={`relative mt-6 flex items-center justify-between ${sub} font-arabic`}>
        <div className={`text-xs tracking-[0.25em] uppercase ${sub} font-arabic`}>{name}</div>
        <div className={`text-xs tracking-[0.25em] uppercase ${sub} font-arabic`}>★ ★ ★ ★ ★</div>
      </div>
    </motion.div>
  );
}

/* ==================== ADDED: FAQ SECTION ==================== */

function FaqSection(): JSX.Element {
  const faqs: Faq[] = [
    {
      qEn: "What do you deliver?",
      qAr: "وش راح أستلم؟",
      a: "ملفات الهوية (SVG/PNG/PDF)، دليل استخدام بسيط، وأصول التصميم. وإذا كان فيه تطوير: مشروع React/Tailwind مرتب.",
      bg: "#e3caa6",
      tone: "dark",
    },
    {
      qEn: "How long does it take?",
      qAr: "كم المدة؟",
      a: "حسب النطاق، غالباً من أسبوع إلى ثلاثة. المشاريع الصغيرة أسرع.",
      bg: "#3e4346",
      tone: "light",
    },
    {
      qEn: "Can we start with an audit?",
      qAr: "نقدر نبدأ بتدقيق؟",
      a: "أكيد. تدقيق سريع يعطيك ملاحظات واضحة وخطة تحسين قبل التنفيذ.",
      bg: "#b40d17",
      tone: "light",
    },
  ];

  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      whileInView="show"
      viewport={onceView}
      className="w-full flex justify-center px-2 sm:px-8 pb-16 font-arabic">
      <div className="w-full max-w-250">
        <motion.div
          variants={headerRowVariants}
          className="flex items-end justify-between mb-4 sm:mb-6">
          <div className="font-arabic">
            <div className="text-xs tracking-[0.35em] uppercase text-white/60 font-arabic">FAQ</div>
            <div
              dir="rtl"
              className="mt-2 text-3xl sm:text-4xl font-semibold text-white font-arabic">
              أسئلة شائعة
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-white/70 font-arabic">
            <FlowerIcon color="#e8d7b4" small animated />
            <div className="text-xs tracking-[0.25em] uppercase font-arabic">HELP</div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={onceView}
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6">
          {faqs.map((f, idx) => (
            <FaqCard key={idx} {...f} />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

function FaqCard({ qEn, qAr, a, bg, tone }: Faq): JSX.Element {
  const isDarkText = tone === "dark";
  const fg = isDarkText ? "text-[#2c2c2c]" : "text-[#e8d7b4]";
  const sub = isDarkText ? "text-black/60" : "text-white/70";
  const border = isDarkText ? "border-black/15" : "border-white/10";

  return (
    <motion.div
      variants={cardVariants}
      className={[
        "font-arabic",
        "relative overflow-hidden",
        "p-6 sm:p-8",
        "min-h-52.5",
        "flex flex-col justify-between",
        "border",
        border,
      ].join(" ")}
      style={{ backgroundColor: bg }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.18), transparent 55%)",
        }}
      />
      <div className="relative font-arabic">
        <div className="flex items-start justify-between gap-4">
          <div className={`text-xs tracking-[0.3em] uppercase ${sub} font-arabic`}>{qEn}</div>
          <FlowerIcon color={isDarkText ? "#2c2c2c" : "#e8d7b4"} small animated />
        </div>

        <div dir="rtl" className={`mt-4 text-xl font-semibold ${fg} font-arabic`}>
          {qAr}
        </div>

        <div dir="rtl" className={`mt-3 text-sm leading-relaxed ${sub} font-arabic`}>
          {a}
        </div>
      </div>

      <div className={`relative mt-6 flex items-center justify-between ${sub} font-arabic`}>
        <div className="text-xs tracking-[0.25em] uppercase font-arabic">Details</div>
        <div className="text-lg leading-none font-arabic">→</div>
      </div>
    </motion.div>
  );
}

/* ==================== ADDED: FOOTER ==================== */

function Footer(): JSX.Element {
  return (
    <motion.footer
      variants={sectionVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="w-full flex justify-center px-2 sm:px-8 pb-10 font-arabic">
      <div className="w-full max-w-250 border-t border-white/10 pt-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10">
          {/* Brand */}
          <motion.div
            variants={cardVariants}
            className="p-6 border border-white/10 bg-[#0b0b0b] font-arabic">
            <div className="flex items-center justify-between">
              <div className="text-xs tracking-[0.35em] uppercase text-white/60 font-arabic">
                WEBSCHEMA
              </div>
              <FlowerIcon color="#e8d7b4" small animated />
            </div>

            <div dir="rtl" className="mt-4 text-2xl font-semibold text-[#e8d7b4] font-arabic">
              ويب سكيما
            </div>

            <div className="mt-3 text-sm text-white/70 leading-relaxed font-arabic">
              Minimal grids, clear systems, and modern execution.
            </div>
          </motion.div>

          {/* Links */}
          <motion.div
            variants={cardVariants}
            className="p-6 border border-white/10 bg-[#0b0b0b] font-arabic">
            <div className="text-xs tracking-[0.35em] uppercase text-white/60 font-arabic">
              Links
            </div>

            <ul className="mt-5 space-y-3 text-sm text-white/75 font-arabic">
              <li className="flex items-center justify-between border-b border-white/10 pb-2 font-arabic">
                <span dir="rtl" className="font-arabic">
                  الرئيسية
                </span>
                <span className="text-white/40 font-arabic">→</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-2 font-arabic">
                <span dir="rtl" className="font-arabic">
                  نبذة
                </span>
                <span className="text-white/40 font-arabic">→</span>
              </li>
              <li className="flex items-center justify-between border-b border-white/10 pb-2 font-arabic">
                <span dir="rtl" className="font-arabic">
                  تواصل
                </span>
                <span className="text-white/40 font-arabic">→</span>
              </li>
              <li className="flex items-center justify-between font-arabic">
                <span dir="rtl" className="font-arabic">
                  المعرض
                </span>
                <span className="text-white/40 font-arabic">→</span>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            variants={cardVariants}
            className="p-6 border border-white/10 bg-[#0b0b0b] font-arabic">
            <div className="text-xs tracking-[0.35em] uppercase text-white/60 font-arabic">
              Contact
            </div>

            <div className="mt-5 space-y-3 text-sm text-white/75 font-arabic">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 font-arabic">
                <span className="font-arabic">Email</span>
                <span className="text-white/60 font-arabic">webschema@outlook.com</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2 font-arabic">
                <span className="font-arabic">Phone</span>
                <span className="text-white/60 font-arabic">+965 98909936</span>
              </div>
              <div className="flex items-center justify-between font-arabic">
                <span className="font-arabic">Instagram</span>
                <span className="text-white/60 font-arabic">@webschema</span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between text-white/50 font-arabic">
              <div className="text-xs tracking-[0.25em] uppercase font-arabic">
                © {new Date().getFullYear()}
              </div>
              <FlowerIcon color="#e8d7b4" small animated />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={headerRowVariants}
          className="mt-8 text-center text-xs text-white/40 tracking-[0.3em] uppercase font-arabic">
          Built with love
        </motion.div>
      </div>
    </motion.footer>
  );
}

/* -------------------- LEFT MENU -------------------- */

function MenuPanel(): JSX.Element {
  return (
    <div className="w-full h-full flex flex-col justify-between text-[#2c2c2c] font-arabic">
      <div className="flex items-center justify-between">
        <div className="text-sm tracking-[0.3em] uppercase opacity-90 font-arabic">Menu</div>
        <FlowerIcon color="#8b0015" small animated />
      </div>

      <div className="mt-10 flex-1 flex flex-col justify-center">
        <ul className="space-y-5 text-xl font-semibold font-arabic">
          <li className="flex items-center justify-between border-b border-black/20 pb-3 font-arabic">
            <span className="text-xl opacity-70 font-arabic">الرئيسية</span>
          </li>
          <li className="flex items-center justify-between border-b border-black/20 pb-3 font-arabic">
            <span className="text-xl opacity-70 font-arabic">نبذة</span>
          </li>
          <li className="flex items-center justify-between border-b border-black/20 pb-3 font-arabic">
            <span className="text-xl opacity-70 font-arabic">تواصل</span>
          </li>
          <li className="flex items-center justify-between font-arabic">
            <span className="text-xl opacity-70 font-arabic">المعرض</span>
          </li>
        </ul>
      </div>

      <div className="pt-8 border-t border-black/20 text-xs opacity-80 font-arabic">
        <div className="tracking-wide font-arabic"> WEBSCHEMA</div>
        <div className="mt-1 opacity-70 font-arabic">© {new Date().getFullYear()}</div>
      </div>
    </div>
  );
}

/* -------------------- ABOUT / CONTACT CARDS -------------------- */

function InfoCard({ title, subtitle }: InfoCardProps): JSX.Element {
  return (
    <div className="text-center text-[#e8d7b4] font-arabic">
      <div className="flex items-center justify-center gap-3 font-arabic">
        <FlowerIcon color="#e8d7b4" small animated />
        <div className="text-4xl font-semibold tracking-wide font-arabic">{title}</div>
      </div>

      <div dir="rtl" className="mt-3 text-2xl opacity-90 font-arabic">
        {subtitle}
      </div>

      <div className="mt-6 text-xs leading-relaxed opacity-80 max-w-55 mx-auto whitespace-pre-line font-arabic">
        {title === "About"
          ? "A minimal brand grid inspired by traditional motifs, presenting identity tiles in a bento layout."
          : "Email: webschema@outlook.com\nPhone: +965 98909936\nInstagram: @webschema"}
      </div>
    </div>
  );
}

/* -------------------- Brand Text -------------------- */

function BrandText({ dark = false, large = false }: BrandTextProps): JSX.Element {
  const textColor = dark ? "text-[#2c2c2c]" : "text-[#e8d7b4]";

  return (
    <div className={`text-center ${textColor} font-arabic`}>
      <div dir="rtl" className={`${large ? "text-4xl" : "text-5xl"} font-semibold font-arabic`}>
        ويب سكيما
      </div>

      <div
        className={`${large ? "text-2xl mt-4" : "text-lg mt-2"} tracking-wide font-arabic`}
        style={{ fontFamily: "serif" }}>
        WEBSCHEMA
      </div>

      <div className="mt-4 flex justify-center">
        <FlowerIcon color={dark ? "#2c2c2c" : "#e8d7b4"} small animated />
      </div>
    </div>
  );
}

/* -------------------- Flower Icon (Animated) -------------------- */

function FlowerIcon({ color = "#000", small = false }: FlowerIconProps): JSX.Element {
  const size = small ? "w-8 h-8" : "w-20 h-20";
  const petal = small ? "w-2.5 h-5" : "w-3 h-6";

  return (
    <div className={`relative ${size} flex items-center justify-center`}>
      {[0, 45, 90, 135].map((rotate, i) => (
        <div
          key={i}
          className={`absolute ${petal}`}
          style={{
            backgroundColor: color,
            transform: `rotate(${rotate}deg)`,
            clipPath: "polygon(50% 0%, 100% 100%, 50% 80%, 0% 100%)",
          }}
        />
      ))}
    </div>
  );
}
