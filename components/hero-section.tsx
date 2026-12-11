"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { Mail } from "lucide-react";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { label: "Experience", value: "7+ Years" },
  { label: "Specialty", value: "Fullstack Engineering" },
  { label: "Availability", value: "Open to work" },
];

const techStack = [
  "Next.js",
  "NestJS",
  "TypeScript",
  "React",
  "PostgreSQL",
  "Tailwind CSS",
];

export function HeroSection() {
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

  return (
    <main className="min-h-screen w-full bg-black text-white px-2 sm:px-3 pt-2 sm:pt-3 pb-20">
      {/* Main Crimson-Glow Hero Card */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative mx-auto w-full min-h-[82vh] sm:min-h-[86vh] rounded-[24px] sm:rounded-[32px] overflow-hidden border border-white/[0.08] flex flex-col justify-between px-6 sm:px-14 py-6 sm:py-9"
        style={{
          backgroundColor: "#080204",
        }}
      >
        {/* Ambient Crimson Glow + Flowing Right-to-Left Ocean Waves */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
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

          {/* Wave Layer 1 (Back - Slow, Deep Crimson) */}
          <div className="animate-wave-slow absolute inset-x-0 bottom-0 h-[58%] w-[200%] flex will-change-transform opacity-65">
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

          {/* Wave Layer 2 (Mid - Medium Speed, Glowing Ruby Crest) */}
          <div className="animate-wave-medium absolute inset-x-0 bottom-0 h-[46%] w-[200%] flex will-change-transform opacity-75">
            <svg
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              className="h-full w-1/2 shrink-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="waveGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF3366" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#3B0411" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <path
                fill="url(#waveGrad2)"
                stroke="rgba(255, 110, 145, 0.35)"
                strokeWidth="1.5"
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
                stroke="rgba(255, 110, 145, 0.35)"
                strokeWidth="1.5"
                d="M0,192 C240,120 480,260 720,192 C960,120 1200,260 1440,192 L1440,320 L0,320 Z"
              />
            </svg>
          </div>

          {/* Wave Layer 3 (Front - Faster, Crisp Shimmering Wave) */}
          <div className="animate-wave-fast absolute inset-x-0 bottom-0 h-[34%] w-[200%] flex will-change-transform opacity-85">
            <svg
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              className="h-full w-1/2 shrink-0"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="waveGrad3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E0234E" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#080204" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <path
                fill="url(#waveGrad3)"
                stroke="rgba(255, 150, 175, 0.28)"
                strokeWidth="1.2"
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
                stroke="rgba(255, 150, 175, 0.28)"
                strokeWidth="1.2"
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
        <motion.header
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10 mx-auto w-full max-w-[980px] flex items-center justify-between rounded-full bg-black/45 backdrop-blur-md border border-white/10 px-5 sm:px-7 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
        >
          {/* Logo Mark */}
          <a
            href="#"
            className="flex items-center gap-2.5 group"
            aria-label="Misaq Babakhani Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E0234E]/15 border border-[#E0234E]/40 text-[#E0234E] font-bold text-base transition-transform duration-200 group-hover:scale-105">
              M
            </span>
          </a>

          {/* Center Links */}
          <nav className="hidden sm:flex items-center gap-8 text-sm font-medium text-white/75">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors duration-200 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3.5 text-white/75">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition-colors duration-200 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="transition-colors duration-200 hover:text-white"
            >
              <XIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition-colors duration-200 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href="mailto:hello@misaqbabakhani.ir"
              aria-label="Email"
              className="transition-colors duration-200 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.header>

        {/* Main Hero Content + Portrait */}
        <div className="relative z-10 my-auto mx-auto w-full max-w-[1520px] py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] border border-white/10 px-4 py-1.5 backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#E0234E] shadow-[0_0_10px_#E0234E]" />
              <span className="font-mono text-xs sm:text-[13px] text-white/80">
                Software Engineer · Fullstack Specialist
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: "easeOut" }}
              className="mt-6 text-5xl sm:text-7xl lg:text-[82px] xl:text-[90px] font-semibold tracking-[-0.03em] leading-[1.04] text-white"
            >
              Misaq
              <br />
              Babakhani
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: "easeOut" }}
              className="mt-6 max-w-xl font-mono text-sm sm:text-[15px] leading-relaxed text-white/65"
            >
              Fullstack Specialist with 7+ years of experience building fast,
              scalable architectures and polished web applications — from clean
              APIs to production-grade interfaces.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: "easeOut" }}
              className="mt-9 flex items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-7 text-[15px] font-semibold text-black shadow-[0_0_24px_rgba(255,255,255,0.18)] transition-all duration-200 hover:bg-white/90 hover:-translate-y-0.5"
              >
                View projects
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 px-7 text-[15px] font-medium text-white/90 backdrop-blur-sm transition-all duration-200 hover:bg-white/[0.12] hover:border-white/20 hover:-translate-y-0.5"
              >
                GitHub
              </a>
            </motion.div>
          </div>

          {/* Right: Editorial Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="group relative w-full max-w-[320px] sm:max-w-[360px] aspect-[4/5] rounded-[28px] overflow-hidden border border-white/15 bg-black/50 shadow-[0_24px_80px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:-translate-y-1">
              {/* Subtle crimson aura behind/around frame */}
              <div className="pointer-events-none absolute -inset-1 rounded-[30px] bg-gradient-to-tr from-[#E0234E]/25 via-transparent to-white/10 opacity-70" />

              <Image
                src="/images/misaq babakhani.JPG"
                alt="Misaq Babakhani — Software Engineer & Fullstack Specialist"
                fill
                priority
                sizes="(max-width: 768px) 320px, 360px"
                className="object-cover object-[50%_24%] contrast-[1.04] saturate-[0.9] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Dark crimson vignette so portrait blends into the dark hero */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080204]/90 via-[#080204]/15 to-transparent" />

              {/* Bottom Glass Badge */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-black/55 backdrop-blur-md border border-white/10 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-white">
                    Misaq Babakhani
                  </p>
                  <p className="font-mono text-[11px] text-white/60">
                    7+ Years Experience
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3B82F6]/20 border border-[#3B82F6]/40 px-2.5 py-1 font-mono text-[10px] text-[#93C5FD]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                  Available
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom-Right Monospace Stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
          className="relative z-10 flex justify-end"
        >
          <div className="flex flex-col gap-2 font-mono text-xs sm:text-sm text-right">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-end gap-5">
                <span className="text-white/45">{stat.label}</span>
                <span className="text-white/90 font-medium">{stat.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Strip (matching NestJS brand strip) */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.55, ease: "easeOut" }}
        className="mx-auto mt-14 sm:mt-18 max-w-6xl text-center"
      >
        <p className="font-mono text-xs tracking-[0.2em] text-white/45 uppercase">
          [ Technologies &amp; Core Stack ]
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-12 sm:gap-x-16 gap-y-6">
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
