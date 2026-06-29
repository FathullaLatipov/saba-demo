import { motion } from "motion/react";

const stats = [
  {
    value: "2004",
    label: "Founded",
    description: "Two decades of continuous production experience",
  },
  {
    value: "Turkey & EU",
    label: "Equipment Origin",
    description: "Automated production lines from European suppliers",
  },
  {
    value: "12+",
    label: "Product Categories",
    description: "Full-spectrum masterbatch and additive portfolio",
  },
  {
    value: "Flexible",
    label: "Pricing Policy",
    description: "Optimal balance of price, quality, and reliability",
  },
];

export function StatsSection() {
  return (
    <section style={{ background: "#1A2B4C" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center lg:text-left"
            >
              <div
                style={{
                  fontFamily: "Manrope, sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(28px, 3vw, 40px)",
                  color: "#FF6B35",
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                  marginBottom: "6px",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "Manrope, sans-serif",
                  fontWeight: 700,
                  fontSize: "14px",
                  color: "white",
                  marginBottom: "6px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.5)",
                  lineHeight: 1.5,
                }}
              >
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
