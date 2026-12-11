"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { useLanguage } from "@/lib/i18n";

function SweepingLinesGraphic() {
  const arcs = Array.from({ length: 18 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 420 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-3 right-0 w-[340px] sm:w-[390px] h-auto opacity-70"
    >
      <defs>
        <linearGradient id="sweepLineGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {arcs.map((i) => {
        const offset = i * 8.5;
        return (
          <path
            key={i}
            d={`M ${40 + offset * 0.9} 230 Q ${195 + offset * 0.55} ${75 + offset * 0.55} 430 ${35 + offset * 0.82}`}
            stroke="url(#sweepLineGrad)"
            strokeWidth={i % 3 === 0 ? "1.25" : "0.85"}
          />
        );
      })}
    </svg>
  );
}

export function Footer() {
  const { t, isRtl } = useLanguage();
  const footerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const footerColumns = [
    {
      title: t.footer.columns.navigation,
      links: [
        { label: t.footer.links.home, href: "/" },
        { label: t.footer.links.projects, href: "/#projects" },
        { label: t.footer.links.skillsResume, href: "/skills" },
        { label: t.footer.links.contact, href: "/contact" },
      ],
    },
    {
      title: t.footer.columns.expertise,
      links: [
        { label: t.footer.links.fullstackSystems, href: "/skills" },
        { label: t.footer.links.nextjsReact, href: "/skills" },
        { label: t.footer.links.nestjsNode, href: "/skills" },
        { label: t.footer.links.postgresCloud, href: "/skills" },
      ],
    },
    {
      title: t.footer.columns.socials,
      links: [
        {
          label: "GitHub",
          href: "https://github.com/MisaqArtist7",
          external: true,
        },
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/misaq-babakhani-58abb9426/",
          external: true,
        },
        {
          label: "Telegram (@misiartist)",
          href: "https://t.me/misiartist",
          external: true,
        },
        {
          label: t.footer.links.directEmail,
          href: "mailto:misaqbabakhani777@gmail.com",
        },
      ],
    },
    {
      title: t.footer.columns.directContact,
      links: [
        { label: "+98 930 234 0279", href: "tel:+989302340279", ltr: true },
        { label: t.footer.links.officeMap, href: "/contact" },
        { label: t.footer.links.availableForWork, href: "/contact" },
      ],
    },
  ];

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-1000);
    mouseY.set(-1000);
  }

  function handleCopyCommand() {
    navigator.clipboard?.writeText("misaqbabakhani777@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    window.location.href = `mailto:misaqbabakhani777@gmail.com?subject=Project%20Inquiry&body=Hi%20Misaq,%20my%20email%20is%20${encodeURIComponent(
      email.trim()
    )}`;
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 3000);
  }

  const spotlight = useMotionTemplate`radial-gradient(540px circle at ${mouseX}px ${mouseY}px, rgba(224, 35, 78, 0.1), transparent 68%)`;

  return (
    <footer className="w-full bg-black text-white px-2 sm:px-3 pb-3 sm:pb-4">
      <div
        ref={footerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative mx-auto w-full rounded-[24px] sm:rounded-[32px] overflow-hidden border border-white/[0.07]"
        style={{ backgroundColor: "#111113" }}
      >
        {/* Subtle Film Grain / Noise Texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "180px 180px",
          }}
        />

        {/* Interactive Mouse Spotlight */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />

        {/* Upper Inspiring Motto / Copy Email Block */}
        <div className="relative z-10 flex flex-col items-center justify-center px-6 py-16 sm:py-24 text-center">
          <button
            type="button"
            onClick={handleCopyCommand}
            className="group cursor-pointer focus:outline-none"
            aria-label="Copy email address misaqbabakhani777@gmail.com"
          >
            <span
              className={`block text-3xl sm:text-5xl md:text-[54px] font-semibold bg-linear-to-r from-white/20 via-white/45 to-white/75 bg-clip-text text-transparent transition-all duration-300 group-hover:from-white/45 group-hover:via-white/75 group-hover:to-white/95 ${
                isRtl
                  ? "leading-[1.35] tracking-normal"
                  : "tracking-[-0.03em] leading-[1.2]"
              }`}
            >
              {t.footer.mottoLine1}
            </span>
            <span
              className={`mt-2 block text-3xl sm:text-5xl md:text-[54px] font-semibold bg-linear-to-r from-white/20 via-white/50 to-white/85 bg-clip-text text-transparent transition-all duration-300 group-hover:from-white/45 group-hover:via-white/80 group-hover:to-white ${
                isRtl
                  ? "leading-[1.35] tracking-normal"
                  : "tracking-[-0.03em] leading-[1.2]"
              }`}
            >
              {t.footer.mottoLine2}
            </span>
          </button>

          <p className="mt-8 font-mono text-[10px] sm:text-xs tracking-[0.16em] uppercase transition-colors duration-200">
            {copied ? (
              <span className="text-[#FF3366]">{t.footer.copiedFeedback}</span>
            ) : (
              <span className="text-white/40">{t.footer.copyPrompt}</span>
            )}
          </p>
        </div>

        {/* Horizontal Divider + Lower Split Grid */}
        <div className="relative z-10 border-t border-white/[0.07] grid grid-cols-1 lg:grid-cols-12">
          {/* Stay in touch + Input + Sweeping Contour Lines */}
          <div className="relative overflow-hidden lg:col-span-4 lg:border-e border-white/[0.07] p-8 sm:p-12 pb-28 sm:pb-32">
            <div className="relative z-10 max-w-sm">
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-white">
                {t.footer.stayInTouchTitle}
              </h3>
              <p className="mt-3 font-mono text-xs leading-relaxed text-white/45">
                {t.footer.stayInTouchDesc}
              </p>

              <form
                onSubmit={handleEmailSubmit}
                className="mt-7 flex items-center rounded-xl bg-white/[0.08] border border-white/[0.08] p-1.5 backdrop-blur-sm transition-colors focus-within:border-white/20"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.footer.emailPlaceholder}
                  className="w-full bg-transparent px-3 py-2 font-mono text-[11px] tracking-wider text-white placeholder:text-white/35 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-white/[0.14] px-4 py-2 text-xs font-medium text-white transition-colors duration-200 hover:bg-white/25 cursor-pointer"
                >
                  {submitted ? t.footer.sentBtn : t.footer.subscribeBtn}
                </button>
              </form>
            </div>

            <SweepingLinesGraphic />
          </div>

          {/* 4 Link Columns + Bottom Copyright Bar */}
          <div className="lg:col-span-8 p-8 sm:p-12 flex flex-col justify-between gap-14">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-6">
              {footerColumns.map((col) => (
                <div key={col.title}>
                  <h4 className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-white/35 uppercase">
                    {col.title}
                  </h4>
                  <ul className="mt-5 flex flex-col gap-3.5 text-sm">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        {"external" in link && link.external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-white/80 transition-colors duration-200 hover:text-white"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            dir={"ltr" in link && link.ltr ? "ltr" : undefined}
                            className={`text-white/80 transition-colors duration-200 hover:text-white ${
                              "ltr" in link && link.ltr ? "inline-block" : ""
                            }`}
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom Metadata Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 font-mono text-[10px] sm:text-[11px] tracking-[0.06em] text-white/35 uppercase">
              <p>
                {t.footer.roleCopyright} &nbsp;/&nbsp; © 2026{" "}
                <span className="text-white/65 underline decoration-white/25 underline-offset-4">
                  {t.hero.fullName}
                </span>
              </p>
              <p>
                {t.footer.craftedWith}{" "}
                <span className="text-white/65 underline decoration-white/25 underline-offset-4">
                  Next.js
                </span>{" "}
                &nbsp;/&nbsp; {t.footer.hostedBy}{" "}
                <span className="text-white/65 underline decoration-white/25 underline-offset-4">
                  Vercel
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
