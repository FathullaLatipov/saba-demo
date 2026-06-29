import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, ArrowRight, CheckCircle2 } from "lucide-react";

const phones = [
  { label: "Main", number: "+998 71 283 56 99" },
  { label: "", number: "+998 71 283 57 99" },
  { label: "Mobile", number: "+998 98 310 16 15" },
  { label: "", number: "+998 71 281 59 89" },
  { label: "", number: "+998 71 215 68 06" },
  { label: "", number: "+998 98 369 09 90" },
];

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%",
    padding: "14px 16px",
    borderRadius: "12px",
    border: `1.5px solid ${focused === field ? "#1A2B4C" : "transparent"}`,
    background: focused === field ? "#ffffff" : "#F3F4F6",
    outline: "none",
    fontFamily: "Inter, sans-serif",
    fontSize: "15px",
    color: "#1A1A1A",
    transition: "all 0.2s",
    boxShadow: focused === field ? "0 0 0 3px rgba(26,43,76,0.08)" : "none",
  });

  return (
    <section id="contact" className="py-24 lg:py-32" style={{ background: "#FAFAFA" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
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
            Get in Touch
          </div>
          <h2
            style={{
              fontFamily: "Manrope, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(32px, 4vw, 52px)",
              color: "#1A2B4C",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Let's Talk Masterbatch
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[5fr_4fr] gap-12 lg:gap-20">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center py-20 rounded-3xl"
                style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.07)" }}
              >
                <CheckCircle2 size={48} style={{ color: "#0D9488", marginBottom: "16px" }} />
                <h3
                  className="mb-2"
                  style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: "24px", color: "#1A2B4C" }}
                >
                  Message Sent!
                </h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", color: "#6B7280" }}>
                  We'll get back to you within one business day.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-3xl flex flex-col gap-5"
                style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.07)" }}
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className="block mb-2"
                      style={{
                        fontFamily: "Manrope, sans-serif",
                        fontWeight: 600,
                        fontSize: "13px",
                        color: "#374151",
                      }}
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Akbar Yusupov"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      style={inputStyle("name")}
                    />
                  </div>
                  <div>
                    <label
                      className="block mb-2"
                      style={{
                        fontFamily: "Manrope, sans-serif",
                        fontWeight: 600,
                        fontSize: "13px",
                        color: "#374151",
                      }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="you@company.com"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      style={inputStyle("email")}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block mb-2"
                    style={{
                      fontFamily: "Manrope, sans-serif",
                      fontWeight: 600,
                      fontSize: "13px",
                      color: "#374151",
                    }}
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Color Concentrate Inquiry"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    onFocus={() => setFocused("subject")}
                    onBlur={() => setFocused(null)}
                    style={inputStyle("subject")}
                  />
                </div>

                <div>
                  <label
                    className="block mb-2"
                    style={{
                      fontFamily: "Manrope, sans-serif",
                      fontWeight: 600,
                      fontSize: "13px",
                      color: "#374151",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    placeholder="Describe your requirements, product interest, or ask a technical question..."
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    style={{ ...inputStyle("message"), resize: "none" }}
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-xl text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg group"
                  style={{
                    background: "#FF6B35",
                    fontFamily: "Manrope, sans-serif",
                    fontWeight: 700,
                    fontSize: "15px",
                    boxShadow: "0 4px 20px rgba(255,107,53,0.25)",
                  }}
                >
                  Send Message
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info + Map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            {/* Address */}
            <div>
              <div className="flex items-start gap-3 mb-2">
                <MapPin size={18} style={{ color: "#FF6B35", marginTop: "2px", flexShrink: 0 }} />
                <div>
                  <div
                    style={{
                      fontFamily: "Manrope, sans-serif",
                      fontWeight: 700,
                      fontSize: "14px",
                      color: "#1A2B4C",
                      marginBottom: "4px",
                    }}
                  >
                    Office Address
                  </div>
                  <div
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "14px",
                      color: "#6B7280",
                      lineHeight: 1.6,
                    }}
                  >
                    Republic of Uzbekistan, Tashkent<br />
                    Yakkasaray district, Bobur St., 73a
                  </div>
                </div>
              </div>
            </div>

            {/* Phones */}
            <div>
              <div className="flex items-start gap-3 mb-3">
                <Phone size={18} style={{ color: "#FF6B35", marginTop: "2px", flexShrink: 0 }} />
                <div
                  style={{
                    fontFamily: "Manrope, sans-serif",
                    fontWeight: 700,
                    fontSize: "14px",
                    color: "#1A2B4C",
                  }}
                >
                  Phone Numbers
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pl-7">
                {phones.map((p) => (
                  <a
                    key={p.number}
                    href={`tel:${p.number.replace(/\s/g, "")}`}
                    className="flex flex-col hover:text-[#FF6B35] transition-colors"
                  >
                    {p.label && (
                      <span
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: "10px",
                          color: "#9CA3AF",
                          letterSpacing: "0.05em",
                          textTransform: "uppercase",
                        }}
                      >
                        {p.label}
                      </span>
                    )}
                    <span
                      style={{
                        fontFamily: "Manrope, sans-serif",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#374151",
                      }}
                    >
                      {p.number}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div
              className="rounded-2xl overflow-hidden flex-1 min-h-[220px] flex items-center justify-center relative"
              style={{ background: "#E5E7EB", minHeight: "220px" }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(26,43,76,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(26,43,76,0.05) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="relative flex flex-col items-center gap-3 text-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "#FF6B35" }}
                >
                  <MapPin size={18} color="white" />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "Manrope, sans-serif",
                      fontWeight: 700,
                      fontSize: "14px",
                      color: "#1A2B4C",
                    }}
                  >
                    Tashkent, Yakkasaray
                  </div>
                  <div
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "12px",
                      color: "#6B7280",
                    }}
                  >
                    Bobur St., 73a
                  </div>
                </div>
                <a
                  href="https://maps.google.com/?q=Tashkent+Yakkasaray+Bobur+73a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg text-white transition-opacity hover:opacity-80"
                  style={{
                    background: "#1A2B4C",
                    fontFamily: "Manrope, sans-serif",
                    fontWeight: 600,
                    fontSize: "12px",
                  }}
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
