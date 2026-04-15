import { RotateCcw, TrendingUp, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

type Sport =
  | "Cricket"
  | "Football"
  | "Athletics"
  | "Wrestling"
  | "Kabaddi"
  | "Hockey"
  | "Badminton";

interface FormState {
  name: string;
  age: string;
  sport: Sport | "";
  height: string;
  weight: string;
  speed: string;
  endurance: number;
}

const INITIAL_FORM: FormState = {
  name: "",
  age: "",
  sport: "",
  height: "",
  weight: "",
  speed: "",
  endurance: 5,
};

function calculateScore(form: FormState): number {
  const speed = Number(form.speed);
  const endurance = form.endurance;
  const height = Number(form.height);
  const weight = Number(form.weight);
  const age = Number(form.age);

  const raw =
    speed * 2 +
    endurance * 5 +
    (height > 170 ? 5 : 0) +
    (weight > 50 && weight < 100 ? 5 : 0) +
    (age >= 15 && age <= 25 ? 10 : age <= 30 ? 5 : 0);

  return Math.max(0, Math.min(100, Math.round(raw * (80 / 30))));
}

type BadgeLabelKey =
  | "demo_excellent"
  | "demo_very_good"
  | "demo_good"
  | "demo_below_average";
type MsgKey =
  | "demo_msg_excellent"
  | "demo_msg_very_good"
  | "demo_msg_good"
  | "demo_msg_below";

interface ScoreTier {
  labelKey: BadgeLabelKey;
  msgKey: MsgKey;
  badgeColor: string;
  ringColor: string;
  scoreColor: string;
}

function getScoreTier(score: number): ScoreTier {
  if (score >= 85) {
    return {
      labelKey: "demo_excellent",
      msgKey: "demo_msg_excellent",
      badgeColor: "oklch(0.50 0.16 145)",
      ringColor: "oklch(0.50 0.16 145 / 0.18)",
      scoreColor: "oklch(0.40 0.17 145)",
    };
  }
  if (score >= 70) {
    return {
      labelKey: "demo_very_good",
      msgKey: "demo_msg_very_good",
      badgeColor: "oklch(0.50 0.15 185)",
      ringColor: "oklch(0.50 0.15 185 / 0.18)",
      scoreColor: "oklch(0.40 0.15 185)",
    };
  }
  if (score >= 50) {
    return {
      labelKey: "demo_good",
      msgKey: "demo_msg_good",
      badgeColor: "oklch(0.58 0.18 85)",
      ringColor: "oklch(0.58 0.18 85 / 0.18)",
      scoreColor: "oklch(0.48 0.18 85)",
    };
  }
  return {
    labelKey: "demo_below_average",
    msgKey: "demo_msg_below",
    badgeColor: "oklch(0.50 0.22 25)",
    ringColor: "oklch(0.50 0.22 25 / 0.18)",
    scoreColor: "oklch(0.40 0.22 25)",
  };
}

type SportLabelKey =
  | "demo_sport_cricket"
  | "demo_sport_football"
  | "demo_sport_athletics"
  | "demo_sport_wrestling"
  | "demo_sport_kabaddi"
  | "demo_sport_hockey"
  | "demo_sport_badminton";

const SPORTS: { value: Sport; labelKey: SportLabelKey }[] = [
  { value: "Cricket", labelKey: "demo_sport_cricket" },
  { value: "Football", labelKey: "demo_sport_football" },
  { value: "Athletics", labelKey: "demo_sport_athletics" },
  { value: "Wrestling", labelKey: "demo_sport_wrestling" },
  { value: "Kabaddi", labelKey: "demo_sport_kabaddi" },
  { value: "Hockey", labelKey: "demo_sport_hockey" },
  { value: "Badminton", labelKey: "demo_sport_badminton" },
];

export default function AiDemo() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [score, setScore] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setScore(calculateScore(form));
  };

  const handleClear = () => {
    setForm(INITIAL_FORM);
    setScore(null);
  };

  const tier = score !== null ? getScoreTier(score) : null;

  const inputBase =
    "w-full px-4 py-2.5 rounded-xl border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-smooth";
  const labelBase = "block text-sm font-medium text-foreground mb-1.5";

  return (
    <section
      id="ai-demo"
      className="py-20 px-4 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(155deg, oklch(0.97 0.04 40) 0%, oklch(0.94 0.06 38) 50%, oklch(0.97 0.03 55) 100%)",
      }}
      data-ocid="aidemo.section"
    >
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.65 0.22 40), transparent 70%)",
          transform: "translate(40%, -40%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-15 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.6 0.12 185), transparent 70%)",
          transform: "translate(-40%, 40%)",
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto max-w-3xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
            style={{
              background: "oklch(0.61 0.23 38 / 0.10)",
              borderColor: "oklch(0.61 0.23 38 / 0.28)",
              color: "oklch(0.50 0.23 38)",
            }}
          >
            <Zap className="w-4 h-4" aria-hidden="true" />
            {t("interactive_demo")}
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            {t("demo_section_title")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            {t("demo_section_desc")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="rounded-3xl border border-border bg-card shadow-subtle p-6 md:p-10"
        >
          <form onSubmit={handleSubmit} data-ocid="aidemo.form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              <div className="sm:col-span-2">
                <label htmlFor="ai-name" className={labelBase}>
                  {t("demo_player_name")}
                </label>
                <input
                  id="ai-name"
                  type="text"
                  className={inputBase}
                  placeholder={t("demo_name_placeholder")}
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  data-ocid="aidemo.name_input"
                />
              </div>

              <div>
                <label htmlFor="ai-age" className={labelBase}>
                  {t("demo_age")}
                </label>
                <input
                  id="ai-age"
                  type="number"
                  min={10}
                  max={80}
                  className={inputBase}
                  placeholder="e.g. 20"
                  value={form.age}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, age: e.target.value }))
                  }
                  required
                  data-ocid="aidemo.age_input"
                />
              </div>

              <div>
                <label htmlFor="ai-sport" className={labelBase}>
                  {t("demo_sport")}
                </label>
                <select
                  id="ai-sport"
                  className={inputBase}
                  value={form.sport}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, sport: e.target.value as Sport }))
                  }
                  required
                  data-ocid="aidemo.sport_select"
                >
                  <option value="" disabled>
                    — Select —
                  </option>
                  {SPORTS.map((s) => (
                    <option key={s.value} value={s.value}>
                      {t(s.labelKey)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="ai-height" className={labelBase}>
                  {t("demo_height")}
                </label>
                <input
                  id="ai-height"
                  type="number"
                  min={100}
                  max={250}
                  className={inputBase}
                  placeholder="e.g. 175"
                  value={form.height}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, height: e.target.value }))
                  }
                  required
                  data-ocid="aidemo.height_input"
                />
              </div>

              <div>
                <label htmlFor="ai-weight" className={labelBase}>
                  {t("demo_weight")}
                </label>
                <input
                  id="ai-weight"
                  type="number"
                  min={30}
                  max={150}
                  className={inputBase}
                  placeholder="e.g. 70"
                  value={form.weight}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, weight: e.target.value }))
                  }
                  required
                  data-ocid="aidemo.weight_input"
                />
              </div>

              <div>
                <label htmlFor="ai-speed" className={labelBase}>
                  {t("demo_speed")}
                </label>
                <input
                  id="ai-speed"
                  type="number"
                  min={0}
                  max={50}
                  step={0.1}
                  className={inputBase}
                  placeholder="e.g. 28"
                  value={form.speed}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, speed: e.target.value }))
                  }
                  required
                  data-ocid="aidemo.speed_input"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ai-endurance" className={labelBase}>
                  {t("demo_endurance")}
                  <span
                    className="ml-2 inline-flex items-center justify-center w-7 h-7 rounded-full text-white text-xs font-bold"
                    style={{ background: "oklch(0.61 0.23 38)" }}
                  >
                    {form.endurance}
                  </span>
                </label>
                <input
                  id="ai-endurance"
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={form.endurance}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      endurance: Number(e.target.value),
                    }))
                  }
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: "oklch(0.61 0.23 38)" }}
                  data-ocid="aidemo.endurance_slider"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1 select-none">
                  <span>1</span>
                  <span>5</span>
                  <span>10</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-smooth hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.61 0.23 38), oklch(0.68 0.20 44))",
                }}
                data-ocid="aidemo.calculate_button"
              >
                <TrendingUp className="w-4 h-4" aria-hidden="true" />
                {t("demo_calculate")}
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium text-sm border border-border text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
                data-ocid="aidemo.clear_button"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                {t("demo_clear")}
              </button>
            </div>
          </form>

          <AnimatePresence>
            {score !== null && tier !== null && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="mt-8 rounded-2xl border p-6 flex flex-col sm:flex-row items-center gap-6"
                style={{
                  background: `linear-gradient(135deg, ${tier.ringColor}, oklch(1 0 0 / 0.6))`,
                  borderColor: tier.badgeColor,
                }}
                data-ocid="aidemo.result_card"
              >
                <div
                  className="flex-shrink-0 w-28 h-28 rounded-full flex flex-col items-center justify-center"
                  style={{
                    background: tier.ringColor,
                    border: `4px solid ${tier.badgeColor}`,
                  }}
                >
                  <span
                    className="text-4xl font-display font-bold leading-none"
                    style={{ color: tier.scoreColor }}
                  >
                    {score}
                  </span>
                  <span
                    className="text-xs font-medium mt-0.5"
                    style={{ color: tier.badgeColor }}
                  >
                    / 100
                  </span>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                    {t("demo_your_score")}
                    {form.name ? ` — ${form.name}` : ""}
                  </p>
                  <div
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold text-white mb-3"
                    style={{ background: tier.badgeColor }}
                  >
                    {t(tier.labelKey)}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(tier.msgKey)}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
