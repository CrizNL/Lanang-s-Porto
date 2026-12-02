import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe } from "lucide-react";

export default function Navbar({ nav, lang, onToggleLang }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-zinc-950/55 backdrop-blur-xl border-b border-white/10 shadow-2xl transition-all">
      <div className="flex justify-between items-center px-4 sm:px-6 md:px-8 py-4 sm:py-5 max-w-7xl mx-auto gap-4">
        <a
          href="#home"
          className="flex items-center gap-2.5 text-lg sm:text-xl font-black tracking-tighter text-white font-display-xl uppercase shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-surface-container-high border border-tertiary/40 flex items-center justify-center text-tertiary text-sm font-black shadow-[0_0_12px_rgba(60,221,199,0.2)]">
            LG
          </span>
          <span className="hidden sm:inline">{nav.brand}</span>
        </a>

        <ul className="hidden lg:flex gap-7 items-center font-label-caps uppercase text-[13px] tracking-wide">
          {nav.links.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-zinc-400 hover:text-tertiary transition-colors duration-300 font-semibold"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Bilingual Switcher (EN / ID) */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language between English and Indonesian"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-high/90 border border-white/10 hover:border-tertiary/50 text-xs font-label-caps uppercase tracking-wider text-on-surface transition-all cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-tertiary" />
            <span className={lang === "en" ? "text-tertiary font-bold" : "text-zinc-400"}>EN</span>
            <span className="text-zinc-600">/</span>
            <span className={lang === "id" ? "text-tertiary font-bold" : "text-zinc-400"}>ID</span>
          </button>

          <a
            href="#contact"
            className="hidden md:inline-block font-label-caps uppercase text-[12px] bg-secondary-container text-white px-5 py-2.5 rounded-full font-bold hover:scale-105 transition-transform duration-300 shadow-[0_0_16px_rgba(49,49,192,0.45)]"
          >
            {nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile navigation"
            className="lg:hidden text-on-surface p-2 rounded-lg bg-surface-container-high/60 border border-white/10 cursor-pointer"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-zinc-950/95 backdrop-blur-2xl border-t border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-2 max-w-7xl mx-auto">
              {nav.links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-label-caps uppercase text-sm text-zinc-300 hover:text-tertiary hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 text-center font-label-caps uppercase text-sm bg-secondary-container text-white px-5 py-3 rounded-full font-bold"
              >
                {nav.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
