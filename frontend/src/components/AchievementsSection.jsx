import React from "react";
import { motion } from "framer-motion";
import { Trophy, Shield, FileDown, ExternalLink } from "lucide-react";
import { MatrixRain } from "@/components/ui/matrix-rain";

export default function AchievementsSection({
  sections,
  organizations,
  achievements,
  cvVault,
  lang,
}) {
  return (
    <section
      id="achievements"
      className="pt-16 pb-16 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto relative z-10 overflow-hidden"
    >
      {/* Subtle Ambient Matrix Stream (Right-biased Lavender Vignette) */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-[45%] z-0 overflow-hidden pointer-events-none opacity-15 md:opacity-20 [mask-image:radial-gradient(ellipse_75%_65%_at_75%_45%,black_30%,transparent_85%)]">
        <MatrixRain
          color="#c0c1ff"
          highlight="#ffffff"
          background="#090a10"
          density={0.45}
          fontSize={15}
          glow={2}
          speed={0.55}
          trail={0.93}
          pointerResponse={false}
          className="w-full h-full"
        />
      </div>

      <header className="mb-12 md:mb-16 relative z-10">
        <h2 className="font-display-xl text-[32px] sm:text-[44px] md:text-[58px] font-bold text-on-surface mb-4 max-w-4xl uppercase leading-tight">
          {sections.achTitlePrefix}{" "}
          <span className="text-tertiary italic">{sections.achTitleAccent}</span>
        </h2>
        <p className="font-body-lg text-[15px] sm:text-[18px] text-on-surface-variant max-w-2xl leading-relaxed">
          {sections.achSubtitle}
        </p>
      </header>

      {/* Desktop Layout (Symmetrical 2-Column Grid per Design-02) */}
      <div className="hidden lg:grid grid-cols-2 gap-x-10 gap-y-6 mb-14 items-stretch relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <Trophy className="w-6 h-6 text-tertiary" />
          <h3 className="font-headline-lg text-[26px] text-on-surface uppercase tracking-wider">
            {lang === "id" ? "Prestasi & Penghargaan" : "Achievements & Honors"}
          </h3>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-6 h-6 text-secondary" />
          <h3 className="font-headline-lg text-[26px] text-on-surface uppercase tracking-wider">
            {lang === "id" ? "Kepemimpinan Organisasi" : "Organizational Leadership"}
          </h3>
        </div>

        {Array.from({ length: Math.max(achievements.length, organizations.length) }).map((_, idx) => {
          const ach = achievements[idx];
          const org = organizations[idx];
          return (
            <React.Fragment key={idx}>
              {ach ? (
                <motion.div
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-card dynamic-neon-frame hover-lift rounded-2xl p-6 flex flex-col gap-3 group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-headline-md text-[19px] font-bold text-primary group-hover:text-tertiary transition-colors leading-snug">
                      {ach.title}
                    </h4>
                    <span className="font-label-caps text-[11px] bg-surface-container px-3 py-1 rounded-full text-tertiary shrink-0 border border-tertiary/20">
                      {ach.date}
                    </span>
                  </div>
                  <div className="font-label-caps text-[12px] text-on-surface uppercase tracking-wider">
                    {ach.role}
                  </div>
                  <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed mt-auto">
                    {ach.desc}
                  </p>
                </motion.div>
              ) : (
                <div />
              )}

              {org ? (
                <motion.div
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="glass-card dynamic-neon-frame hover-lift rounded-2xl p-6 flex flex-col gap-3 group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-headline-md text-[19px] font-bold text-primary group-hover:text-secondary transition-colors leading-snug">
                      {org.title}
                    </h4>
                    <span className="font-label-caps text-[11px] bg-surface-container px-3 py-1 rounded-full text-secondary shrink-0 border border-secondary/20">
                      {org.date}
                    </span>
                  </div>
                  <div className="font-label-caps text-[12px] text-secondary uppercase tracking-wider">
                    {org.org}
                  </div>
                  <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed mt-auto">
                    {org.desc}
                  </p>
                </motion.div>
              ) : (
                <div />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Mobile Layout (Stacked Columns per Design-02) */}
      <div className="grid lg:hidden grid-cols-1 gap-10 mb-14 relative z-10">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <Trophy className="w-6 h-6 text-tertiary" />
            <h3 className="font-headline-lg text-[22px] sm:text-[26px] text-on-surface uppercase tracking-wider">
              {lang === "id" ? "Prestasi & Penghargaan" : "Achievements & Honors"}
            </h3>
          </div>
          {achievements.map((ach) => (
            <div key={ach.title} className="glass-card dynamic-neon-frame rounded-2xl p-5 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-headline-md text-[17px] font-bold text-primary">{ach.title}</h4>
                <span className="font-label-caps text-[11px] bg-surface-container px-2.5 py-0.5 rounded-full text-tertiary">
                  {ach.date}
                </span>
              </div>
              <div className="font-label-caps text-[12px] text-on-surface uppercase">{ach.role}</div>
              <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed">{ach.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-secondary" />
            <h3 className="font-headline-lg text-[22px] sm:text-[26px] text-on-surface uppercase tracking-wider">
              {lang === "id" ? "Kepemimpinan Organisasi" : "Organizational Leadership"}
            </h3>
          </div>
          {organizations.map((org) => (
            <div key={org.title} className="glass-card dynamic-neon-frame rounded-2xl p-5 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-headline-md text-[17px] font-bold text-primary">{org.title}</h4>
                <span className="font-label-caps text-[11px] bg-surface-container px-2.5 py-0.5 rounded-full text-secondary">
                  {org.date}
                </span>
              </div>
              <div className="font-label-caps text-[12px] text-secondary uppercase">{org.org}</div>
              <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed">{org.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Formal CV & Document Vault (inspired by creative_resume_page CTA) */}
      <div className="glass-panel rounded-2xl md:rounded-3xl p-6 sm:p-8 border border-white/10 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface">
              {lang === "id" ? "Butuh Salinan Resmi CV?" : "Need a Formal Copy of My CV?"}
            </h3>
            <p className="text-sm text-on-surface-variant mt-1">
              {lang === "id"
                ? "Unduh versi ATS Bahasa Indonesia, English, atau profil lengkap 3 halaman."
                : "Download the verified ATS English, Indonesian, or complete 3 page profile PDF."}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cvVault.map((doc) => (
            <div
              key={doc.file}
              className="rounded-xl bg-surface-container/60 border border-white/10 p-4 flex flex-col justify-between gap-3 hover:border-tertiary/40 transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-tertiary/15 text-tertiary border border-tertiary/30">
                  {doc.badge}
                </span>
                <div className="font-bold text-on-surface text-sm sm:text-base mt-2">{doc.title}</div>
                <div className="text-xs text-on-surface-variant mt-1">{doc.subtitle}</div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                <a
                  href={doc.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-secondary-container text-white hover:opacity-90 transition-opacity"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  PDF
                </a>
                {doc.docx && (
                  <a
                    href={doc.docx}
                    download
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-surface-container-high border border-white/15 text-on-surface hover:border-tertiary/50 transition-colors"
                  >
                    <FileDown className="w-3.5 h-3.5 text-tertiary" />
                    DOCX
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
