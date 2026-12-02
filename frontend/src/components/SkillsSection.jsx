import { motion } from "framer-motion";
import { Code2, ShieldCheck, Users, Languages } from "lucide-react";

const PILLAR_ICONS = {
  technical: Code2,
  risk: ShieldCheck,
  leadership: Users,
};

const CIRCUMFERENCE = 2 * Math.PI * 40; // r = 40 -> ~251.327

export default function SkillsSection({ sections, skills, lang }) {
  return (
    <section id="skills" className="pt-16 pb-20 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto relative z-10">
      <header className="mb-14 md:mb-16">
        <h2 className="font-display-xl text-[32px] sm:text-[44px] md:text-[58px] font-bold text-on-surface mb-4 uppercase leading-tight">
          {sections.skillsTitlePrefix}{" "}
          <span className="text-tertiary italic">{sections.skillsTitleAccent}</span>
        </h2>
        <p className="font-body-lg text-[15px] sm:text-[18px] text-on-surface-variant max-w-2xl leading-relaxed">
          {sections.skillsSubtitle}
        </p>
      </header>

      {/* 3 Staggered Radial Progress Pillars (from visual_skills_page Stitch Screen) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-7 mb-16 pt-4">
        {skills.pillars.map((pillar, pIdx) => {
          const Icon = PILLAR_ICONS[pillar.id] || Code2;
          const colorClass =
            pillar.accent === "tertiary"
              ? "text-tertiary"
              : pillar.accent === "secondary"
              ? "text-secondary"
              : "text-primary";

          return (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: pIdx * 0.1 }}
              className={`glass-panel glow-edge rounded-2xl p-6 sm:p-7 relative flex flex-col items-center ${
                pIdx === 1 ? "md:translate-y-6" : ""
              }`}
            >
              <div className="absolute -top-5 bg-surface-container-high px-4 py-1.5 rounded-full border border-outline-variant shadow-lg flex items-center gap-2">
                <Icon className={`w-4 h-4 ${colorClass}`} />
                <span className="font-label-caps text-[12px] text-on-surface uppercase font-semibold">
                  {pillar.title}
                </span>
              </div>

              <div className="w-full mt-6 space-y-5">
                {pillar.rings.map((ring) => {
                  const dashOffset = CIRCUMFERENCE * (1 - ring.score / 100);
                  return (
                    <div key={ring.label} className="flex items-center gap-4">
                      <div className="relative w-14 h-14 shrink-0">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                          <circle
                            className="text-surface-container-highest stroke-current"
                            cx="50"
                            cy="50"
                            fill="transparent"
                            r="40"
                            strokeWidth="8"
                          />
                          <motion.circle
                            className={`${colorClass} progress-ring__circle stroke-current`}
                            cx="50"
                            cy="50"
                            fill="transparent"
                            r="40"
                            strokeDasharray={CIRCUMFERENCE}
                            initial={{ strokeDashoffset: CIRCUMFERENCE }}
                            whileInView={{ strokeDashoffset: dashOffset }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.1, ease: "easeOut" }}
                            strokeLinecap="round"
                            strokeWidth="8"
                          />
                        </svg>
                        <span
                          className={`absolute inset-0 flex items-center justify-center font-label-caps text-[13px] font-bold ${colorClass}`}
                        >
                          {ring.score}
                        </span>
                      </div>
                      <div className="font-body-md text-[14px] sm:text-[15px] font-medium text-on-surface leading-snug">
                        {ring.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Categorized Hard Skills, Soft Skills & Languages */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-7 border border-white/10">
          <h3 className="font-label-caps text-xs uppercase tracking-widest text-tertiary font-bold mb-4">
            {lang === "id" ? "Keahlian Teknis & Analitik" : "Technical & Analytical Toolkit"}
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.hardSkills.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-xl bg-surface-container/80 border border-white/10 text-xs sm:text-[13px] text-on-surface hover:border-tertiary/50 transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass-card rounded-2xl p-6 sm:p-7 border border-white/10">
            <h3 className="font-label-caps text-xs uppercase tracking-widest text-secondary font-bold mb-4">
              {lang === "id" ? "Soft Skills & Kepemimpinan" : "Soft Skills & Core Strengths"}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.softSkills.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-xl bg-surface-container/80 border border-white/10 text-xs sm:text-[13px] text-on-surface-variant"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 sm:p-6 border border-white/10 flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 font-label-caps text-xs uppercase tracking-widest text-tertiary font-bold">
              <Languages className="w-4 h-4" />
              {lang === "id" ? "Bahasa" : "Languages"}
            </span>
            <div className="flex flex-wrap gap-3">
              {skills.languages.map((l) => (
                <div
                  key={l.name}
                  className="px-3 py-1 rounded-full bg-surface-container border border-white/10 text-xs"
                >
                  <span className="text-on-surface font-semibold">{l.name}</span>{" "}
                  <span className="text-tertiary font-mono">({l.level})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
