"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { MisaqLogo } from "@/components/logo";
import { useLanguage, type Locale } from "@/lib/i18n";

const locales: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "fa", label: "FA" },
];

export function Navbar({
  activePage = "home",
}: {
  activePage?: "home" | "projects" | "skills" | "contact";
}) {
  const { locale, setLocale, t } = useLanguage();

  const navLinks = [
    { id: "home", label: t.nav.home, href: "/" },
    { id: "projects", label: t.nav.projects, href: "/projects" },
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
      <nav className="hidden sm:flex items-center gap-7 text-sm font-medium text-white/75">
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

      {/* Trilingual EN / DE / FA Pill Switcher */}
      <div
        dir="ltr"
        role="group"
        aria-label="Select Language"
        className="flex items-center rounded-full bg-white/[0.06] border border-white/10 p-0.5 shrink-0"
      >
        {locales.map((item) => {
          const active = locale === item.code;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => setLocale(item.code)}
              className={`relative rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider transition-colors duration-200 cursor-pointer ${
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
    </motion.header>
  );
}
