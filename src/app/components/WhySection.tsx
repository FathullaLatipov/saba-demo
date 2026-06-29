import { motion } from "motion/react";
import { Cpu, BadgeDollarSign, Globe2, ShieldCheck } from "lucide-react";

const advantages = [
  {
    icon: Cpu,
    title: "Современное производственное оборудование",
    description:
      "Автоматизированные производственные линии из Турции и от ведущих европейских поставщиков обеспечивают стабильное качество партий и точный контроль рецептуры.",
    color: "#1A2B4C",
    bg: "#EFF4FF",
  },
  {
    icon: BadgeDollarSign,
    title: "Гибкая ценовая политика",
    description:
      "Мы сохраняем оптимальный баланс между ценой и качеством, открывая доступ к мастербатчам премиум-класса по конкурентной цене как малым, так и крупным переработчикам.",
    color: "#FF6B35",
    bg: "#FFF4EF",
  },
  {
    icon: Globe2,
    title: "Региональная сеть дистрибуции",
    description:
      "Налаженная цепочка поставок по Узбекистану и Центральной Азии обеспечивает своевременную доставку клиентам по всему региону.",
    color: "#0D9488",
    bg: "#F0FDFA",
  },
  {
    icon: ShieldCheck,
    title: "Независимое тестирование и сертификация",
    description:
      "Наши цветные концентраты для изоляции кабеля протестированы и одобрены в UzbekKabel — одном из самых требовательных производств региона.",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
];

export function WhySection() {
  return (
    <section className="py-24 lg:py-32" style={{ background: "#ffffff" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-28"
          >
            <div
              className="inline-block px-4 py-1.5 rounded-full mb-5"
              style={{
                background: "#fff4ef",
                color: "#FF6B35",
                fontFamily: "Manrope, sans-serif",
                fontWeight: 700,
                fontSize: "12px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Почему Tayfun Plastik
            </div>
            <h2
              className="mb-4"
              style={{
                fontFamily: "Manrope, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(32px, 3.5vw, 48px)",
                color: "#1A2B4C",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Создано для промышленных масштабов
            </h2>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "16px",
                color: "#6B7280",
                lineHeight: 1.65,
              }}
            >
              От небольших переработчиков до крупных производителей — мы
              обеспечиваем одинаковую точность, стабильность и сервис.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {advantages.map((adv, i) => {
              const Icon = adv.icon;
              return (
                <motion.div
                  key={adv.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="p-7 rounded-2xl border"
                  style={{
                    borderColor: "rgba(0,0,0,0.07)",
                    background: "#fafafa",
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: adv.bg }}
                  >
                    <Icon size={20} style={{ color: adv.color }} strokeWidth={1.8} />
                  </div>
                  <h3
                    className="mb-3"
                    style={{
                      fontFamily: "Manrope, sans-serif",
                      fontWeight: 700,
                      fontSize: "17px",
                      color: "#1A2B4C",
                      lineHeight: 1.3,
                    }}
                  >
                    {adv.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "14px",
                      color: "#6B7280",
                      lineHeight: 1.65,
                    }}
                  >
                    {adv.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
