export default function SectionDivider({ label, accent = "tertiary" }) {
  const isSecondary = accent === "secondary";
  const lineClass = isSecondary
    ? "from-transparent via-secondary/35 to-transparent"
    : "from-transparent via-tertiary/35 to-transparent";
  const textClass = isSecondary ? "text-secondary" : "text-tertiary";
  const dotClass = isSecondary
    ? "bg-secondary/80 shadow-[0_0_8px_#c0c1ff]"
    : "bg-tertiary/80 shadow-[0_0_8px_#3cddc7]";

  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 flex items-center justify-between pointer-events-none select-none z-10">
      <div className={`h-[1px] flex-grow bg-gradient-to-r ${lineClass}`} />
      <div
        className={`px-4 flex items-center gap-2.5 font-mono text-[10px] sm:text-[11px] ${textClass} tracking-widest uppercase text-center`}
      >
        <span className={`w-1.5 h-1.5 rotate-45 shrink-0 ${dotClass}`} />
        <span>{label}</span>
        <span className={`w-1.5 h-1.5 rotate-45 shrink-0 ${dotClass}`} />
      </div>
      <div className={`h-[1px] flex-grow bg-gradient-to-r ${lineClass}`} />
    </div>
  );
}
