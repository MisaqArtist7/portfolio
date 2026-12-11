export function MisaqLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 select-none ${className}`}
    >
      {/* Subtle geometric crimson accent bar/diamond */}
      <span className="relative flex h-2.5 w-2.5 items-center justify-center">
        <span className="h-2 w-2 rotate-45 rounded-[2px] bg-gradient-to-br from-[#FF3366] to-[#E0234E] shadow-[0_0_10px_rgba(224,35,78,0.7)] transition-transform duration-300 group-hover:rotate-90 group-hover:scale-110" />
      </span>

      {/* Wordmark / Logotype */}
      <span className="text-[15px] sm:text-base tracking-[-0.02em] leading-none">
        <span className="font-bold text-white">misaq</span>
        <span className="ml-1 font-normal text-white/65 transition-colors duration-200 group-hover:text-white/90">
          babakhani
        </span>
        <span className="text-[#E0234E] font-bold">.</span>
      </span>
    </span>
  );
}
