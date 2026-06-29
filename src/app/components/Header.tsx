import { useState, useEffect } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "Главная", href: "#home" },
  { label: "О компании", href: "#about" },
  { label: "Каталог", href: "#catalog" },
  { label: "Контакты", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["home", "about", "catalog", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18" style={{ height: "72px" }}>
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "#FF6B35" }}>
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
                className="leading-none tracking-tight"
                style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: "20px", color: "#1A2B4C" }}
              >
                SABA
              </div>
              <div style={{ fontSize: "10px", color: "#6B7280", fontWeight: 500, letterSpacing: "0.05em" }}>
                by Tayfun Plastik
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === link.href.slice(1)
                    ? "text-[#1A2B4C] bg-[#1A2B4C]/8"
                    : "text-[#6B7280] hover:text-[#1A2B4C] hover:bg-[#1A2B4C]/5"
                }`}
                style={{ fontFamily: "Manrope, sans-serif" }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+998712835699"
              className="flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#1A2B4C] transition-colors"
              style={{ fontFamily: "Manrope, sans-serif" }}
            >
              <Phone size={14} strokeWidth={2} />
              +998 71 283 56 99
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-xl text-sm text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-px active:translate-y-0"
              style={{ background: "#FF6B35", fontFamily: "Manrope, sans-serif", fontWeight: 700 }}
            >
              Связаться с нами
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-[#1A2B4C] hover:bg-[#1A2B4C]/5 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Открыть меню"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white border-t border-[#f3f4f6] overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-lg text-[#1A2B4C] hover:bg-[#1A2B4C]/5 transition-colors"
                  style={{ fontFamily: "Manrope, sans-serif", fontWeight: 600, fontSize: "15px" }}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 pt-3 border-t border-[#f3f4f6] flex flex-col gap-3">
                <a
                  href="tel:+998712835699"
                  className="flex items-center gap-2 px-4 py-3 text-[#6B7280]"
                  style={{ fontFamily: "Manrope, sans-serif", fontSize: "14px" }}
                >
                  <Phone size={14} />
                  +998 71 283 56 99
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mx-4 py-3 rounded-xl text-center text-white"
                  style={{ background: "#FF6B35", fontFamily: "Manrope, sans-serif", fontWeight: 700 }}
                >
                  Contact Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
