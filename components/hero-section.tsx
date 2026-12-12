"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { ArrowUpRight, FileText } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/lib/i18n";

const techStack = [
  "Next.js",
  "NestJS",
  "TypeScript",
  "React",
  "PostgreSQL",
  "Tailwind CSS",
];

export function HeroSection() {
  const { t, isRtl } = useLanguage();
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-1000);
    mouseY.set(-1000);
  }

  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${mouseX}px ${mouseY}px, rgba(224, 35, 78, 0.22), transparent 65%)`;

  const stats = [
    { label: t.hero.stats.experienceLabel, value: t.hero.stats.experienceValue },
    { label: t.hero.stats.specialtyLabel, value: t.hero.stats.specialtyValue },
    {
      label: t.hero.stats.availabilityLabel,
      value: t.hero.stats.availabilityValue,
    },
  ];

  return (
    <main className="w-full bg-black text-white px-2 sm:px-3 pt-2 sm:pt-3 pb-14">
      {/* Main Crimson-Glow Hero Card */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative mx-auto w-full min-h-[86vh] sm:min-h-[90vh] rounded-[24px] sm:rounded-[32px] overflow-hidden border border-white/[0.08] flex flex-col justify-between px-6 sm:px-14 py-7 sm:py-10"
        style={{
          backgroundColor: "#080204",
        }}
      >
        {/* Ambient Crimson Glow + Flowing Right-to-Left Ocean Waves (forced LTR for seamless -50% wave translation) */}
        <div
          dir="ltr"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Base Crimson Corner Glows */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: [
                "radial-gradient(ellipse 56% 56% at 0% 0%, rgba(224, 35, 78, 0.78) 0%, rgba(138, 12, 42, 0.38) 42%, transparent 74%)",
                "radial-gradient(ellipse 52% 52% at 100% 6%, rgba(196, 22, 62, 0.68) 0%, rgba(112, 10, 34, 0.3) 44%, transparent 75%)",
              ].join(", "),
            }}
          />

          {/* Wave Layer 1 */}
          <div className="animate-wave-slow absolute inset-x-0 -bottom-6 h-[62%] w-[200%] flex will-change-transform blur-[42px] opacity-80">
            <svg
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              className="h-full w-1/2 shrink-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="waveGrad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E0234E" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#58081B" stopOpacity="0.08" />
                </linearGradient>
              </defs>
              <path
                fill="url(#waveGrad1)"
                d="M0,160 C180,90 360,230 540,160 C720,90 900,230 1080,160 C1260,90 1350,200 1440,160 L1440,320 L0,320 Z"
              />
            </svg>
            <svg
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              className="h-full w-1/2 shrink-0"
              aria-hidden="true"
            >
              <path
                fill="url(#waveGrad1)"
                d="M0,160 C180,90 360,230 540,160 C720,90 900,230 1080,160 C1260,90 1350,200 1440,160 L1440,320 L0,320 Z"
              />
            </svg>
          </div>

          {/* Wave Layer 2 */}
          <div className="animate-wave-medium absolute inset-x-0 -bottom-6 h-[50%] w-[200%] flex will-change-transform blur-[34px] opacity-85">
            <svg
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              className="h-full w-1/2 shrink-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="waveGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF2E63" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#3B0411" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <path
                fill="url(#waveGrad2)"
                d="M0,192 C240,120 480,260 720,192 C960,120 1200,260 1440,192 L1440,320 L0,320 Z"
              />
            </svg>
            <svg
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              className="h-full w-1/2 shrink-0"
              aria-hidden="true"
            >
              <path
                fill="url(#waveGrad2)"
                d="M0,192 C240,120 480,260 720,192 C960,120 1200,260 1440,192 L1440,320 L0,320 Z"
              />
            </svg>
          </div>

          {/* Wave Layer 3 */}
          <div className="animate-wave-fast absolute inset-x-0 -bottom-6 h-[38%] w-[200%] flex will-change-transform blur-[28px] opacity-80">
            <svg
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              className="h-full w-1/2 shrink-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="waveGrad3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E0234E" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#080204" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              <path
                fill="url(#waveGrad3)"
                d="M0,210 C180,265 360,150 540,210 C720,265 900,150 1080,210 C1260,265 1350,180 1440,210 L1440,320 L0,320 Z"
              />
            </svg>
            <svg
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              className="h-full w-1/2 shrink-0"
              aria-hidden="true"
            >
              <path
                fill="url(#waveGrad3)"
                d="M0,210 C180,265 360,150 540,210 C720,265 900,150 1080,210 C1260,265 1350,180 1440,210 L1440,320 L0,320 Z"
              />
            </svg>
          </div>
        </div>

        {/* Film Grain / Noise Texture Overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "180px 180px",
          }}
        />

        {/* Interactive Mouse Spotlight */}
        <motion.div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ background: spotlight }}
        />

        {/* Floating Pill Navbar */}
        <Navbar activePage="home" />

        {/* Main Hero Content + Portrait */}
        <div className="relative z-10 my-auto mx-auto w-full max-w-380 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Primary Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 rounded-full bg-white/6 border border-white/10 px-4 py-1.5 backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#E0234E] shadow-[0_0_10px_#E0234E]" />
              <span className="font-mono text-xs sm:text-[13px] text-white/80">
                {t.hero.roleBadge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: "easeOut" }}
              className={`mt-6 text-5xl sm:text-7xl lg:text-[82px] xl:text-[90px] font-semibold text-white ${
                isRtl
                  ? "leading-[1.18] tracking-normal"
                  : "tracking-[-0.03em] leading-[1.04]"
              }`}
            >
              {t.hero.firstName}
              <br />
              {t.hero.lastName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: "easeOut" }}
              className="mt-6 max-w-xl font-mono text-sm sm:text-[15px] leading-relaxed text-white/65"
            >
              {t.hero.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: "easeOut" }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-7 text-[15px] font-semibold text-black shadow-[0_0_24px_rgba(255,255,255,0.18)] transition-all duration-200 hover:bg-white/90 hover:-translate-y-0.5"
              >
                {t.hero.viewProjects}
              </a>
              <a
                href="https://github.com/MisaqArtist7"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-white/6 border border-white/10 px-7 text-[15px] font-medium text-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-white/12 hover:border-white/20 hover:-translate-y-0.5"
              >
                {t.hero.github}
              </a>
            </motion.div>
          </div>

          {/* Editorial Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <Link
              href="/skills"
              aria-label={t.hero.showResume}
              className="group relative block w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[460px] aspect-4/5 rounded-[28px] overflow-hidden border border-white/15 bg-black/50 shadow-[0_24px_80px_rgba(0,0,0,0.65)] transition-all duration-500 hover:-translate-y-1 hover:border-[#E0234E]/50 hover:shadow-[0_28px_90px_rgba(224,35,78,0.28)]"
            >
              <div className="pointer-events-none absolute -inset-1 rounded-[30px] bg-linear-to-tr from-[#E0234E]/25 via-transparent to-white/10 opacity-70" />

              {!portraitLoaded && (
                <Skeleton className="absolute inset-0 z-0 rounded-none border-0" />
              )}

              <Image
                src="/images/misaq babakhani.JPG"
                alt="Misaq Babakhani — Software Engineer & Fullstack Specialist"
                fill
                priority
                sizes="(max-width: 768px) 360px, 460px"
                onLoad={() => setPortraitLoaded(true)}
                className={`object-cover object-[50%_38%] scale-[1.28] origin-[50%_46%] contrast-[1.03] transition-all duration-700 ease-out group-hover:scale-[1.33] group-hover:brightness-75 ${
                  portraitLoaded ? "opacity-100" : "opacity-0"
                }`}
              />

              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#080204]/75 via-transparent to-transparent" />

              {/* Hover Overlay: Show Resume CTA */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[3px] opacity-0 transition-all duration-300 group-hover:opacity-100">
                <span className="inline-flex items-center gap-2 rounded-full bg-black/75 border border-[#E0234E]/60 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(224,35,78,0.55)] translate-y-3 transition-all duration-300 group-hover:translate-y-0">
                  <FileText className="h-4 w-4 text-[#FF3366]" />
                  <span>{t.hero.showResume}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/80" />
                </span>
              </div>

              {/* Bottom Glass Badge */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-black/55 backdrop-blur-md border border-white/10 px-4 py-3">
                <div className="text-start">
                  <p className="text-xs font-semibold text-white">
                    {t.hero.fullName}
                  </p>
                  <p className="font-mono text-[11px] text-white/60">
                    {t.hero.yearsExp}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/45 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                  {t.hero.available}
                </span>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
          className="relative z-10 flex justify-end"
        >
          <div className="flex flex-col gap-2 font-mono text-xs sm:text-sm text-end">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-end gap-5">
                <span className="text-white/45">{stat.label}</span>
                <span className="text-white/90 font-medium">{stat.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Tech Strip */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.55, ease: "easeOut" }}
        className="mx-auto mt-14 sm:mt-18 max-w-6xl text-center"
      >
        <p className="font-mono text-xs tracking-[0.16em] text-white/45 uppercase">
          {t.hero.coreStackLabel}
        </p>

        <div
          dir="ltr"
          className="mt-9 flex flex-wrap items-center justify-center gap-x-12 sm:gap-x-16 gap-y-6"
        >
          {techStack.map((tech) => (
            <span
              key={tech}
              className="text-xl sm:text-2xl font-semibold tracking-tight text-white/60 transition-colors duration-200 hover:text-white cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.section>
    </main>
  );
}
