import { CheckCircle, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import type { TranslationKey } from "../i18n/translations";

const existingProblemKeys: TranslationKey[] = [
  "our_idea_existing1",
  "our_idea_existing2",
  "our_idea_existing3",
  "our_idea_existing4",
  "our_idea_existing5",
  "our_idea_existing6",
];

const advantageKeys: TranslationKey[] = [
  "our_idea_advantage1",
  "our_idea_advantage2",
  "our_idea_advantage3",
  "our_idea_advantage4",
  "our_idea_advantage5",
  "our_idea_advantage6",
];

interface OurIdeaProps {
  openSignUp: () => void;
}

export default function OurIdea({ openSignUp }: OurIdeaProps) {
  const { t } = useLanguage();

  return (
    <section
      id="our-idea"
      className="py-20 px-4"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.96 0.015 40), oklch(0.97 0.01 55))",
      }}
      data-ocid="our-idea.section"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
            style={{
              background: "oklch(0.55 0.16 145 / 0.1)",
              borderColor: "oklch(0.55 0.16 145 / 0.3)",
              color: "oklch(0.48 0.16 145)",
            }}
          >
            {t("our_idea_badge")}
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            {t("section_our_idea")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("our_idea_subtitle")}
          </p>
        </motion.div>

        {/* Two-column comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Existing Solutions */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl p-7 border shadow-card-soft"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.97 0.03 25 / 0.8), oklch(0.96 0.04 30 / 0.6))",
              borderColor: "oklch(0.55 0.22 25 / 0.2)",
            }}
            data-ocid="our-idea.existing.card"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(0.55 0.22 25 / 0.1)" }}
              >
                <XCircle
                  className="w-5 h-5"
                  style={{ color: "oklch(0.55 0.22 25)" }}
                  strokeWidth={2}
                />
              </div>
              <h3 className="text-lg font-bold text-foreground">
                {t("our_idea_existing_title")}
              </h3>
            </div>
            <ul
              className="flex flex-col gap-4"
              data-ocid="our-idea.existing.list"
            >
              {existingProblemKeys.map((key, i) => (
                <motion.li
                  key={key}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3"
                  data-ocid={`our-idea.existing.item.${i + 1}`}
                >
                  <div
                    className="w-5 h-5 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center"
                    style={{ background: "oklch(0.55 0.22 25 / 0.15)" }}
                  >
                    <XCircle
                      className="w-3 h-3"
                      style={{ color: "oklch(0.55 0.22 25)" }}
                      strokeWidth={2.5}
                    />
                  </div>
                  <span className="text-sm text-foreground/80 leading-relaxed">
                    {t(key)}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Advantages */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl p-7 border shadow-card-soft"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.97 0.02 145 / 0.8), oklch(0.96 0.03 155 / 0.6))",
              borderColor: "oklch(0.55 0.16 145 / 0.2)",
            }}
            data-ocid="our-idea.advantages.card"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(0.55 0.16 145 / 0.12)" }}
              >
                <CheckCircle
                  className="w-5 h-5"
                  style={{ color: "oklch(0.55 0.16 145)" }}
                  strokeWidth={2}
                />
              </div>
              <h3 className="text-lg font-bold text-foreground">
                {t("our_idea_advantages_title")}
              </h3>
            </div>
            <ul
              className="flex flex-col gap-4"
              data-ocid="our-idea.advantages.list"
            >
              {advantageKeys.map((key, i) => (
                <motion.li
                  key={key}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3"
                  data-ocid={`our-idea.advantages.item.${i + 1}`}
                >
                  <div
                    className="w-5 h-5 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center"
                    style={{ background: "oklch(0.55 0.16 145 / 0.15)" }}
                  >
                    <CheckCircle
                      className="w-3 h-3"
                      style={{ color: "oklch(0.55 0.16 145)" }}
                      strokeWidth={2.5}
                    />
                  </div>
                  <span className="text-sm text-foreground/85 leading-relaxed">
                    {t(key)}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 rounded-3xl p-8 text-center"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.61 0.23 38), oklch(0.65 0.2 44))",
          }}
        >
          <h3 className="text-2xl font-bold text-white mb-2">
            {t("our_idea_cta_heading")}
          </h3>
          <p className="text-white/80 mb-6 max-w-xl mx-auto text-sm">
            {t("our_idea_cta_subtitle")}
          </p>
          <button
            type="button"
            onClick={openSignUp}
            className="px-8 py-3 rounded-xl bg-white font-semibold text-sm transition-smooth hover:shadow-card-elevated hover:-translate-y-0.5"
            style={{ color: "oklch(0.61 0.23 38)" }}
            data-ocid="our-idea.cta_button"
          >
            {t("our_idea_cta_button")}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
