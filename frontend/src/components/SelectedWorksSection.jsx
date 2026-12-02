import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { MatrixRain } from "@/components/ui/matrix-rain";
import { CardVisualSlider } from "@/components/CaseStudyVisuals";

const getBentoLayout = (idx, total) => {
  if (total === 1) {
    return { span: "col-span-12", aspect: "aspect-[16/10] md:aspect-[21/9]", isFeatured: true };
  }
  if (total === 2) {
    return { span: "col-span-12 md:col-span-6", aspect: "aspect-[16/10] md:aspect-[16/9]", isFeatured: true };
  }
  if (total === 3) {
    return idx === 0
      ? { span: "col-span-12 lg:col-span-8", aspect: "aspect-[16/10] lg:aspect-[16/9]", isFeatured: true }
      : { span: "col-span-12 sm:col-span-6 lg:col-span-4", aspect: "aspect-[16/10]", isFeatured: false };
  }
  if (total === 4) {
    return { span: "col-span-12 sm:col-span-6", aspect: "aspect-[16/10]", isFeatured: false };
  }

  const bentoConfig = [
    { span: "col-span-12 lg:col-span-6", aspect: "aspect-[16/10] md:aspect-[16/9]", isFeatured: true },
    { span: "col-span-12 lg:col-span-6", aspect: "aspect-[16/10] md:aspect-[16/9]", isFeatured: true },
    { span: "col-span-12 sm:col-span-6 lg:col-span-4", aspect: "aspect-[16/10]", isFeatured: false },
    { span: "col-span-12 sm:col-span-6 lg:col-span-4", aspect: "aspect-[16/10]", isFeatured: false },
    { span: "col-span-12 sm:col-span-6 lg:col-span-4", aspect: "aspect-[16/10]", isFeatured: false },
    { span: "col-span-12 sm:col-span-6 lg:col-span-4", aspect: "aspect-[16/10]", isFeatured: false },
  ];

  return (
    bentoConfig[idx % bentoConfig.length] || {
      span: "col-span-12 sm:col-span-6 lg:col-span-4",
      aspect: "aspect-[16/10]",
      isFeatured: false,
    }
  );
};

export default function SelectedWorksSection({ sections, projects, onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState("ALL");

  const categories = [...new Set(projects.map((p) => p.category))];
  const filteredProjects =
    activeFilter === "ALL" ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="portfolio"
      className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10 pt-16 md:pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle Ambient Matrix Stream (Left-biased Cyber Vignette) */}
      <div className="absolute left-0 top-0 bottom-0 w-full md:w-[45%] z-0 overflow-hidden pointer-events-none opacity-15 md:opacity-20 [mask-image:radial-gradient(ellipse_75%_65%_at_25%_45%,black_30%,transparent_85%)]">
        <MatrixRain
          color="#3cddc7"
          highlight="#e0fbf8"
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

      <header className="mb-10 relative z-10">
        <h2 className="font-display-xl text-[32px] sm:text-[46px] md:text-[58px] text-primary mb-2 font-bold uppercase leading-tight">
          {sections.workTitle}
        </h2>
        <p className="font-body-lg text-[15px] sm:text-[18px] text-on-surface-variant max-w-2xl">
          {sections.workSubtitle}
        </p>
      </header>

      {/* Filter Pills */}
      <div className="mb-10 flex flex-wrap gap-3 items-center relative z-10">
        <button
          type="button"
          onClick={() => setActiveFilter("ALL")}
          className={`glass-panel px-5 py-2 rounded-full font-label-caps text-[13px] transition-all cursor-pointer ${
            activeFilter === "ALL"
              ? "text-tertiary border border-tertiary/40 bg-tertiary/10 shadow-[0_0_15px_rgba(60,221,199,0.15)]"
              : "text-on-surface-variant border border-white/10 hover:border-on-surface/30"
          }`}
        >
          {sections.allFilter}
        </button>

        {categories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`glass-panel px-5 py-2 rounded-full font-label-caps text-[13px] transition-all cursor-pointer ${
              activeFilter === category
                ? "text-tertiary border border-tertiary/40 bg-tertiary/10 shadow-[0_0_15px_rgba(60,221,199,0.15)]"
                : "text-on-surface-variant border border-white/10 hover:border-on-surface/30"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Responsive 12-Col Bento Grid */}
      <div className="grid grid-cols-12 gap-6 md:gap-8 items-stretch relative z-10">
        {filteredProjects.map((proj, idx) => {
          const bento = getBentoLayout(idx, filteredProjects.length);
          return (
            <motion.article
              key={proj.id || proj.title}
              layout
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              onClick={() => onSelectProject({ ...proj, type: "project" })}
              className={`${bento.span} glass-card dynamic-neon-frame rounded-2xl md:rounded-3xl p-5 md:p-6 group hover-lift cursor-pointer flex flex-col justify-between transition-all duration-500 border border-white/5 hover:border-tertiary/40 bg-surface-container-low/85 backdrop-blur-xl relative overflow-hidden`}
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-tertiary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Interactive Analytical Visual Container */}
              <div
                className={`relative rounded-xl overflow-hidden ${bento.aspect} mb-5 bg-[#0c1113] flex items-center justify-center border border-white/10 group-hover:border-tertiary/35 transition-colors`}
              >
                <CardVisualSlider slides={proj.slides} interval={3500 + idx * 350} />

                <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent opacity-55 group-hover:opacity-25 transition-opacity z-10 pointer-events-none" />

                {/* Corner Quick Inspect Button */}
                <div className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-background/85 backdrop-blur-md border border-white/15 flex items-center justify-center text-on-surface-variant group-hover:text-tertiary group-hover:scale-110 group-hover:border-tertiary/45 transition-all shadow-lg">
                  <ExternalLink className="w-4 h-4" />
                </div>

                {/* Floating Category & Badge Row */}
                <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                  <div className="flex items-center gap-1.5">
                    <span className="bg-background/90 backdrop-blur-md px-2.5 py-0.5 rounded-full font-label-caps text-[10px] sm:text-[11px] text-tertiary uppercase tracking-wider border border-tertiary/30 font-semibold shadow-sm">
                      {proj.category}
                    </span>
                    <span className="bg-background/90 backdrop-blur-md px-2.5 py-0.5 rounded-full font-label-caps text-[10px] sm:text-[11px] text-on-surface-variant uppercase tracking-wider border border-white/10 shadow-sm">
                      {proj.year}
                    </span>
                  </div>
                  {proj.badge && (
                    <span className="bg-secondary-container/80 backdrop-blur-md px-2.5 py-0.5 rounded-full font-label-caps text-[10px] text-white border border-secondary/35 font-bold uppercase tracking-wider shadow-sm">
                      {proj.badge}
                    </span>
                  )}
                </div>
              </div>

              {/* Text & Tags Block */}
              <div className="flex flex-col flex-grow justify-between gap-3">
                <div>
                  <h3 className="font-headline-lg text-[19px] md:text-[23px] font-bold text-on-surface group-hover:text-tertiary transition-colors leading-snug">
                    {proj.title}
                  </h3>
                  <p className="font-body-md text-[13px] md:text-[14px] text-on-surface-variant mt-2 line-clamp-3 leading-relaxed">
                    {proj.desc}
                  </p>
                </div>

                {proj.tags && proj.tags.length > 0 && (
                  <div className="pt-3 border-t border-white/10 flex flex-wrap gap-1.5 mt-1">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-surface-container/70 border border-white/5 text-on-surface-variant font-mono"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
