"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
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

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

interface DockItemData {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  external?: boolean;
  iconColorHover: string;
  tileBg: string;
  barColor: string;
  dotColor: string;
  icon: React.ComponentType<{ className?: string }>;
}

const dockItems: DockItemData[] = [
  {
    id: "github",
    label: "GitHub",
    sublabel: "@MisaqArtist7",
    href: "https://github.com/MisaqArtist7",
    external: true,
    iconColorHover: "text-white",
    tileBg:
      "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 100%)",
    barColor: "#FFFFFF",
    dotColor: "bg-white shadow-[0_0_8px_#FFFFFF]",
    icon: GitHubIcon,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    sublabel: "Misaq Babakhani",
    href: "https://www.linkedin.com/in/misaq-babakhani-58abb9426/",
    external: true,
    iconColorHover: "text-[#60A5FA]",
    tileBg:
      "linear-gradient(135deg, rgba(59,130,246,0.28) 0%, rgba(29,78,216,0.10) 100%)",
    barColor: "#3B82F6",
    dotColor: "bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]",
    icon: LinkedInIcon,
  },
  {
    id: "telegram",
    label: "Telegram",
    sublabel: "@misiartist",
    href: "https://t.me/misiartist",
    external: true,
    iconColorHover: "text-[#38BDF8]",
    tileBg:
      "linear-gradient(135deg, rgba(56,189,248,0.28) 0%, rgba(14,165,233,0.10) 100%)",
    barColor: "#38BDF8",
    dotColor: "bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]",
    icon: TelegramIcon,
  },
  {
    id: "email",
    label: "Gmail",
    sublabel: "Direct Message",
    href: "mailto:misaqbabakhani777@gmail.com",
    iconColorHover: "text-[#FF4D79]",
    tileBg:
      "linear-gradient(135deg, rgba(224,35,78,0.32) 0%, rgba(153,17,51,0.12) 100%)",
    barColor: "#E0234E",
    dotColor: "bg-[#E0234E] shadow-[0_0_8px_#E0234E]",
    icon: Mail,
  },
];

export function SocialDock() {
  const { t } = useLanguage();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [phoneHovered, setPhoneHovered] = useState(false);

  return (
    <motion.aside
      dir="ltr"
      aria-label="Social Media and Direct Call Dock"
      initial={{ opacity: 0, x: -22 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, delay: 0.25, ease: "easeOut" }}
      onMouseLeave={() => {
        setHoveredId(null);
        setPhoneHovered(false);
      }}
      className="hidden sm:flex fixed left-3.5 top-1/2 -translate-y-1/2 z-40 w-[58px] flex-col items-center rounded-[22px] bg-[#0D0D11]/85 backdrop-blur-2xl border border-white/[0.12] py-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)]"
    >
      {/* Subtle Top Crimson Ambient Sheen */}
      <div className="pointer-events-none absolute inset-x-2 top-0 h-px bg-linear-to-r from-transparent via-[#E0234E]/60 to-transparent" />

      {/* Top Dock Handle Pill */}
      <div className="mb-2 flex items-center justify-center">
        <span className="h-1 w-4 rounded-full bg-white/15" />
      </div>

      {/* Social Icon Slots with Gliding Magnetic Hover Tile */}
      <div className="flex flex-col items-center gap-1.5 w-full px-1.5">
        {dockItems.map((item) => {
          const Icon = item.icon;
          const isHovered = hoveredId === item.id;

          return (
            <div
              key={item.id}
              className="relative flex w-full items-center justify-center"
            >
              {/* Gliding Left Edge Active Bar */}
              {isHovered && (
                <motion.span
                  layoutId="ubuntuDockLeftBar"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  style={{
                    backgroundColor: item.barColor,
                    boxShadow: `0 0 12px ${item.barColor}`,
                  }}
                  className="pointer-events-none absolute -left-1.5 h-5 w-[3px] rounded-r-full"
                />
              )}

              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                aria-label={`${item.label} (${item.sublabel})`}
                onMouseEnter={() => {
                  setPhoneHovered(false);
                  setHoveredId(item.id);
                }}
                className="relative flex h-11 w-11 items-center justify-center rounded-2xl select-none"
              >
                {isHovered && (
                  <motion.span
                    layoutId="ubuntuDockTile"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 30,
                    }}
                    style={{ background: item.tileBg }}
                    className="pointer-events-none absolute inset-0 rounded-2xl border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                  />
                )}

                <Icon
                  className={`relative z-10 h-[19px] w-[19px] transition-all duration-200 ${
                    isHovered
                      ? `${item.iconColorHover} scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.25)]`
                      : "text-white/60"
                  }`}
                />
              </a>

              {/* Glass Tooltip Card on the Right */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, x: -8, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -6, scale: 0.96 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="pointer-events-none absolute left-full ml-3.5 flex items-center gap-3 whitespace-nowrap rounded-xl bg-[#121217]/95 border border-white/12 px-3.5 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                  >
                    <span className={`h-2 w-2 rounded-full ${item.dotColor}`} />
                    <div>
                      <p className="text-xs font-semibold text-white leading-none">
                        {item.label}
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-white/55 leading-none">
                        {item.id === "email" ? t.dock.directMessage : item.sublabel}
                      </p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/40" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Separator Line */}
      <div className="my-2.5 w-8 border-t border-white/12" />

      {/* Featured Bold Direct Call Slot Inside the Dock */}
      <div className="relative flex w-full items-center justify-center px-1.5">
        {/* Bold Permanent Left Crimson Accent Bar on Hover */}
        <span
          className={`pointer-events-none absolute -left-0 h-6 w-[3px] rounded-r-full bg-[#FF3366] shadow-[0_0_12px_#FF3366] transition-opacity duration-200 ${
            phoneHovered ? "opacity-100" : "opacity-65"
          }`}
        />

        <a
          href="tel:+989302340279"
          aria-label="Call Misaq Babakhani: 0930 234 0279"
          onMouseEnter={() => {
            setHoveredId(null);
            setPhoneHovered(true);
          }}
          onMouseLeave={() => setPhoneHovered(false)}
          className="group relative flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-[#FF3366] via-[#E0234E] to-[#A81034] text-white border border-[#FF85A2]/50 shadow-[0_0_20px_rgba(224,35,78,0.6),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-200 hover:shadow-[0_0_30px_rgba(255,51,102,0.95)] hover:brightness-110 select-none"
        >
          <Phone
            strokeWidth={2.4}
            className="h-5 w-5 text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)] transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110"
          />

          {/* Live Ping Corner Badge */}
          <span className="pointer-events-none absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 border border-[#0D0D11]" />
          </span>
        </a>

        {/* Bold Highlighted Direct Call Tooltip on the Right */}
        <AnimatePresence>
          {phoneHovered && (
            <motion.div
              initial={{ opacity: 0, x: -8, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -6, scale: 0.96 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="pointer-events-none absolute left-full ml-3.5 flex items-center gap-3 whitespace-nowrap rounded-xl bg-linear-to-r from-[#1A090E]/95 to-[#121217]/95 border border-[#E0234E]/55 px-4 py-2.5 shadow-[0_14px_36px_rgba(224,35,78,0.28)] backdrop-blur-xl"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              <div>
                <p className="text-xs font-bold text-white leading-none">
                  {t.dock.callNow}
                </p>
                <p className="mt-1 font-mono text-xs font-semibold text-[#FF6B8B] leading-none">
                  0930 234 0279
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
