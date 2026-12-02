import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ExternalLink, FileDown, FileText } from "lucide-react";
import { CaseStudySlide } from "@/components/CaseStudyVisuals";

export default function LightboxModal({
  modalMedia,
  activeSlide,
  onChangeSlide,
  onClose,
  lang,
}) {
  const slides = modalMedia?.slides || [];

  useEffect(() => {
    if (!modalMedia) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && slides.length > 1) {
        onChangeSlide((activeSlide + 1) % slides.length);
      } else if (e.key === "ArrowLeft" && slides.length > 1) {
        onChangeSlide((activeSlide - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modalMedia, activeSlide, slides.length, onChangeSlide, onClose]);

  return (
    <AnimatePresence>
      {modalMedia && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-5 md:p-8"
        >
          <motion.div
            initial={{ scale: 0.93, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.93, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-container-low border border-white/15 rounded-2xl md:rounded-3xl overflow-hidden max-w-5xl w-full max-h-[92vh] flex flex-col shadow-[0_0_60px_rgba(60,221,199,0.18)] relative"
          >
            {/* Modal Top Header */}
            <div className="flex items-center justify-between p-4 md:p-6 border-b border-white/10 bg-surface-container/70">
              <div className="flex flex-col gap-1 pr-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-tertiary font-label-caps text-[11px] uppercase tracking-wider font-semibold">
                    {modalMedia.category} {modalMedia.year ? `• ${modalMedia.year}` : ""}
                  </span>
                  {modalMedia.badge && (
                    <span className="bg-secondary-container/70 text-white border border-secondary/30 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {modalMedia.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-headline-md text-[18px] md:text-[22px] font-bold text-on-surface">
                  {modalMedia.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high border border-white/15 flex items-center justify-center text-on-surface-variant hover:text-white transition-all shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 md:p-6 overflow-y-auto flex flex-col gap-5 items-stretch bg-black/35">
              {slides.length > 0 ? (
                <div className="w-full flex flex-col gap-3">
                  {/* Guaranteed Responsive Viewport Frame (per Design-02) */}
                  <div className="w-full relative aspect-[16/10] max-h-[58vh] min-h-[250px] sm:min-h-[340px] md:min-h-[420px] rounded-xl overflow-hidden bg-[#0c1113] border border-white/15 flex items-center justify-center">
                    <CaseStudySlide slideKey={slides[activeSlide]?.key} />

                    {slides.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onChangeSlide((activeSlide - 1 + slides.length) % slides.length);
                          }}
                          aria-label="Previous slide"
                          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/75 hover:bg-black border border-white/20 text-white flex items-center justify-center transition-all hover:scale-110 cursor-pointer shadow-xl"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onChangeSlide((activeSlide + 1) % slides.length);
                          }}
                          aria-label="Next slide"
                          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/75 hover:bg-black border border-white/20 text-white flex items-center justify-center transition-all hover:scale-110 cursor-pointer shadow-xl"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>

                        <div className="absolute bottom-3 right-3 z-20 px-3 py-1 rounded-full bg-black/85 border border-white/15 text-white text-[11px] font-mono flex items-center gap-1.5">
                          <span className="text-tertiary font-bold">{activeSlide + 1}</span>
                          <span className="text-zinc-500">/</span>
                          <span>{slides.length}</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Thumbnail Strip */}
                  {slides.length > 1 && (
                    <div className="w-full flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
                      {slides.map((s, idx) => (
                        <button
                          key={s.key}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onChangeSlide(idx);
                          }}
                          className={`shrink-0 px-3.5 py-2 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                            activeSlide === idx
                              ? "border-tertiary bg-tertiary/15 text-tertiary font-bold shadow-[0_0_12px_rgba(60,221,199,0.25)]"
                              : "border-white/10 bg-surface-container/60 text-on-surface-variant hover:text-on-surface"
                          }`}
                        >
                          {idx + 1}. {s.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : modalMedia.pdf ? (
                <div className="w-full rounded-xl bg-surface-container/70 border border-white/10 p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[240px]">
                  <div className="w-16 h-16 rounded-2xl bg-tertiary/15 border border-tertiary/30 flex items-center justify-center text-tertiary">
                    <FileText className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-headline-md text-lg sm:text-xl font-bold text-on-surface">
                      {modalMedia.title}
                    </h4>
                    <p className="text-sm text-on-surface-variant mt-1">{modalMedia.desc}</p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-3 mt-2">
                    <a
                      href={modalMedia.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-secondary-container text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:opacity-90"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {lang === "id" ? "Buka Dokumen PDF" : "Open PDF Document"}
                    </a>
                    {modalMedia.docx && (
                      <a
                        href={modalMedia.docx}
                        download
                        className="px-5 py-2.5 rounded-xl bg-surface-container-high border border-white/15 text-on-surface font-semibold text-xs sm:text-sm inline-flex items-center gap-2 hover:border-tertiary/50"
                      >
                        <FileDown className="w-4 h-4 text-tertiary" />
                        {lang === "id" ? "Unduh DOCX" : "Download DOCX"}
                      </a>
                    )}
                  </div>
                </div>
              ) : null}

              {/* Description & Tech Tags */}
              {slides.length > 0 && (
                <div className="w-full flex flex-col gap-3 pt-3 border-t border-white/10">
                  {modalMedia.desc && (
                    <p className="text-[13px] md:text-[14px] text-on-surface-variant leading-relaxed whitespace-pre-line">
                      {modalMedia.desc}
                    </p>
                  )}
                  {modalMedia.tags && modalMedia.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {modalMedia.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] px-2.5 py-0.5 rounded-full bg-surface-container border border-white/10 text-tertiary font-mono"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
