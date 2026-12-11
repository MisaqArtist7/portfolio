export function MisaqLogo({ className = "" }: { className?: string }) {
  return (
    <span
      data-logo="true"
      className={`inline-flex items-baseline select-none text-[16px] sm:text-[17px] tracking-[-0.02em] leading-none ${className}`}
    >
      <span className="font-bold text-white">misaq</span>
      <span className="ml-1.5 font-normal text-white/70 transition-colors duration-200 group-hover:text-white/95">
        babakhan
        <span className="relative inline-block">
          ı
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[-0.16em] -translate-x-1/2 h-1 w-1 rotate-45 rounded-full bg-linear-to-br from-[#FF3366] to-[#E0234E] shadow-[0_0_8px_rgba(224,35,78,0.85)] transition-transform duration-300 group-hover:rotate-135 group-hover:scale-125"
          />
        </span>
      </span>
    </span>
  );
}
