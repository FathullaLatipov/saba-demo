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
    title: "Линейка продукции Saba",
    description:
      "Полный ассортимент суперконцентратов-мастербатчей для всех основных областей переработки полимеров.",
    color: "#1A2B4C",
    tag: "Весь ассортимент",
    photo: "https://images.unsplash.com/photo-1722293865547-83b349c7d094?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Цветные гранулы полимерного мастербатча",
  },
  {
    id: 2,
    title: "Меловая добавка-наполнитель",
    description:
      "Концентрат белого наполнителя на основе CaCO₃ для снижения себестоимости и улучшения механических свойств.",
    color: "#64748B",
    tag: "Наполнитель",
    photo: "https://images.unsplash.com/photo-1693996045463-6ea86d10a2e7?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Белый порошок карбоната кальция",
  },
  {
    id: 3,
    title: "Концентраты для изоляции кабеля",
    description:
      "Протестированы и одобрены в UzbekKabel. Разработаны для надёжного окрашивания в производстве электрических кабелей.",
    color: "#D97706",
    tag: "Сертифицировано",
    photo: "https://images.unsplash.com/photo-1761507320645-b11a00bfcc34?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Цветной пучок электрических проводов и кабелей",
  },
  {
    id: 4,
    title: "Концентраты с мелом и тальком",
    description:
      "Комбинированные минеральные концентраты-наполнители для повышения жёсткости, качества поверхности и стабильности размеров.",
    color: "#6B7280",
    tag: "Минеральные",
    photo: "https://images.unsplash.com/photo-1737098140591-f0988ae7e15a?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Тонкий белый минеральный порошок",
  },
  {
    id: 5,
    title: "Скользящая и антиблокирующая добавка",
    description:
      "Концентрат двойного действия: снижает трение плёнки и предотвращает слипание слоёв в упаковке.",
    color: "#0D9488",
    tag: "Двойное действие",
    photo: "https://images.unsplash.com/photo-1606037150583-fb842a55bae7?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Упаковка из полиэтиленовой плёнки",
  },
  {
    id: 6,
    title: "Антиблокирующий концентрат",
    description:
      "Предотвращает слипание слоёв полиолефиновой плёнки при намотке, хранении и переработке.",
    color: "#7C3AED",
    tag: "Плёнка",
    photo: "https://images.unsplash.com/photo-1722293865590-fe6ba983f1fe?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Гранулы полимерного концентрата",
  },
  {
    id: 7,
    title: "Скользящий концентрат",
    description:
      "Снижает коэффициент трения в плёнках LDPE, LLDPE и BOPP для лучшей работы оборудования.",
    color: "#0891B2",
    tag: "Плёнка",
    photo: "https://images.unsplash.com/photo-1722293865504-40756ae19edd?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Гранулы мастербатча",
  },
  {
    id: 8,
    title: "Термостабилизирующий концентрат",
    description:
      "Добавка термозащиты для переработки ПВХ и полиолефинов — защищает от деструкции при повышенных температурах.",
    color: "#DC2626",
    tag: "Термозащита",
    photo: "https://images.unsplash.com/photo-1510772314292-9c0ad420734a?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Пламя как символ термостабилизации",
  },
  {
    id: 9,
    title: "Светостабилизирующие концентраты",
    description:
      "Мастербатч УФ-защиты на основе HALS для наружного применения и долговременной стойкости к атмосферным воздействиям.",
    color: "#CA8A04",
    tag: "УФ-защита",
    photo: "https://images.unsplash.com/photo-1779630220926-4aca9a677806?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Наружная деревянная конструкция на фоне голубого неба — применение УФ-стабилизатора",
  },
  {
    id: 10,
    title: "Цветные концентраты",
    description:
      "Мастербатчи под индивидуальный подбор цвета в любом оттенке RAL или Pantone для литья, плёнки и экструзии.",
    color: "#BE185D",
    tag: "Подбор цвета",
    photo: "https://images.unsplash.com/photo-1558470598-a5dda9640f68?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Яркий цветной пигментный порошок",
  },
  {
    id: 11,
    title: "Чёрные концентраты",
    description:
      "Мастербатч с высоким содержанием технического углерода для УФ-защиты, глубокого цвета и электрических свойств.",
    color: "#111827",
    tag: "Техуглерод",
    photo: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Текстура глубокого чёрного углеродного материала",
  },
  {
    id: 12,
    title: "Белые концентраты",
    description:
      "Высокоукрывистый мастербатч на основе TiO₂ для максимальной белизны и яркости в плёнке, литье и волокне.",
    color: "#374151",
    tag: "TiO₂",
    photo: "https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=600&h=360&fit=crop&auto=format",
    photoAlt: "Текстура чисто-белого минерального порошка",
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
          Подробнее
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
            Каталог продукции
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
            Наши решения на мастербатчах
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
            Двенадцать специализированных продуктовых линеек, охватывающих весь
            спектр окрашивания и функциональной модификации полимеров.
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
            Нужна индивидуальная рецептура или технические характеристики?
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
            Запросить техническую консультацию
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
