import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen({ isLoading, monogram = "LG", fullName }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center px-4"
        >
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center mb-7">
            <div
              className="absolute inset-0 rounded-full border-t-4 border-tertiary animate-spin opacity-85"
              style={{ animationDuration: "2s" }}
            />
            <div
              className="absolute inset-2 rounded-full border-b-4 border-secondary animate-spin opacity-80"
              style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
            />
            <div
              className="absolute inset-4 rounded-full border-l-4 border-primary animate-spin opacity-50"
              style={{ animationDuration: "3s" }}
            />
            <span className="text-on-surface font-display-xl font-extrabold text-3xl tracking-tighter">
              {monogram}
            </span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-label-caps text-tertiary tracking-[0.28em] sm:tracking-[0.36em] text-[11px] sm:text-[13px] text-center uppercase"
          >
            {fullName}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
