import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface Product {
  id: number;
  title: string;
  description: string;
  color: string;
  tag: string;
  photo: string;
  photoAlt: string;
}

const products: Product[] = [
  {
    id: 1,
    title: "Saba Product Line",
    description:
      "Complete range of masterbatch super-concentrates for all major polymer processing applications.",
    color: "#1A2B4C",
    tag: "Full Range",
    photo: "https://images.unsplash.com/photo-1722293865547-83b349c7d094?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Colorful polymer masterbatch granules",
  },
  {
    id: 2,
    title: "Chalk-Filled Additive",
    description:
      "CaCO₃-based white filler concentrate for cost reduction and improved mechanical properties.",
    color: "#64748B",
    tag: "Filler",
    photo: "https://images.unsplash.com/photo-1693996045463-6ea86d10a2e7?w=600&h=360&fit=crop&auto=format",
    photoAlt: "White calcium carbonate powder",
  },
  {
    id: 3,
    title: "Cable Insulation Concentrates",
    description:
      "Tested and approved at UzbekKabel. Engineered for reliable coloring in electrical cable applications.",
    color: "#D97706",
    tag: "Certified",
    photo: "https://images.unsplash.com/photo-1761507320645-b11a00bfcc34?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Colorful bundle of electrical wires and cables",
  },
  {
    id: 4,
    title: "Chalk & Talc-Filled Concentrates",
    description:
      "Combined mineral filler concentrates for enhanced stiffness, surface finish, and dimensional stability.",
    color: "#6B7280",
    tag: "Mineral",
    photo: "https://images.unsplash.com/photo-1737098140591-f0988ae7e15a?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Fine white mineral powder",
  },
  {
    id: 5,
    title: "Combined Slip & Anti-Block",
    description:
      "Dual-function additive concentrate reducing film friction while preventing layer adhesion in packaging.",
    color: "#0D9488",
    tag: "Dual-Function",
    photo: "https://images.unsplash.com/photo-1606037150583-fb842a55bae7?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Polyethylene plastic film packaging",
  },
  {
    id: 6,
    title: "Anti-Block Additive Concentrate",
    description:
      "Prevents polyolefin film layers from sticking together during winding, storage, and converting.",
    color: "#7C3AED",
    tag: "Film",
    photo: "https://images.unsplash.com/photo-1722293865590-fe6ba983f1fe?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Polymer granule concentrate beads",
  },
  {
    id: 7,
    title: "Slip Additive Concentrate",
    description:
      "Reduces coefficient of friction in LDPE, LLDPE, and BOPP films for improved machine runnability.",
    color: "#0891B2",
    tag: "Film",
    photo: "https://images.unsplash.com/photo-1722293865504-40756ae19edd?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Masterbatch pellets concentrate beads",
  },
  {
    id: 8,
    title: "Heat Stabilizer Concentrate",
    description:
      "Thermal protection additive for PVC and polyolefin processing — guards against degradation at elevated temperatures.",
    color: "#DC2626",
    tag: "Thermal",
    photo: "https://images.unsplash.com/photo-1510772314292-9c0ad420734a?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Flame representing thermal heat stabilization",
  },
  {
    id: 9,
    title: "Light Stabilizer Concentrates",
    description:
      "HALS-based UV protection masterbatch for outdoor applications and long-term weathering resistance.",
    color: "#CA8A04",
    tag: "UV Protection",
    photo: "https://images.unsplash.com/photo-1779630220926-4aca9a677806?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Outdoor wooden structure against blue sky — UV stabilizer application",
  },
  {
    id: 10,
    title: "Color Concentrates",
    description:
      "Custom-matched color masterbatches in any RAL or Pantone shade for injection molding, film, and extrusion.",
    color: "#BE185D",
    tag: "Custom Color",
    photo: "https://images.unsplash.com/photo-1558470598-a5dda9640f68?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Vibrant colorful pigment smoke powder",
  },
  {
    id: 11,
    title: "Black Concentrates",
    description:
      "High-loading carbon black masterbatch for UV protection, deep color depth, and electrical performance.",
    color: "#111827",
    tag: "Carbon Black",
    photo: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Deep black carbon material texture",
  },
  {
    id: 12,
    title: "White Concentrates",
    description:
      "High-opacity TiO₂ masterbatch for maximum whiteness and brightness in film, injection, and fiber.",
    color: "#374151",
    tag: "TiO₂",
    photo: "https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Pure white mineral powder texture",
  },
];

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl overflow-hidden cursor-pointer flex flex-col border"
      style={{
        background: "#ffffff",
        borderColor: hovered ? `${product.color}30` : "rgba(0,0,0,0.07)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        boxShadow: hovered
          ? `0 20px 48px rgba(0,0,0,0.12), 0 0 0 1px ${product.color}20`
          : "0 1px 3px rgba(0,0,0,0.04)",
        transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {/* Photo */}
      <div className="relative overflow-hidden" style={{ height: "180px", flexShrink: 0 }}>
        <img
          src={product.photo}
          alt={product.photoAlt}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.06)" : "scale(1)" }}
        />
        {/* overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: `linear-gradient(to bottom, transparent 40%, ${product.color}CC 100%)`,
            opacity: hovered ? 0.7 : 0.5,
          }}
        />
        {/* Tag badge */}
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full"
          style={{
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(8px)",
            fontFamily: "Manrope, sans-serif",
            fontWeight: 700,
            fontSize: "11px",
            color: product.color,
            letterSpacing: "0.04em",
          }}
        >
          {product.tag}
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3
          className="mb-2"
          style={{
            fontFamily: "Manrope, sans-serif",
            fontWeight: 700,
            fontSize: "15px",
            color: "#1A2B4C",
            lineHeight: 1.35,
          }}
        >
          {product.title}
        </h3>

        <p
          className="mb-4 flex-1"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            color: "#6B7280",
            lineHeight: 1.6,
          }}
        >
          {product.description}
        </p>

        <div
          className="flex items-center gap-1.5"
          style={{
            fontFamily: "Manrope, sans-serif",
            fontWeight: 700,
            fontSize: "13px",
            color: product.color,
          }}
        >
          Learn more
          <ArrowRight
            size={13}
            style={{
              transition: "transform 0.2s",
              transform: hovered ? "translateX(4px)" : "translateX(0)",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function ProductsSection() {
  return (
    <section id="catalog" className="py-24 lg:py-32" style={{ background: "#FAFAFA" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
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
            Product Catalog
          </div>
          <h2
            className="mb-4"
            style={{
              fontFamily: "Manrope, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(32px, 4vw, 52px)",
              color: "#1A2B4C",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Our Masterbatch Solutions
          </h2>
          <p
            className="max-w-[520px] mx-auto"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "17px",
              color: "#6B7280",
              lineHeight: 1.6,
            }}
          >
            Twelve specialized product families covering the full spectrum of
            polymer coloring and functional modification.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center mt-14"
        >
          <p
            className="mb-6"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", color: "#6B7280" }}
          >
            Need a custom formulation or technical specification?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg group"
            style={{
              background: "#1A2B4C",
              fontFamily: "Manrope, sans-serif",
              fontWeight: 700,
              fontSize: "15px",
            }}
          >
            Request a Technical Consultation
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
