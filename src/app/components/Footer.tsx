const navLinks = [
  { label: "Главная", href: "#home" },
  { label: "О компании", href: "#about" },
  { label: "Каталог", href: "#catalog" },
  { label: "Контакты", href: "#contact" },
];

const catalogLinks = [
  "Меловая добавка-наполнитель",
  "Концентраты для изоляции кабеля",
  "Цветные концентраты",
  "Чёрные концентраты",
  "Белые концентраты",
  "Термостабилизатор",
  "Светостабилизатор",
  "Скользящая добавка",
];

export function Footer() {
  return (
    <footer style={{ background: "#0F1A2D" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_2fr_2fr] gap-12 mb-14">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "#FF6B35" }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="3" fill="white" />
                  <circle cx="10" cy="3.5" r="2" fill="white" opacity="0.7" />
                  <circle cx="10" cy="16.5" r="2" fill="white" opacity="0.7" />
                  <circle cx="3.5" cy="6.75" r="2" fill="white" opacity="0.7" />
                  <circle cx="16.5" cy="6.75" r="2" fill="white" opacity="0.7" />
                  <circle cx="3.5" cy="13.25" r="2" fill="white" opacity="0.7" />
                  <circle cx="16.5" cy="13.25" r="2" fill="white" opacity="0.7" />
                </svg>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "Manrope, sans-serif",
                    fontWeight: 800,
                    fontSize: "20px",
                    color: "white",
                  }}
                >
                  SABA
                </div>
                <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", fontWeight: 500, letterSpacing: "0.05em" }}>
                  by Tayfun Plastik
                </div>
              </div>
            </div>
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.7,
                maxWidth: "260px",
              }}
            >
              Производим полимерные суперконцентраты-мастербатчи и функциональные
              добавки для индустрии переработки пластмасс с 2004 года.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div
              className="mb-5"
              style={{
                fontFamily: "Manrope, sans-serif",
                fontWeight: 700,
                fontSize: "13px",
                color: "white",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Навигация
            </div>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "14px",
                      color: "rgba(255,255,255,0.5)",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLAnchorElement).style.color = "#FF6B35";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLAnchorElement).style.color = "rgba(255,255,255,0.5)";
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Catalog */}
          <div>
            <div
              className="mb-5"
              style={{
                fontFamily: "Manrope, sans-serif",
                fontWeight: 700,
                fontSize: "13px",
                color: "white",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Каталог
            </div>
            <ul className="grid grid-cols-1 gap-3">
              {catalogLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#catalog"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.5)",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLAnchorElement).style.color = "#FF6B35";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLAnchorElement).style.color = "rgba(255,255,255,0.5)";
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <div
              className="mb-5"
              style={{
                fontFamily: "Manrope, sans-serif",
                fontWeight: 700,
                fontSize: "13px",
                color: "white",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Контакты
            </div>
            <div className="flex flex-col gap-3">
              <div
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.5)",
                  lineHeight: 1.6,
                }}
              >
                г. Ташкент, Яккасарайский район<br />
                ул. Бабура, 73а
              </div>
              {["+998 71 283 56 99", "+998 71 283 57 99", "+998 98 310 16 15"].map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  style={{
                    fontFamily: "Manrope, sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.6)",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLAnchorElement).style.color = "#FF6B35";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLAnchorElement).style.color = "rgba(255,255,255,0.6)";
                  }}
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            © {new Date().getFullYear()} ООО «Tayfun Plastik». Все права защищены.
          </div>
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            Республика Узбекистан
          </div>
        </div>
      </div>
    </footer>
  );
}
