import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, FileText, ExternalLink, Briefcase, Wrench } from "lucide-react";

export default function ExperienceSection({
  sections,
  education,
  certificationHighlight,
  experience,
  cvVault,
  lang,
  onSelectMedia,
}) {
  const [activeCertTab, setActiveCertTab] = useState(0);
  const currentCert = certificationHighlight.tabs[activeCertTab] || certificationHighlight.tabs[0];

  return (
    <section id="experience" className="pt-16 pb-16 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative">
      <header className="mb-14 md:mb-20">
        <h2 className="font-display-xl text-[32px] sm:text-[44px] md:text-[58px] font-bold text-on-surface mb-2 uppercase leading-tight">
          {sections.expTitle}
        </h2>
        <p className="font-body-lg text-[15px] md:text-[18px] text-on-surface-variant max-w-2xl">
          {sections.expSubtitle}
        </p>
      </header>

      {/* Education Bento Block (2-Col Mobile-Safe Bento Layout) */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 md:mb-16 glass-card dynamic-neon-frame rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-10 relative overflow-hidden bg-surface-container-low/90 backdrop-blur-xl border border-white/5 shadow-2xl"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary via-tertiary to-primary" />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="w-5 h-5 text-tertiary" />
              <h3 className="font-display-xl text-[24px] sm:text-[30px] md:text-[36px] font-bold text-on-surface tracking-tight uppercase">
                {lang === "id" ? "PENDIDIKAN" : "EDUCATION"}
              </h3>
            </div>
            <h4 className="font-headline-md text-[18px] sm:text-[20px] md:text-[24px] text-primary leading-snug font-semibold">
              {education.institution}
              <span className="text-on-surface-variant font-body-md text-[14px] sm:text-[16px] block sm:inline sm:ml-2">
                — {education.location} | {education.type}
              </span>
            </h4>
          </div>
          <div className="bg-surface-container px-4 sm:px-6 py-1.5 sm:py-2 rounded-full font-label-caps text-tertiary tracking-widest text-[12px] sm:text-[14px] shrink-0 border border-tertiary/25 font-bold shadow-sm">
            {education.year}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
          {/* Left Bento: Academic Details */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5 bg-surface-container/40 rounded-2xl p-5 sm:p-7 border border-white/5">
            <div className="space-y-3">
              <div className="font-body-lg text-[16px] sm:text-[18px] font-bold text-secondary leading-snug">
                {education.degree}
              </div>
              <p className="text-[13px] sm:text-[14px] text-on-surface-variant">
                {education.highSchool}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {education.focusPillars.map((pillar) => (
                  <span
                    key={pillar}
                    className="px-3 py-1 rounded-xl bg-surface-container border border-white/10 text-xs font-medium text-on-surface/90"
                  >
                    {pillar}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="text-[12px] uppercase tracking-wider text-on-surface-variant font-semibold mb-3">
                {lang === "id" ? "Kepemimpinan & Prestasi Kampus:" : "Campus Leadership & Athletics:"}
              </p>
              <ul className="space-y-2">
                {education.awards.map((award) => (
                  <li
                    key={award}
                    className="flex items-start text-on-surface-variant font-body-md text-[13px] sm:text-[15px] leading-relaxed"
                  >
                    <span className="text-tertiary mr-2.5 mt-0.5 shrink-0 text-xs">✦</span>
                    <span>{award}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Bento: 2-Column Side-by-Side Tiles on ALL devices (per Design-02) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-5 items-stretch">
            {/* Tile 1: ENG CV Preview */}
            <div
              onClick={() =>
                onSelectMedia({
                  title: cvVault[0].title,
                  category: "Official ATS Resume",
                  year: "2026",
                  badge: "English Edition",
                  desc: cvVault[0].subtitle,
                  pdf: cvVault[0].file,
                  docx: cvVault[0].docx,
                  type: "document",
                })
              }
              className="w-full aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:h-full rounded-xl sm:rounded-2xl overflow-hidden glass-panel bg-surface-container flex flex-col justify-between p-4 sm:p-5 dynamic-neon-frame cursor-pointer border border-white/10 hover-lift relative group/tile"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-tertiary/15 border border-tertiary/30 text-tertiary text-[10px] font-mono font-bold">
                  ENG
                </span>
                <ExternalLink className="w-4 h-4 text-on-surface-variant group-hover/tile:text-tertiary transition-colors" />
              </div>
              <div className="my-auto py-3 flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-tertiary/10 border border-tertiary/30 flex items-center justify-center text-tertiary">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="font-headline-md text-sm sm:text-base font-bold text-on-surface leading-tight">
                  ATS CV (EN)
                </div>
                <div className="text-[11px] text-on-surface-variant leading-snug">
                  Credit Analyst &amp; BI Specialist
                </div>
              </div>
              <div className="text-[10px] font-mono text-tertiary uppercase tracking-wider text-center pt-2 border-t border-white/10">
                PDF / DOCX Ready
              </div>
            </div>

            {/* Tile 2: IND CV Preview */}
            <div
              onClick={() =>
                onSelectMedia({
                  title: cvVault[1].title,
                  category: "Official ATS Resume",
                  year: "2026",
                  badge: "Indonesian Edition",
                  desc: cvVault[1].subtitle,
                  pdf: cvVault[1].file,
                  docx: cvVault[1].docx,
                  type: "document",
                })
              }
              className="w-full aspect-[3/4] sm:aspect-[4/5] lg:aspect-auto lg:h-full rounded-xl sm:rounded-2xl overflow-hidden glass-panel bg-surface-container flex flex-col justify-between p-4 sm:p-5 dynamic-neon-frame cursor-pointer border border-white/10 hover-lift relative group/tile"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-secondary/15 border border-secondary/30 text-secondary text-[10px] font-mono font-bold">
                  IND
                </span>
                <ExternalLink className="w-4 h-4 text-on-surface-variant group-hover/tile:text-secondary transition-colors" />
              </div>
              <div className="my-auto py-3 flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 border border-secondary/30 flex items-center justify-center text-secondary">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="font-headline-md text-sm sm:text-base font-bold text-on-surface leading-tight">
                  CV ATS (ID)
                </div>
                <div className="text-[11px] text-on-surface-variant leading-snug">
                  Analis Kredit &amp; Intelijen Bisnis
                </div>
              </div>
              <div className="text-[10px] font-mono text-secondary uppercase tracking-wider text-center pt-2 border-t border-white/10">
                PDF / DOCX Ready
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Highlight Certification Block (BNSP + BSDP + Digital Skola/Cisco Switcher) */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="mb-16 md:mb-24 w-full rounded-2xl md:rounded-3xl overflow-hidden glass-card p-5 sm:p-7 md:p-9 dynamic-neon-frame relative bg-surface-container-low/90 border border-white/10"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-tertiary" />

        <div className="flex flex-col lg:flex-row gap-7 items-stretch">
          {/* Left Interactive Credential Card & Switcher */}
          <div className="w-full lg:w-5/12 flex flex-col justify-between gap-4 shrink-0">
            <div className="relative rounded-2xl bg-[#0c1113] border border-white/10 p-6 flex flex-col justify-between min-h-[240px] overflow-hidden">
              <div className="animate-cyber-scan opacity-30" />
              <div className="flex items-center justify-between relative z-10">
                <span className="px-3 py-1 rounded-full bg-tertiary/15 border border-tertiary/30 text-tertiary text-[11px] font-mono uppercase font-bold">
                  {currentCert.badge}
                </span>
                <Award className="w-6 h-6 text-secondary" />
              </div>

              <div className="my-5 relative z-10">
                <div className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider mb-1">
                  {currentCert.issuer}
                </div>
                <div className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface leading-snug">
                  {currentCert.title}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono relative z-10">
                <span className="text-secondary truncate pr-2">{currentCert.code}</span>
                <span className="text-tertiary shrink-0">{currentCert.validity}</span>
              </div>
            </div>

            {/* Switcher Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-xl bg-surface-container/70 border border-white/5 text-[11px] sm:text-xs font-semibold">
              {certificationHighlight.tabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCertTab(idx)}
                  className={`flex-1 min-w-[100px] px-3 py-2 rounded-lg transition-all cursor-pointer ${
                    activeCertTab === idx
                      ? "bg-primary text-background font-bold shadow-sm"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Verified Competency Details */}
          <div className="w-full lg:w-7/12 flex flex-col justify-between gap-4">
            <div>
              <h3 className="font-headline-md text-[20px] sm:text-[24px] font-bold text-on-surface leading-snug">
                {currentCert.title}
              </h3>
              <p className="font-body-md text-[14px] sm:text-[15px] text-on-surface-variant mt-2 leading-relaxed">
                {currentCert.desc}
              </p>
            </div>

            <div className="pt-3 border-t border-white/10">
              <p className="text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold mb-3">
                {lang === "id" ? "Kompetensi & Cakupan Terverifikasi:" : "Verified Competency Pillars:"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentCert.units.map((unit) => (
                  <div
                    key={unit}
                    className="text-[12px] px-3 py-2 rounded-lg bg-surface-container/75 border border-white/5 text-on-surface/90 flex items-center gap-2"
                  >
                    <span className="text-tertiary text-xs shrink-0">✦</span>
                    <span className="leading-snug">{unit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Alternating Career Timeline with Traveling Photon */}
      <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
        <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[2px] timeline-line md:-translate-x-1/2 z-0">
          <div className="timeline-photon left-1/2" />
        </div>

        {experience.map((exp, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65 }}
              className={`col-span-1 md:col-span-12 relative flex items-start md:items-center w-full mb-12 md:mb-16 group ${
                isEven ? "flex-col-reverse md:flex-row" : "flex-col md:flex-row"
              }`}
            >
              {/* Timeline Node Dot */}
              <div
                className={`absolute left-[16px] md:left-1/2 top-[28px] md:top-auto rounded-full -translate-x-1/2 z-10 transition-transform group-hover:scale-150 duration-300 ${
                  idx < 2
                    ? "w-4 h-4 bg-tertiary shadow-[0_0_15px_rgba(60,221,199,0.8)]"
                    : "w-3 h-3 border-2 border-tertiary bg-background"
                }`}
              />

              {/* Left Column */}
              <div
                className={`w-full md:w-1/2 flex flex-col justify-center pl-12 md:pl-0 md:pr-14 ${
                  isEven ? "mt-6 md:mt-0" : ""
                }`}
              >
                {!isEven ? (
                  <ExperienceCard exp={exp} />
                ) : (
                  <ExperienceArtifactCard exp={exp} lang={lang} align="right" />
                )}
              </div>

              {/* Right Column */}
              <div
                className={`w-full md:w-1/2 flex flex-col justify-center pl-12 md:pl-14 ${
                  !isEven ? "mt-6 md:mt-0" : ""
                }`}
              >
                {isEven ? (
                  <ExperienceCard exp={exp} />
                ) : (
                  <ExperienceArtifactCard exp={exp} lang={lang} align="left" />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function ExperienceCard({ exp }) {
  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 hover:bg-surface-container-highest/60 transition-colors duration-300 w-full text-left border border-white/10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full mb-3 gap-3">
        <h3 className="font-headline-md text-[20px] sm:text-[23px] font-bold text-on-surface leading-snug">
          {exp.role}
        </h3>
        <span className="font-label-caps text-[11px] bg-surface-container px-3 py-1 rounded-full text-tertiary border border-tertiary/20 shrink-0">
          {exp.duration}
        </span>
      </div>
      <p className="font-label-caps text-[13px] text-secondary mb-5 uppercase tracking-wider">
        {exp.company}
      </p>
      <ul className="space-y-2.5 w-full flex flex-col items-start">
        {exp.highlights.map((h) => (
          <li
            key={h}
            className="flex items-start text-on-surface-variant font-body-md text-[14px] sm:text-[15px] text-left leading-relaxed"
          >
            <span className="text-tertiary text-xs mr-2.5 mt-1 shrink-0">▶</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExperienceArtifactCard({ exp, lang, align }) {
  return (
    <div
      className={`w-full max-w-[480px] ${
        align === "right" ? "md:ml-auto" : "md:mr-auto"
      } rounded-2xl p-5 sm:p-6 glass-panel dynamic-neon-frame border border-white/10 flex flex-col gap-4`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs font-label-caps uppercase text-tertiary font-semibold">
          <Briefcase className="w-4 h-4" />
          {exp.location}
        </span>
        <span className="font-mono text-[11px] text-on-surface-variant">{exp.duration}</span>
      </div>

      <div className="pt-2 border-t border-white/10">
        <div className="flex items-center gap-1.5 text-[11px] font-label-caps uppercase text-on-surface-variant mb-2.5">
          <Wrench className="w-3.5 h-3.5 text-secondary" />
          {lang === "id" ? "Perangkat & Sistem Kerja" : "Tools & Operational Systems"}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {exp.tools.map((tool) => (
            <span
              key={tool}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-surface-container/80 border border-white/10 text-on-surface/90 font-mono"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
