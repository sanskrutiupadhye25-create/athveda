import {
  BarChart2,
  BookOpen,
  Brain,
  Globe,
  Link,
  MessageSquare,
  Star,
  TrendingUp,
  Trophy,
  Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import type { TranslationKey } from "../i18n/translations";

interface KeyPointDef {
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  pillClass: string;
  iconColor: string;
  badgeStyle: React.CSSProperties;
}

const keyPointDefs: KeyPointDef[] = [
  {
    icon: Brain,
    titleKey: "feature_ai_analysis",
    descKey: "feature_ai_analysis_desc",
    pillClass: "pill-orange",
    iconColor: "oklch(0.61 0.23 38)",
    badgeStyle: {
      background: "oklch(0.61 0.23 38 / 0.12)",
      color: "oklch(0.61 0.23 38)",
    },
  },
  {
    icon: Video,
    titleKey: "feature_video_upload",
    descKey: "feature_video_upload_desc",
    pillClass: "pill-blue",
    iconColor: "oklch(0.55 0.15 185)",
    badgeStyle: {
      background: "oklch(0.55 0.15 185 / 0.12)",
      color: "oklch(0.55 0.15 185)",
    },
  },
  {
    icon: MessageSquare,
    titleKey: "feature_coach_feedback",
    descKey: "feature_coach_feedback_desc",
    pillClass: "pill-green",
    iconColor: "oklch(0.55 0.16 145)",
    badgeStyle: {
      background: "oklch(0.55 0.16 145 / 0.12)",
      color: "oklch(0.55 0.16 145)",
    },
  },
  {
    icon: Globe,
    titleKey: "feature_multilingual",
    descKey: "feature_multilingual_desc",
    pillClass: "pill-yellow",
    iconColor: "oklch(0.62 0.19 85)",
    badgeStyle: {
      background: "oklch(0.62 0.19 85 / 0.12)",
      color: "oklch(0.62 0.19 85)",
    },
  },
  {
    icon: BarChart2,
    titleKey: "feature_scoring",
    descKey: "feature_scoring_desc",
    pillClass: "pill-orange",
    iconColor: "oklch(0.61 0.23 38)",
    badgeStyle: {
      background: "oklch(0.61 0.23 38 / 0.12)",
      color: "oklch(0.61 0.23 38)",
    },
  },
  {
    icon: Trophy,
    titleKey: "feature_leaderboard",
    descKey: "feature_leaderboard_desc",
    pillClass: "pill-blue",
    iconColor: "oklch(0.55 0.15 185)",
    badgeStyle: {
      background: "oklch(0.55 0.15 185 / 0.12)",
      color: "oklch(0.55 0.15 185)",
    },
  },
  {
    icon: Star,
    titleKey: "feature_shortlisting",
    descKey: "feature_shortlisting_desc",
    pillClass: "pill-green",
    iconColor: "oklch(0.55 0.16 145)",
    badgeStyle: {
      background: "oklch(0.55 0.16 145 / 0.12)",
      color: "oklch(0.55 0.16 145)",
    },
  },
  {
    icon: Link,
    titleKey: "feature_opportunity",
    descKey: "feature_opportunity_desc",
    pillClass: "pill-yellow",
    iconColor: "oklch(0.62 0.19 85)",
    badgeStyle: {
      background: "oklch(0.62 0.19 85 / 0.12)",
      color: "oklch(0.62 0.19 85)",
    },
  },
  {
    icon: BookOpen,
    titleKey: "feature_inspiration",
    descKey: "feature_inspiration_desc",
    pillClass: "pill-orange",
    iconColor: "oklch(0.61 0.23 38)",
    badgeStyle: {
      background: "oklch(0.61 0.23 38 / 0.12)",
      color: "oklch(0.61 0.23 38)",
    },
  },
  {
    icon: TrendingUp,
    titleKey: "feature_progress",
    descKey: "feature_progress_desc",
    pillClass: "pill-blue",
    iconColor: "oklch(0.55 0.15 185)",
    badgeStyle: {
      background: "oklch(0.55 0.15 185 / 0.12)",
      color: "oklch(0.55 0.15 185)",
    },
  },
];

export default function KeyPoints() {
  const { t } = useLanguage();

  return (
    <section
      id="key-points"
      className="py-20 px-4"
      data-ocid="key-points.section"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section header */}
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
              background: "oklch(0.61 0.23 38 / 0.08)",
              borderColor: "oklch(0.61 0.23 38 / 0.25)",
              color: "oklch(0.61 0.23 38)",
            }}
          >
            {t("section_features_badge")}
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            {t("section_features")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            {t("section_features_subtitle")}
          </p>
        </motion.div>

        {/* Pills grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          data-ocid="key-points.list"
        >
          {keyPointDefs.map((point, index) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                whileHover={{ y: -3, boxShadow: "0 8px 28px rgba(0,0,0,0.1)" }}
                className={`flex items-start gap-4 p-5 rounded-2xl border cursor-default transition-smooth shadow-pill ${point.pillClass}`}
                data-ocid={`key-points.item.${index + 1}`}
              >
                {/* Icon badge */}
                <div
                  className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center shadow-xs"
                  style={point.badgeStyle}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: point.iconColor }}
                    strokeWidth={2}
                  />
                </div>
                {/* Text */}
                <div className="min-w-0">
                  <h3 className="font-semibold text-foreground mb-1 text-sm md:text-base leading-snug">
                    {t(point.titleKey)}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                    {t(point.descKey)}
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
