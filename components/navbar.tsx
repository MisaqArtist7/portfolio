"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Mail, Phone } from "lucide-react";
import { MisaqLogo } from "@/components/logo";
import { useLanguage, type Locale } from "@/lib/i18n";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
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

const locales: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "fa", label: "FA" },
];

export function Navbar({
  activePage = "home",
}: {
  activePage?: "home" | "skills" | "contact";
}) {
  const { locale, setLocale, t } = useLanguage();

  const navLinks = [
    { id: "home", label: t.nav.home, href: "/" },
    { id: "projects", label: t.nav.projects, href: "/#projects" },
    { id: "skills", label: t.nav.skills, href: "/skills" },
    { id: "contact", label: t.nav.contact, href: "/contact" },
  ] as const;

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative z-10 mx-auto w-full max-w-310 flex items-center justify-between gap-3 rounded-full bg-black/45 backdrop-blur-md border border-white/10 px-5 sm:px-7 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
    >
      {/* Logotype (always LTR so Latin wordmark + diamond dot stays exact) */}
      <Link
        href="/"
        dir="ltr"
        className="flex items-center group shrink-0"
        aria-label="Misaq Babakhani Home"
      >
        <MisaqLogo />
      </Link>

      {/* Center Links */}
      <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/75">
        {navLinks.map((item) => {
          const isActive = item.id === activePage;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`relative transition-colors duration-200 hover:text-white ${
                isActive ? "text-white" : "text-white/70"
              }`}
            >
              {item.label}
              {isActive && (
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[#E0234E] shadow-[0_0_8px_#E0234E]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Right Controls: Language Switcher + Social Icons */}
      <div className="flex items-center gap-3">
        {/* Trilingual EN / DE / FA Pill Switcher */}
        <div
          dir="ltr"
          role="group"
          aria-label="Select Language"
          className="flex items-center rounded-full bg-white/[0.06] border border-white/10 p-0.5"
        >
          {locales.map((item) => {
            const active = locale === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setLocale(item.code)}
                className={`relative rounded-full px-2.5 py-1 font-code text-[11px] font-semibold tracking-wider transition-colors duration-200 cursor-pointer ${
                  active ? "text-white" : "text-white/55 hover:text-white/85"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbarLocalePill"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#E0234E] shadow-[0_0_12px_rgba(224,35,78,0.65)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Social Icons */}
        <div className="hidden sm:flex items-center gap-3 text-white/75">
          <a
            href="https://github.com/MisaqArtist7"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors duration-200 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href="https://t.me/misiartist"
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
            className="transition-colors duration-200 hover:text-white"
          >
            <TelegramIcon className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/misaq-babakhani-58abb9426/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors duration-200 hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href="tel:+989302340279"
            aria-label="Phone +98 930 234 0279"
            className="transition-colors duration-200 hover:text-white"
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href="mailto:misaqbabakhani777@gmail.com"
            aria-label="Email"
            className="transition-colors duration-200 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
