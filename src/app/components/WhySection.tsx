import { motion } from "motion/react";
import { Cpu, BadgeDollarSign, Globe2, ShieldCheck } from "lucide-react";

const advantages = [
  {
    icon: Cpu,
    title: "Modern Production Equipment",
    description:
      "Automated manufacturing lines sourced from Turkey and leading European suppliers ensure consistent batch quality and precise formulation control.",
    color: "#1A2B4C",
    bg: "#EFF4FF",
  },
  {
    icon: BadgeDollarSign,
    title: "Flexible Pricing Policy",
    description:
      "We maintain the optimal balance between price and quality — giving small and large processors alike access to premium-grade masterbatch at competitive cost.",
    color: "#FF6B35",
    bg: "#FFF4EF",
  },
  {
    icon: Globe2,
    title: "Regional Distribution Network",
    description:
      "Established supply chain across Uzbekistan and Central Asia ensures timely delivery to customers throughout the region.",
    color: "#0D9488",
    bg: "#F0FDFA",
  },
  {
    icon: ShieldCheck,
    title: "Independently Tested & Certified",
    description:
      "Our cable insulation color concentrates have been tested and approved at UzbekKabel, one of the region's most demanding production environments.",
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
              Why Tayfun Plastik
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
              Built for Industrial Scale
            </h2>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "16px",
                color: "#6B7280",
                lineHeight: 1.65,
              }}
            >
              From small converters to large-scale manufacturers — we
              deliver the same precision, consistency, and service.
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
