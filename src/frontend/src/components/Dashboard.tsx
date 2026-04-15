import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Award, Briefcase, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";
import {
  CartesianGrid,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useLanguage } from "../context/LanguageContext";

const performanceData = [
  { month: "Nov", score: 62, national: 58 },
  { month: "Dec", score: 68, national: 60 },
  { month: "Jan", score: 72, national: 61 },
  { month: "Feb", score: 75, national: 63 },
  { month: "Mar", score: 81, national: 64 },
  { month: "Apr", score: 88, national: 66 },
];

const radarData = [
  { skill: "Speed", value: 85 },
  { skill: "Endurance", value: 72 },
  { skill: "Technique", value: 90 },
  { skill: "Mental", value: 78 },
  { skill: "Agility", value: 82 },
  { skill: "Strength", value: 68 },
];

const topAthletes = [
  {
    initials: "RS",
    name: "Ravi Sharma",
    sport: "Athletics",
    score: 94,
    trend: "+3",
  },
  {
    initials: "PK",
    name: "Priya Kumari",
    sport: "Wrestling",
    score: 91,
    trend: "+5",
  },
  {
    initials: "AY",
    name: "Arjun Yadav",
    sport: "Kabaddi",
    score: 88,
    trend: "+2",
  },
  {
    initials: "SM",
    name: "Sunita Meena",
    sport: "Boxing",
    score: 86,
    trend: "+4",
  },
  {
    initials: "DT",
    name: "Dinesh Thakur",
    sport: "Archery",
    score: 83,
    trend: "+1",
  },
];

const kpiMetrics = [
  { labelKey: "Speed", value: 85, color: "oklch(0.61 0.23 38)" },
  { labelKey: "Endurance", value: 72, color: "oklch(0.55 0.15 185)" },
  { labelKey: "Technique", value: 90, color: "oklch(0.55 0.16 145)" },
  { labelKey: "Mental", value: 78, color: "oklch(0.62 0.19 85)" },
];

