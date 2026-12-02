import { motion } from "framer-motion";
import { ArrowRight, FileText, ShieldCheck, BarChart3, CheckCircle2 } from "lucide-react";
import { MatrixRain } from "@/components/ui/matrix-rain";

export default function HeroSection({ profile, lang, onOpenCv }) {
  const cvPdf = lang === "id" ? "/docs/cv-lanang-ind.pdf" : "/docs/cv-lanang-eng.pdf";

  return (
    <section
      id="home"
      className="min-h-[92vh] flex items-center relative px-4 sm:px-6 md:px-8 pt-6 pb-16 overflow-hidden"
    >
      {/* Kinetic Noir Cyber Grid */}
      <div className="absolute inset-0 cyber-grid opacity-35 pointer-events-none z-0" />

      {/* Ambient Kinetic Matrix Rain Ornament (Right-biased Proportional Cyber Vignette) */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-[58%] z-0 overflow-hidden pointer-events-none opacity-25 md:opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_70%_45%,black_35%,transparent_85%)]">
        <MatrixRain
          color="#3cddc7"
          highlight="#e0fbf8"
          background="#090a10"
          density={0.48}
          fontSize={16}
          glow={2.5}
          speed={0.58}
          trail={0.93}
          pointerResponse={false}
          className="w-full h-full"
        />
      </div>

      {/* Subtle Corner Crosshairs */}
      <span className="absolute top-6 left-6 font-mono text-tertiary/25 text-xs pointer-events-none select-none hidden md:block">+</span>
      <span className="absolute bottom-6 left-6 font-mono text-tertiary/25 text-xs pointer-events-none select-none hidden md:block">+</span>
      <span className="absolute top-6 right-6 font-mono text-tertiary/25 text-xs pointer-events-none select-none hidden md:block">+</span>
      <span className="absolute bottom-6 right-6 font-mono text-tertiary/25 text-xs pointer-events-none select-none hidden md:block">+</span>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 relative z-10 items-center">
        {/* Left Editorial Column (8 Cols) */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-1 lg:col-span-8 lg:pr-12 relative z-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-surface-container-high/90 border border-outline-variant shadow-sm">
            <span className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_#3cddc7]" />
            <span className="font-label-caps text-[11px] sm:text-[13px] text-tertiary tracking-widest uppercase">
              {profile.roleBadge}
            </span>
          </div>

          <h1 className="font-display-xl text-[34px] sm:text-[52px] lg:text-[68px] xl:text-[74px] font-extrabold text-on-surface leading-[1.06] mb-6 sm:mb-7 tracking-tight">
            <span className="block text-[20px] sm:text-[26px] lg:text-[30px] font-bold tracking-normal text-primary/90 mb-2 uppercase">
              {profile.name}
            </span>
            {profile.heroPrefix}{" "}
            <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-tertiary to-primary italic font-black uppercase pr-2">
              {profile.heroAccent}
            </span>
            <br />
            <span className="font-light italic text-on-surface-variant">
              {profile.heroSuffix}
            </span>
          </h1>

          <p className="font-body-lg text-[15px] sm:text-[18px] text-on-surface-variant max-w-2xl mb-8 sm:mb-10 leading-relaxed">
            {profile.description}
          </p>

          <div className="flex flex-wrap gap-4 sm:gap-5 items-center">
            <a
              href="#portfolio"
              className="bg-secondary-container text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-label-caps text-[13px] sm:text-[14px] uppercase tracking-wider hover:scale-105 transition-transform duration-300 shadow-[0_0_24px_rgba(49,49,192,0.45)] inline-flex items-center gap-2"
            >
              {profile.primaryCta}
              <ArrowRight size={17} />
            </a>

            <button
              type="button"
              onClick={() => onOpenCv(cvPdf)}
              className="glass-panel text-on-surface px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-label-caps text-[13px] sm:text-[14px] uppercase tracking-wider border border-tertiary/70 hover:border-tertiary hover:scale-105 transition-all duration-300 inline-flex items-center gap-2 cursor-pointer"
            >
              <FileText size={17} className="text-tertiary" />
              {profile.secondaryCta}
            </button>
          </div>
        </motion.div>

        {/* Right Executive Dossier Portrait Frame (4 Cols with editorial overlap) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-1 lg:col-span-4 relative mt-4 lg:mt-0 z-10 lg:-ml-8 group max-w-md mx-auto lg:max-w-none w-full"
        >
          {/* Ambient Backing Aura */}
          <div className="absolute -inset-2 rounded-[28px] bg-gradient-to-r from-secondary/30 via-tertiary/25 to-primary/20 blur-xl opacity-45 group-hover:opacity-75 transition-opacity duration-700 pointer-events-none -z-10" />

          <div className="relative w-full aspect-[3/4] rounded-[24px] overflow-hidden glass-panel bg-surface-container-low/90 dynamic-neon-frame p-5 sm:p-6 flex flex-col justify-between">
            {/* Subtle Cyber Scanline */}
            <div className="animate-cyber-scan opacity-35" />

            {/* Top Identity Header with Crisp Framed Portrait */}
            <div className="relative z-10 flex items-center gap-4 pb-4 border-b border-white/10">
              <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl overflow-hidden border-2 border-tertiary/50 bg-white shrink-0 shadow-[0_0_20px_rgba(60,221,199,0.2)]">
                <img
                  src="/lanang-portrait.png"
                  alt={profile.fullName}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <span className="font-label-caps text-[10px] tracking-widest text-tertiary uppercase font-bold">
                  {profile.portraitCaption}
                </span>
                <h2 className="font-headline-md text-[17px] sm:text-[19px] font-bold text-on-surface leading-tight">
                  {profile.fullName}
                </h2>
                <p className="text-[12px] text-on-surface-variant truncate">
                  {profile.location}
                </p>
              </div>
            </div>

            {/* Middle Risk & BI Domain Indicators */}
            <div className="relative z-10 my-auto py-3 space-y-3">
              <div className="rounded-xl bg-surface-container/75 border border-white/10 p-3.5">
                <div className="flex items-center justify-between text-[11px] font-label-caps uppercase text-on-surface-variant mb-2">
                  <span className="flex items-center gap-1.5 text-tertiary font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    SLIK OJK &amp; Risk Screening
                  </span>
                  <span className="text-tertiary font-bold">BRI · 2022+</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-black/30 py-2 px-1 border border-white/5">
                    <div className="text-[13px] font-bold text-on-surface">BSDP</div>
                    <div className="text-[10px] text-on-surface-variant">Lv 1, 2 &amp; 3</div>
                  </div>
                  <div className="rounded-lg bg-black/30 py-2 px-1 border border-white/5">
                    <div className="text-[13px] font-bold text-tertiary">100%</div>
                    <div className="text-[10px] text-on-surface-variant">SOP Audit</div>
                  </div>
                  <div className="rounded-lg bg-black/30 py-2 px-1 border border-white/5">
                    <div className="text-[13px] font-bold text-secondary">4 Inst.</div>
                    <div className="text-[10px] text-on-surface-variant">Debt Scope</div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-surface-container/75 border border-white/10 p-3.5">
                <div className="flex items-center justify-between text-[11px] font-label-caps uppercase text-on-surface-variant mb-2">
                  <span className="flex items-center gap-1.5 text-secondary font-semibold">
                    <BarChart3 className="w-3.5 h-3.5" />
                    BNSP BI Analyst
                  </span>
                  <span className="text-[10px] font-mono text-secondary">SKM/2024</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["SQL", "Power BI", "Looker", "Python", "Excel"].map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] px-2 py-0.5 rounded bg-black/35 border border-white/10 text-on-surface/90 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Verification Bar */}
            <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-on-surface-variant">
              <span className="inline-flex items-center gap-1.5 text-tertiary font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                S1 Informatics · UPJ
              </span>
              <span className="font-mono text-[10px] text-zinc-400">ID / EN Bilingual</span>
            </div>
          </div>

          {/* Floating Credential Badge */}
          <div className="absolute -bottom-4 -left-2 sm:-bottom-7 sm:-left-7 glass-panel p-4 sm:p-5 rounded-[16px] backdrop-blur-xl border border-white/15 shadow-2xl z-30">
            <div className="font-display-xl text-[26px] sm:text-[34px] font-black leading-none text-tertiary">
              {profile.floatingStatValue}
            </div>
            <div className="font-label-caps text-[11px] sm:text-[12px] text-on-surface-variant uppercase mt-1 tracking-wider">
              {profile.floatingStatLabel}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
