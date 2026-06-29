import { motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";

const tags = [
  "Светостабилизаторы",
  "Антиоксиданты",
  "Антипирены",
  "Антистатики",
  "Антиблокирующие добавки",
  "Скользящие добавки",
  "Зародышеобразователи",
  "Термостабилизаторы",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(160deg, #ffffff 0%, #f5f7fb 100%)" }}
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#1A2B4C 1px, transparent 1px), linear-gradient(90deg, #1A2B4C 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Background blob */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-[0.06] pointer-events-none"
        style={{
          background: "radial-gradient(circle, #FF6B35 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-8 w-full py-32 lg:py-0" style={{ paddingTop: "120px", paddingBottom: "80px" }}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <div>
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border"
              style={{
                background: "#fff4ef",
                borderColor: "rgba(255,107,53,0.2)",
                color: "#FF6B35",
                fontFamily: "Manrope, sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.04em",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-[#FF6B35] animate-pulse" />
              Решения на основе полимерных мастербатчей
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mb-6"
              style={{
                fontFamily: "Manrope, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(40px, 5vw, 64px)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "#1A2B4C",
              }}
            >
              Суперконцентраты для{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #FF6B35, #FF9A1F)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                полимерной промышленности
              </span>
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mb-8 max-w-[520px]"
              style={{
                fontSize: "18px",
                lineHeight: 1.65,
                color: "#4B5563",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Производим красители и функциональные добавки с 2004 года.
              Нам доверяют ведущие производители пластмасс в Узбекистане и
              Центральной Азии.
            </motion.p>

            {/* Tags */}
            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-2 mb-10"
            >
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full border"
                  style={{
                    background: "#f9fafb",
                    borderColor: "rgba(26,43,76,0.12)",
                    color: "#374151",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 group"
                style={{
                  background: "#FF6B35",
                  fontFamily: "Manrope, sans-serif",
                  fontWeight: 700,
                  fontSize: "15px",
                  boxShadow: "0 4px 24px rgba(255,107,53,0.3)",
                }}
              >
                Смотреть каталог
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border-2 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A2B4C]/5"
                style={{
                  borderColor: "#1A2B4C",
                  color: "#1A2B4C",
                  fontFamily: "Manrope, sans-serif",
                  fontWeight: 700,
                  fontSize: "15px",
                }}
              >
                Связаться с нами
              </a>
            </motion.div>
          </div>

          {/* Right column — visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Outer glow ring */}
            <div
              className="absolute w-[480px] h-[480px] rounded-full opacity-20"
              style={{
                background: "radial-gradient(circle, #FF6B35 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />

            {/* Main image container */}
            <div
              className="relative w-[420px] h-[420px] rounded-3xl overflow-hidden"
              style={{
                boxShadow: "0 40px 80px rgba(26,43,76,0.2), 0 0 0 1px rgba(26,43,76,0.08)",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1722293865547-83b349c7d094?w=840&h=840&fit=crop&auto=format"
                alt="Цветные гранулы полимерного мастербатча"
                className="w-full h-full object-cover"
              />
              {/* Overlay for mood */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(26,43,76,0.15) 0%, transparent 60%)",
                }}
              />
            </div>

            {/* Floating badge — years */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="absolute -bottom-4 -left-6 px-5 py-4 rounded-2xl flex items-center gap-3"
              style={{
                background: "#1A2B4C",
                boxShadow: "0 16px 40px rgba(26,43,76,0.3)",
              }}
            >
              <div
                className="text-white"
                style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: "28px", lineHeight: 1 }}
              >
                20+
              </div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "12px", fontFamily: "Inter, sans-serif", lineHeight: 1.3 }}>
                лет на<br />рынке
              </div>
            </motion.div>

            {/* Floating badge — certified */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="absolute -top-4 -right-4 px-4 py-3 rounded-2xl"
              style={{
                background: "white",
                boxShadow: "0 16px 40px rgba(26,43,76,0.12)",
                border: "1px solid rgba(26,43,76,0.08)",
              }}
            >
              <div
                style={{
                  fontFamily: "Manrope, sans-serif",
                  fontWeight: 700,
                  fontSize: "13px",
                  color: "#1A2B4C",
                }}
              >
                ✓ Сертифицировано UzbekKabel
              </div>
              <div style={{ fontSize: "11px", color: "#6B7280", fontFamily: "Inter, sans-serif" }}>
                Протестировано и одобрено
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#9CA3AF]"
      >
        <span style={{ fontSize: "11px", fontFamily: "Inter, sans-serif", letterSpacing: "0.08em" }}>
          ВНИЗ
        </span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
