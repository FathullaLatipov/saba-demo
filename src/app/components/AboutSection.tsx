import { motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const highlights = [
  "Develops products based on international polymer market trends",
  "Major manufacturing company in Uzbekistan's polymer industry",
  "Production equipment from Turkey and European suppliers",
  "Cable concentrates tested and certified at UzbekKabel",
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32" style={{ background: "#ffffff" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                boxShadow: "0 24px 60px rgba(26,43,76,0.15)",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1717386255773-1e3037c81788?w=1200&h=800&fit=crop&auto=format"
                alt="Tayfun Plastik manufacturing facility"
                className="w-full h-[460px] object-cover"
              />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-4 lg:-right-8 px-6 py-5 rounded-2xl"
              style={{
                background: "#FF6B35",
                boxShadow: "0 20px 50px rgba(255,107,53,0.35)",
              }}
            >
              <div
                style={{
                  fontFamily: "Manrope, sans-serif",
                  fontWeight: 800,
                  fontSize: "32px",
                  color: "white",
                  lineHeight: 1,
                }}
              >
                Saba
              </div>
              <div
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.85)",
                  marginTop: "4px",
                }}
              >
                Brand Since 2004
              </div>
            </motion.div>
          </motion.div>

          {/* Right — text */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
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
                About the Company
              </div>

              <h2
                className="mb-6"
                style={{
                  fontFamily: "Manrope, sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(32px, 3.5vw, 48px)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                  color: "#1A2B4C",
                }}
              >
                A Major Manufacturing Force in Uzbekistan
              </h2>

              <p
                className="mb-6"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "16px",
                  lineHeight: 1.75,
                  color: "#4B5563",
                }}
              >
                Tayfun Plastik LLC has been producing polymer super-concentrated
                colorants and additives under the Saba brand since 2004. The
                company develops its products based on current trends of the
                international polymer materials market, combining advanced
                European production equipment with deep local expertise.
              </p>

              <p
                className="mb-8"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "16px",
                  lineHeight: 1.75,
                  color: "#4B5563",
                }}
              >
                Supplying industrial plastic manufacturers across Uzbekistan and
                the broader Central Asian region, Saba masterbatches are
                recognized for consistent quality and competitive pricing — giving
                processors the confidence to run efficient, high-output
                production.
              </p>

              <ul className="flex flex-col gap-3 mb-8">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      style={{ color: "#FF6B35", flexShrink: 0, marginTop: "2px" }}
                    />
                    <span
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "15px",
                        color: "#374151",
                      }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#catalog"
                className="inline-flex items-center gap-2 group"
                style={{
                  fontFamily: "Manrope, sans-serif",
                  fontWeight: 700,
                  fontSize: "15px",
                  color: "#FF6B35",
                }}
              >
                Explore our product catalog
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
