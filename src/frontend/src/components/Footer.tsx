import { Zap } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import type { TranslationKey } from "../i18n/translations";

const navLinks: { key: TranslationKey; ocid: string }[] = [
  { key: "footer_about", ocid: "footer.about.link" },
  { key: "footer_privacy", ocid: "footer.privacy.link" },
  { key: "footer_terms", ocid: "footer.terms.link" },
  { key: "footer_contact", ocid: "footer.contact.link" },
];

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "athveda")}`;

  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      {/* Orange accent line */}
      <div
        className="h-1 w-full"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.61 0.23 38), oklch(0.72 0.18 85), oklch(0.55 0.16 145), oklch(0.6 0.12 185))",
        }}
      />

      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.61 0.23 38), oklch(0.67 0.21 44))",
              }}
            >
              <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-bold text-foreground text-base">AthVeda</div>
              <div className="text-xs text-muted-foreground">
                {t("footer_tagline")}
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            {navLinks.map(({ key, ocid }) => (
              <button
                type="button"
                key={key}
                className="hover:text-foreground transition-smooth"
                data-ocid={ocid}
              >
                {t(key)}
              </button>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs text-muted-foreground text-center md:text-right">
            © {year}. Built with love using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-smooth underline underline-offset-2"
              style={{ color: "oklch(0.61 0.23 38)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
