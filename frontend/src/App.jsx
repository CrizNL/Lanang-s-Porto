import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ArrowUp, Mail, Phone, FileText } from "lucide-react";
import { portfolioByLang } from "@/data/portfolioData";
import SplashScreen from "@/components/SplashScreen";
import Navbar from "@/components/Navbar";
import SectionDivider from "@/components/SectionDivider";
import HeroSection from "@/components/HeroSection";
import SelectedWorksSection from "@/components/SelectedWorksSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import AchievementsSection from "@/components/AchievementsSection";
import ContactSection from "@/components/ContactSection";
import LightboxModal from "@/components/LightboxModal";

export default function App() {
  const [lang, setLang] = useState("en");
  const [isLoading, setIsLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [modalMedia, setModalMediaState] = useState(null);
  const [activeModalSlide, setActiveModalSlide] = useState(0);

  const data = portfolioByLang[lang];

  const setModalMedia = useCallback((media) => {
    setActiveModalSlide(0);
    setModalMediaState(media);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpenCv = (pdfPath) => {
    const targetDoc =
      data.cvVault.find((doc) => doc.file === pdfPath) || data.cvVault[0];
    setModalMedia({
      title: targetDoc.title,
      category: "Official ATS Resume",
      year: "2026",
      badge: targetDoc.badge,
      desc: targetDoc.subtitle,
      pdf: targetDoc.file,
      docx: targetDoc.docx,
      type: "document",
    });
  };

  return (
    <>
      <SplashScreen
        isLoading={isLoading}
        monogram={data.profile.monogram}
        fullName={data.profile.fullName}
      />

      {!isLoading && (
        <div className="bg-background text-on-surface font-body-md min-h-screen relative overflow-x-hidden selection:bg-tertiary selection:text-tertiary-container">
          {/* Synchronized Top Reading Progress Line */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-secondary via-tertiary to-primary origin-left z-[60]"
            style={{ scaleX }}
          />

          {/* Ambient Depth Blobs */}
          <div className="blob-bg" />
          <div className="bg-blob bg-secondary w-[550px] h-[550px] top-[-120px] left-[-120px]" />
          <div className="bg-blob bg-tertiary w-[480px] h-[480px] bottom-1/4 right-[-80px]" />

          <Navbar
            nav={data.nav}
            lang={lang}
            onToggleLang={() => setLang((prev) => (prev === "en" ? "id" : "en"))}
          />

          <main className="pt-[78px] sm:pt-[92px]">
            <HeroSection
              profile={data.profile}
              lang={lang}
              onOpenCv={handleOpenCv}
            />

            <SectionDivider label={data.sections.workDivider} accent="tertiary" />

            <SelectedWorksSection
              sections={data.sections}
              projects={data.projects}
              onSelectProject={setModalMedia}
            />

            <SectionDivider label={data.sections.expDivider} accent="tertiary" />

            <ExperienceSection
              sections={data.sections}
              education={data.education}
              certificationHighlight={data.certificationHighlight}
              experience={data.experience}
              cvVault={data.cvVault}
              lang={lang}
              onSelectMedia={setModalMedia}
            />

            <SectionDivider label={data.sections.skillsDivider} accent="secondary" />

            <SkillsSection
              sections={data.sections}
              skills={data.skills}
              lang={lang}
            />

            <SectionDivider label={data.sections.achDivider} accent="secondary" />

            <AchievementsSection
              sections={data.sections}
              organizations={data.organizations}
              achievements={data.achievements}
              cvVault={data.cvVault}
              lang={lang}
            />

            <SectionDivider label={data.sections.contactDivider} accent="tertiary" />

            <ContactSection
              sections={data.sections}
              profile={data.profile}
              contactForm={data.contactForm}
            />
          </main>

          <footer className="w-full py-12 md:py-16 px-4 sm:px-6 md:px-8 bg-zinc-950 border-t border-white/10 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 max-w-7xl mx-auto">
              <span className="text-zinc-50 font-black font-display-xl text-xl sm:text-2xl tracking-tighter uppercase">
                LG · PORTFOLIO
              </span>

              <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
                <a
                  href={`mailto:${data.profile.email}`}
                  className="flex items-center gap-2 font-label-caps text-[12px] font-bold tracking-[0.16em] uppercase text-zinc-400 hover:text-tertiary transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Email
                </a>
                <a
                  href={data.profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-label-caps text-[12px] font-bold tracking-[0.16em] uppercase text-zinc-400 hover:text-[#25D366] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href="/docs/cv-lanang-complete.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-label-caps text-[12px] font-bold tracking-[0.16em] uppercase text-zinc-400 hover:text-secondary transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Full CV PDF
                </a>
              </div>

              <span className="font-label-caps text-[11px] font-bold tracking-[0.16em] uppercase text-secondary text-center">
                {data.footer.copyright}
              </span>
            </div>
          </footer>

          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                type="button"
                aria-label="Back to top"
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 20 }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="fixed bottom-6 right-6 w-12 h-12 bg-surface-container border border-outline-variant rounded-full flex items-center justify-center text-on-surface-variant hover:text-tertiary hover:border-tertiary transition-colors z-50 shadow-lg cursor-pointer"
              >
                <ArrowUp size={22} />
              </motion.button>
            )}
          </AnimatePresence>

          <LightboxModal
            modalMedia={modalMedia}
            activeSlide={activeModalSlide}
            onChangeSlide={setActiveModalSlide}
            onClose={() => setModalMedia(null)}
            lang={lang}
          />
        </div>
      )}
    </>
  );
}