export default function Dashboard() {
  const { t } = useLanguage();

  const statCards = [
    {
      icon: Users,
      label: t("dashboard_stat_athletes"),
      value: "12,840",
      change: t("dashboard_stat_athletes_change"),
      color: "oklch(0.61 0.23 38)",
    },
    {
      icon: Award,
      label: t("dashboard_stat_coaches"),
      value: "340",
      change: t("dashboard_stat_coaches_change"),
      color: "oklch(0.55 0.15 185)",
    },
    {
      icon: Briefcase,
      label: t("dashboard_stat_opportunities"),
      value: "520",
      change: t("dashboard_stat_opportunities_change"),
      color: "oklch(0.55 0.16 145)",
    },
  ];

  return (
    <section
      id="dashboard"
      className="py-20 px-4"
      data-ocid="dashboard.section"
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
              background: "oklch(0.55 0.16 145 / 0.1)",
              borderColor: "oklch(0.55 0.16 145 / 0.3)",
              color: "oklch(0.48 0.16 145)",
            }}
          >
            <TrendingUp className="w-4 h-4" />
            {t("dashboard_live_analytics")}
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            {t("dashboard_platform_title")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("dashboard_live_desc")}
          </p>
        </motion.div>

        {/* Dashboard card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-border shadow-card-elevated overflow-hidden bg-card"
          data-ocid="dashboard.card"
        >
          {/* Dashboard top bar */}
          <div
            className="px-5 py-3 border-b border-border flex items-center justify-between"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.61 0.23 38 / 0.06), oklch(0.55 0.15 185 / 0.04))",
            }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: "oklch(0.61 0.23 38)" }}
              />
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: "oklch(0.72 0.18 85)" }}
              />
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: "oklch(0.55 0.16 145)" }}
              />
              <span className="ml-3 text-sm font-medium text-muted-foreground">
                AthVeda Analytics — Live Dashboard
              </span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {t("dashboard_updated")}
            </Badge>
          </div>

          {/* Stat cards row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 border-b border-border">
            {statCards.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-border bg-background shadow-xs"
                  data-ocid={`dashboard.stat.${i + 1}`}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${stat.color}18` }}
                  >
                    <Icon
                      className="w-6 h-6"
                      style={{ color: stat.color }}
                      strokeWidth={1.8}
                    />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </div>
                    <div
                      className="text-xs mt-0.5"
                      style={{ color: "oklch(0.55 0.16 145)" }}
                    >
                      {stat.change}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Main panels */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-border">
            {/* Left: Top Athletes */}
            <div className="p-5" data-ocid="dashboard.athletes.panel">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2 text-sm">
                <Award
                  className="w-4 h-4"
                  style={{ color: "oklch(0.62 0.19 85)" }}
                />
                {t("dashboard_top_performers")}
              </h3>
              <div
                className="flex flex-col gap-3"
                data-ocid="dashboard.athletes.list"
              >
                {topAthletes.map((athlete, i) => (
                  <div
                    key={athlete.name}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted/50 transition-smooth"
                    data-ocid={`dashboard.athlete.${i + 1}`}
                  >
                    <div className="text-xs font-bold w-5 text-muted-foreground">
                      {i + 1}
                    </div>
                    <Avatar className="w-9 h-9 flex-shrink-0">
                      <AvatarFallback
                        className="text-xs font-bold text-white"
                        style={{
                          background: `oklch(${0.61 - i * 0.03} ${0.22 - i * 0.01} ${38 + i * 30})`,
                        }}
                      >
                        {athlete.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">
                        {athlete.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {athlete.sport}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-0.5">
                      <span
                        className="text-sm font-bold"
                        style={{ color: "oklch(0.61 0.23 38)" }}
                      >
                        {athlete.score}
                      </span>
                      <span
                        className="text-xs font-medium"
                        style={{ color: "oklch(0.55 0.16 145)" }}
                      >
                        {athlete.trend}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Center: Line chart */}
            <div className="p-5" data-ocid="dashboard.chart.panel">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2 text-sm">
                <TrendingUp
                  className="w-4 h-4"
                  style={{ color: "oklch(0.55 0.15 185)" }}
                />
                {t("dashboard_perf_trend")}
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart
                  data={performanceData}
                  margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.91 0.01 35)"
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: "oklch(0.5 0.01 30)" }}
                  />
                  <YAxis tick={{ fontSize: 11, fill: "oklch(0.5 0.01 30)" }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid oklch(0.91 0.01 35)",
                      fontSize: "12px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    name="Your Athletes"
                    stroke="oklch(0.61 0.23 38)"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "oklch(0.61 0.23 38)" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="national"
                    name="National Avg"
                    stroke="oklch(0.6 0.12 185)"
                    strokeWidth={2}
                    strokeDasharray="4 2"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>

              {/* KPI bars */}
              <div className="mt-5 flex flex-col gap-2.5">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                  {t("dashboard_kpi_breakdown")}
                </p>
                {kpiMetrics.map((kpi) => (
                  <div key={kpi.labelKey} className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground w-16 flex-shrink-0">
                      {kpi.labelKey}
                    </span>
                    <div className="flex-1">
                      <Progress
                        value={kpi.value}
                        className="h-2"
                        style={
                          {
                            "--progress-foreground": kpi.color,
                          } as React.CSSProperties
                        }
                      />
                    </div>
                    <span className="text-xs font-semibold text-foreground w-8 text-right">
                      {kpi.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Radar chart */}
            <div className="p-5" data-ocid="dashboard.radar.panel">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2 text-sm">
                <Users
                  className="w-4 h-4"
                  style={{ color: "oklch(0.55 0.16 145)" }}
                />
                {t("dashboard_skills_profile")}
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="oklch(0.91 0.01 35)" />
                  <PolarAngleAxis
                    dataKey="skill"
                    tick={{ fontSize: 10, fill: "oklch(0.5 0.01 30)" }}
                  />
                  <Radar
                    name="Skills"
                    dataKey="value"
                    stroke="oklch(0.61 0.23 38)"
                    fill="oklch(0.61 0.23 38)"
                    fillOpacity={0.15}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>

              {/* Insight callout */}
              <div
                className="mt-4 p-3 rounded-xl border"
                style={{
                  background: "oklch(0.61 0.23 38 / 0.06)",
                  borderColor: "oklch(0.61 0.23 38 / 0.2)",
                }}
              >
                <p
                  className="text-xs font-semibold mb-1"
                  style={{ color: "oklch(0.61 0.23 38)" }}
                >
                  {t("dashboard_ai_insight")}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {t("dashboard_insight_text")}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
