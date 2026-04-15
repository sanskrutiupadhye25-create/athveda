import {
  Activity,
  Award,
  Briefcase,
  Cpu,
  Database,
  Upload,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import type { TranslationKey } from "../i18n/translations";

interface WorkflowStepDef {
  number: string;
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  gradientStyle: React.CSSProperties;
  textColor: string;
}

const stepDefs: WorkflowStepDef[] = [
  {
    number: "01",
    icon: Upload,
    titleKey: "workflow_step1",
    descKey: "workflow_step1_desc",
    gradientStyle: {
      background:
        "linear-gradient(135deg, oklch(0.61 0.23 38), oklch(0.65 0.2 44))",
    },
    textColor: "oklch(0.61 0.23 38)",
  },
  {
    number: "02",
    icon: Database,
    titleKey: "workflow_step2",
    descKey: "workflow_step2_desc",
    gradientStyle: {
      background:
        "linear-gradient(135deg, oklch(0.65 0.2 55), oklch(0.68 0.18 65))",
    },
    textColor: "oklch(0.65 0.2 55)",
  },
  {
    number: "03",
    icon: Cpu,
    titleKey: "workflow_step3",
    descKey: "workflow_step3_desc",
    gradientStyle: {
      background:
        "linear-gradient(135deg, oklch(0.68 0.17 70), oklch(0.7 0.16 80))",
    },
    textColor: "oklch(0.68 0.17 70)",
  },
  {
    number: "04",
    icon: Users,
    titleKey: "workflow_step4",
    descKey: "workflow_step4_desc",
    gradientStyle: {
      background:
        "linear-gradient(135deg, oklch(0.7 0.16 90), oklch(0.72 0.15 100))",
    },
    textColor: "oklch(0.7 0.16 90)",
  },
  {
    number: "05",
    icon: Activity,
    titleKey: "workflow_step5",
    descKey: "workflow_step5_desc",
    gradientStyle: {
      background:
        "linear-gradient(135deg, oklch(0.68 0.14 130), oklch(0.66 0.14 145))",
    },
    textColor: "oklch(0.68 0.14 130)",
  },
  {
    number: "06",
    icon: Award,
    titleKey: "workflow_step6",
    descKey: "workflow_step6_desc",
    gradientStyle: {
      background:
        "linear-gradient(135deg, oklch(0.62 0.13 160), oklch(0.6 0.12 175))",
    },
    textColor: "oklch(0.62 0.13 160)",
  },
  {
    number: "07",
    icon: Briefcase,
    titleKey: "workflow_step7",
    descKey: "workflow_step7_desc",
    gradientStyle: {
      background:
        "linear-gradient(135deg, oklch(0.58 0.12 185), oklch(0.55 0.14 200))",
    },
    textColor: "oklch(0.55 0.14 200)",
  },
];

export default function Workflow() {
  const { t } = useLanguage();

  return (
    <section
      id="workflow"
      className="py-20 px-4"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.95 0.015 40), oklch(0.96 0.01 50))",
      }}
      data-ocid="workflow.section"
    >
      <div className="container mx-auto max-w-7xl">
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
              background: "oklch(0.6 0.12 185 / 0.1)",
              borderColor: "oklch(0.6 0.12 185 / 0.3)",
              color: "oklch(0.5 0.14 185)",
            }}
          >
            {t("section_workflow_badge")}
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            {t("section_workflow")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("section_workflow_subtitle")}
          </p>
        </motion.div>

        {/* Desktop: horizontal flow */}
        <div className="hidden lg:block overflow-x-auto pb-4">
          <div
            className="flex items-start gap-0 min-w-max mx-auto"
            style={{ width: "fit-content" }}
          >
            {stepDefs.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center"
                  data-ocid={`workflow.step.${index + 1}`}
                >
                  {/* Step card */}
                  <div className="w-44 flex flex-col items-center text-center">
                    {/* Number badge */}
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-card-soft mb-3"
                      style={step.gradientStyle}
                    >
                      {step.number}
                    </div>
                    {/* Icon */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 shadow-xs"
                      style={{ background: `${step.textColor}18` }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: step.textColor }}
                        strokeWidth={2}
                      />
                    </div>
                    <h3 className="font-semibold text-sm text-foreground mb-2 leading-tight">
                      {t(step.titleKey)}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {t(step.descKey)}
                    </p>
                  </div>

                  {/* Arrow connector */}
                  {index < stepDefs.length - 1 && (
                    <div
                      className="flex-shrink-0 mx-1 flex items-center"
                      style={{ marginTop: "-60px" }}
                    >
                      <svg
                        width="28"
                        height="16"
                        viewBox="0 0 28 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M0 8 L22 8 M18 4 L26 8 L18 12"
                          stroke={`oklch(0.7 0.15 ${55 + index * 20})`}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile: stacked */}
        <div
          className="lg:hidden flex flex-col gap-4"
          data-ocid="workflow.mobile.list"
        >
          {stepDefs.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="flex items-start gap-4 p-4 rounded-2xl bg-card shadow-card-soft border border-border"
                data-ocid={`workflow.mobile.step.${index + 1}`}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-card-soft flex-shrink-0"
                  style={step.gradientStyle}
                >
                  {step.number}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color: step.textColor }}
                      strokeWidth={2}
                    />
                    <h3 className="font-semibold text-sm text-foreground">
                      {t(step.titleKey)}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {t(step.descKey)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
