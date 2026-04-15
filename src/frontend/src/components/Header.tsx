import { Menu, X, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import type { Language } from "../i18n/translations";

interface HeaderProps {
  openSignUp: () => void;
}

export default function Header({ openSignUp }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();

  const navLinks = [
    { labelKey: "nav_home" as const, href: "#home" },
    { labelKey: "nav_discover" as const, href: "#key-points" },
    { labelKey: "nav_workflow" as const, href: "#workflow" },
    { labelKey: "nav_dashboard" as const, href: "#dashboard" },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const langOptions: { code: Language; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "hi", label: "HI" },
  ];

  return (
    <>
      {/* Sticky orange header */}
      <header
        className="sticky top-0 z-50 shadow-card-elevated"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.61 0.23 38), oklch(0.67 0.21 44))",
        }}
        data-ocid="header"
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.2)" }}
              >
                <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-white font-display font-bold text-xl tracking-tight">
                AthVeda
              </span>
            </div>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              data-ocid="nav.list"
            >
              {navLinks.map((link) => (
                <button
                  key={link.labelKey}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white/90 hover:text-white hover:bg-white/15 transition-smooth"
                  data-ocid={`nav.${link.labelKey.replace("nav_", "")}.link`}
                >
                  {t(link.labelKey)}
                </button>
              ))}
            </nav>

            {/* Right side: lang toggle + CTA */}
            <div className="hidden md:flex items-center gap-2">
              {/* Language pills */}
              <div
                className="flex items-center rounded-xl overflow-hidden border"
                style={{ borderColor: "rgba(255,255,255,0.3)" }}
              >
                {langOptions.map(({ code, label }) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLanguage(code)}
                    className="px-3 py-1.5 text-xs font-bold transition-smooth"
                    style={{
                      background:
                        language === code ? "white" : "rgba(255,255,255,0.15)",
                      color:
                        language === code ? "oklch(0.61 0.23 38)" : "white",
                    }}
                    data-ocid={`header.lang_${code}_toggle`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={openSignUp}
                className="px-5 py-2 rounded-xl bg-white text-sm font-semibold transition-smooth hover:bg-white/90 hover:shadow-card-elevated"
                style={{ color: "oklch(0.61 0.23 38)" }}
                data-ocid="header.cta_button"
              >
                {t("hero_cta_getstarted")}
              </button>
            </div>

            {/* Mobile: lang toggle + hamburger */}
            <div className="md:hidden flex items-center gap-2">
              {/* Language pills mobile */}
              <div
                className="flex items-center rounded-lg overflow-hidden border"
                style={{ borderColor: "rgba(255,255,255,0.3)" }}
              >
                {langOptions.map(({ code, label }) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLanguage(code)}
                    className="px-2.5 py-1 text-xs font-bold transition-smooth"
                    style={{
                      background:
                        language === code ? "white" : "rgba(255,255,255,0.15)",
                      color:
                        language === code ? "oklch(0.61 0.23 38)" : "white",
                    }}
                    data-ocid={`header.mobile_lang_${code}_toggle`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="p-2 rounded-lg text-white/90 hover:bg-white/15 transition-smooth"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                data-ocid="header.menu_toggle"
              >
                {menuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden border-t border-white/20 px-4 py-3 flex flex-col gap-1"
            data-ocid="header.mobile_menu"
          >
            {navLinks.map((link) => (
              <button
                key={link.labelKey}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="text-left px-4 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-white/15 transition-smooth"
                data-ocid={`nav.mobile.${link.labelKey.replace("nav_", "")}.link`}
              >
                {t(link.labelKey)}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openSignUp();
              }}
              className="mt-2 px-4 py-2.5 rounded-xl bg-white text-sm font-semibold"
              style={{ color: "oklch(0.61 0.23 38)" }}
              data-ocid="header.mobile_cta_button"
            >
              {t("hero_cta_getstarted")}
            </button>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.61 0.23 38) 0%, oklch(0.67 0.21 44) 40%, oklch(0.75 0.15 55) 100%)",
        }}
        data-ocid="hero.section"
      >
        {/* Decorative circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20"
            style={{
              background:
                "radial-gradient(circle, oklch(0.9 0.1 70), transparent)",
            }}
          />
          <div
            className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full opacity-15"
            style={{
              background:
                "radial-gradient(circle, oklch(0.8 0.15 145), transparent)",
            }}
          />
        </div>

        <div className="container mx-auto px-4 lg:px-8 py-16 md:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-semibold"
                style={{ background: "rgba(255,255,255,0.2)", color: "white" }}
              >
                <Zap className="w-4 h-4" />
                {t("hero_badge")}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-5">
                {t("hero_title_line1")}
                <br />
                <span style={{ color: "oklch(0.95 0.12 85)" }}>
                  {t("hero_title_line2")}
                </span>
                <br />
                {t("hero_title_line3")}
              </h1>
              <p className="text-white/85 text-lg leading-relaxed mb-8 max-w-lg">
                {t("hero_tagline")}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="px-6 py-3 rounded-xl font-semibold text-sm transition-smooth hover:shadow-card-elevated hover:-translate-y-0.5"
                  style={{ background: "white", color: "oklch(0.61 0.23 38)" }}
                  onClick={() =>
                    document
                      .querySelector("#key-points")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  data-ocid="hero.explore_button"
                >
                  {t("hero_cta_explore")}
                </button>
                <button
                  type="button"
                  className="px-6 py-3 rounded-xl font-semibold text-sm border-2 border-white/50 text-white hover:bg-white/15 transition-smooth"
                  onClick={() =>
                    document
                      .querySelector("#workflow")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  data-ocid="hero.workflow_button"
                >
                  {t("hero_cta_workflow")}
                </button>
                <button
                  type="button"
                  onClick={openSignUp}
                  className="px-6 py-3 rounded-xl font-semibold text-sm transition-smooth hover:shadow-card-elevated hover:-translate-y-0.5"
                  style={{
                    background: "oklch(0.55 0.16 145)",
                    color: "white",
                  }}
                  data-ocid="hero.signup_button"
                >
                  {t("hero_cta_getstarted")}
                </button>
              </div>

              {/* Stats strip */}
              <div className="flex flex-wrap gap-6 mt-10">
                {[
                  { value: "12,840+", labelKey: "hero_stat_athletes" as const },
                  { value: "340+", labelKey: "hero_stat_coaches" as const },
                  {
                    value: "520+",
                    labelKey: "hero_stat_opportunities" as const,
                  },
                ].map((stat) => (
                  <div key={stat.labelKey}>
                    <div className="text-2xl font-bold text-white">
                      {stat.value}
                    </div>
                    <div className="text-white/70 text-sm">
                      {t(stat.labelKey)}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: hero image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="hidden lg:flex justify-center"
            >
              <div
                className="rounded-3xl overflow-hidden shadow-card-elevated"
                style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}
              >
                <img
                  src="/assets/generated/hero-athlete.dim_1200x600.jpg"
                  alt="AthVeda platform dashboard preview"
                  className="w-full max-w-lg object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
            preserveAspectRatio="none"
            style={{ height: "40px" }}
            aria-hidden="true"
          >
            <path
              d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z"
              fill="#FFF8F0"
            />
          </svg>
        </div>
      </section>
    </>
  );
}
