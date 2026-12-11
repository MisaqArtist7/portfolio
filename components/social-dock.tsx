"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { Mail, Phone } from "lucide-react";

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
  href: string;
  external?: boolean;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
}

const dockItems: DockItemData[] = [
  {
    id: "github",
    label: "GitHub · @MisaqArtist7",
    href: "https://github.com/MisaqArtist7",
    external: true,
    accent: "group-hover:border-white/35 group-hover:text-white",
    icon: GitHubIcon,
  },
  {
    id: "linkedin",
    label: "LinkedIn · Misaq Babakhani",
    href: "https://www.linkedin.com/in/misaq-babakhani-58abb9426/",
    external: true,
    accent: "group-hover:border-[#3B82F6]/60 group-hover:text-[#60A5FA]",
    icon: LinkedInIcon,
  },
  {
    id: "telegram",
    label: "Telegram · @misiartist",
    href: "https://t.me/misiartist",
    external: true,
    accent: "group-hover:border-[#38BDF8]/60 group-hover:text-[#38BDF8]",
    icon: TelegramIcon,
  },
  {
    id: "email",
    label: "misaqbabakhani777@gmail.com",
    href: "mailto:misaqbabakhani777@gmail.com",
    accent: "group-hover:border-[#E0234E]/60 group-hover:text-[#FF3366]",
    icon: Mail,
  },
];

function DockIconItem({
  item,
  mouseY,
}: {
  item: DockItemData;
  mouseY: MotionValue<number>;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseY, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { y: 0, height: 0 };
    return val - bounds.y - bounds.height / 2;
  });

  const sizeSync = useTransform(distance, [-110, 0, 110], [42, 56, 42]);
  const size = useSpring(sizeSync, {
    mass: 0.12,
    stiffness: 220,
    damping: 16,
  });

  const Icon = item.icon;

  return (
    <div className="relative flex items-center">
      {/* Left Linux-Dock Active/Hover Indicator Pip */}
      <span
        className={`absolute -left-1.5 h-1.5 w-1.5 rounded-full bg-[#E0234E] shadow-[0_0_8px_#E0234E] transition-all duration-200 ${
          hovered ? "opacity-100 scale-100" : "opacity-0 scale-50"
        }`}
      />

      <motion.a
        ref={ref}
        href={item.href}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noreferrer" : undefined}
        aria-label={item.label}
        style={{ width: size, height: size }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`group relative flex items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-white/75 backdrop-blur-md shadow-[0_6px_18px_rgba(0,0,0,0.4)] transition-colors duration-200 hover:bg-white/[0.12] ${item.accent}`}
      >
        <Icon className="h-[46%] w-[46%] transition-transform duration-200 group-hover:scale-110" />
      </motion.a>

      {/* Linux Dock Tooltip Pill to the Right */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: -6, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -6, scale: 0.95 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="pointer-events-none absolute left-full ml-3.5 whitespace-nowrap rounded-lg bg-[#111114]/95 border border-white/15 px-3 py-1.5 font-mono text-xs text-white shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md"
          >
            {item.label}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SocialDock() {
  const mouseY = useMotionValue(Infinity);
  const [phoneHovered, setPhoneHovered] = useState(false);

  return (
    <>
      {/* Left Linux-Style Vertical Social Dock */}
      <motion.aside
        aria-label="Social Media Dock"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        onMouseMove={(e) => mouseY.set(e.clientY)}
        onMouseLeave={() => mouseY.set(Infinity)}
        className="hidden sm:flex fixed left-3.5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2.5 rounded-2xl bg-black/55 backdrop-blur-xl border border-white/12 px-2.5 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)]"
      >
        {/* Top subtle Linux workspace dot indicator */}
        <div className="mb-0.5 flex flex-col items-center gap-1">
          <span className="h-1 w-4 rounded-full bg-white/20" />
        </div>

        {dockItems.map((item) => (
          <DockIconItem key={item.id} item={item} mouseY={mouseY} />
        ))}
      </motion.aside>

      {/* Bottom-Left Floating Phone Call Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.45, ease: "easeOut" }}
        className="fixed bottom-5 left-4 sm:bottom-6 sm:left-4 z-40 flex items-center"
      >
        <a
          href="tel:+989302340279"
          aria-label="Call Misaq Babakhani: 09302340279"
          onMouseEnter={() => setPhoneHovered(true)}
          onMouseLeave={() => setPhoneHovered(false)}
          className="group relative flex h-13 w-13 items-center justify-center rounded-2xl bg-linear-to-br from-[#FF3366] to-[#B8143A] text-white border border-white/20 shadow-[0_0_28px_rgba(224,35,78,0.55),0_10px_30px_rgba(0,0,0,0.65)] transition-all duration-300 hover:scale-108 hover:shadow-[0_0_38px_rgba(255,51,102,0.85)]"
        >
          {/* Ambient Pulse Halo */}
          <span className="pointer-events-none absolute -inset-1 rounded-2xl bg-[#E0234E]/35 blur-md transition-opacity duration-300 group-hover:opacity-100 opacity-70 animate-pulse" />

          <Phone className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
        </a>

        {/* Sliding Phone Number Pill on Hover */}
        <AnimatePresence>
          {phoneHovered && (
            <motion.div
              initial={{ opacity: 0, x: -8, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -8, scale: 0.95 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="pointer-events-none ml-3 whitespace-nowrap rounded-xl bg-[#111114]/95 border border-[#E0234E]/45 px-3.5 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.75)] backdrop-blur-md"
            >
              <p className="text-[11px] font-semibold text-white leading-none">
                Direct Call
              </p>
              <p className="mt-1 font-mono text-xs text-[#FF6B8B] leading-none">
                0930 234 0279
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
