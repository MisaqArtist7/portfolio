"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { Navbar } from "@/components/navbar";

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

const OFFICE_LAT = 35.68417989525808;
const OFFICE_LNG = 52.02559091108617;
const GOOGLE_MAPS_VIEW_URL = `https://www.google.com/maps?q=${OFFICE_LAT},${OFFICE_LNG}`;
const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${OFFICE_LAT},${OFFICE_LNG}`;
const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${OFFICE_LAT},${OFFICE_LNG}&z=16&output=embed`;

interface ChannelItem {
  id: string;
  label: string;
  value: string;
  copyValue?: string;
  sub: string;
  href: string;
  external?: boolean;
  accent: string;
  iconBg: string;
  icon: React.ComponentType<{ className?: string }>;
}

const channels: ChannelItem[] = [
  {
    id: "phone",
    label: "Direct Phone",
    value: "0930 234 0279",
    copyValue: "09302340279",
    sub: "Available for calls & WhatsApp",
    href: "tel:+989302340279",
    accent: "hover:border-[#E0234E]/50",
    iconBg: "bg-[#E0234E]/15 border-[#E0234E]/35 text-[#FF4D79]",
    icon: Phone,
  },
  {
    id: "telegram",
    label: "Telegram",
    value: "@misiartist",
    copyValue: "@misiartist",
    sub: "Fastest direct messaging",
    href: "https://t.me/misiartist",
    external: true,
    accent: "hover:border-[#38BDF8]/50",
    iconBg: "bg-[#38BDF8]/15 border-[#38BDF8]/35 text-[#38BDF8]",
    icon: TelegramIcon,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "Misaq Babakhani",
    sub: "Professional network & profile",
    href: "https://www.linkedin.com/in/misaq-babakhani-58abb9426/",
    external: true,
    accent: "hover:border-[#3B82F6]/50",
    iconBg: "bg-[#3B82F6]/15 border-[#3B82F6]/35 text-[#60A5FA]",
    icon: LinkedInIcon,
  },
  {
    id: "email",
    label: "Email Address",
    value: "misaqbabakhani777@gmail.com",
    copyValue: "misaqbabakhani777@gmail.com",
    sub: "Project briefs & inquiries",
    href: "mailto:misaqbabakhani777@gmail.com",
    accent: "hover:border-[#E0234E]/50",
    iconBg: "bg-[#E0234E]/15 border-[#E0234E]/35 text-[#FF4D79]",
    icon: Mail,
  },
];

const projectTypes = [
  "Fullstack Web App",
  "SaaS Platform",
  "E-Commerce",
  "B2B / Corporate",
  "Technical Consulting",
];

function ChannelCard({
  item,
  index,
}: {
  item: ChannelItem;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const [copied, setCopied] = useState(false);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function onMouseLeave() {
    mouseX.set(-400);
    mouseY.set(-400);
  }

  function handleCopy(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!item.copyValue) return;
    navigator.clipboard?.writeText(item.copyValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(224, 35, 78, 0.16), transparent 70%)`;
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 + index * 0.07, ease: "easeOut" }}
      className={`group relative rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 ${item.accent}`}
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />

      <div className="relative z-10 flex flex-col justify-between h-full gap-5">
        <div className="flex items-center justify-between">
          <div
            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${item.iconBg}`}
          >
            <Icon className="h-5 w-5" />
          </div>

          <div className="flex items-center gap-1.5">
            {item.copyValue && (
              <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copy ${item.label}`}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-white/65 transition-colors hover:bg-white/[0.14] hover:text-white cursor-pointer"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            )}

            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              aria-label={`Open ${item.label}`}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-white/65 transition-all hover:bg-[#E0234E] hover:border-[#E0234E] hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <a
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noreferrer" : undefined}
          className="block"
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-white/45">
            {item.label}
          </p>
          <p className="mt-1.5 text-base sm:text-lg font-semibold tracking-tight text-white break-all">
            {item.value}
          </p>
          <p className="mt-1 text-xs text-white/50">{item.sub}</p>
        </a>
      </div>
    </motion.div>
  );
}

export function ContactView() {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [selectedType, setSelectedType] = useState(projectTypes[0]);
  const [message, setMessage] = useState("");
  const [coordsCopied, setCoordsCopied] = useState(false);

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = `New Project Inquiry (${selectedType}) — ${name}`;
    const body = `Name: ${name}\nContact: ${contactInfo}\nProject Type: ${selectedType}\n\nMessage:\n${message}`;
    window.location.href = `mailto:misaqbabakhani777@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  function handleCopyCoords() {
    navigator.clipboard?.writeText(`${OFFICE_LAT}, ${OFFICE_LNG}`);
    setCoordsCopied(true);
    setTimeout(() => setCoordsCopied(false), 2000);
  }

  return (
    <main className="w-full bg-black text-white px-2 sm:px-3 pt-2 sm:pt-3 pb-10">
      <div
        className="relative mx-auto w-full min-h-[86vh] rounded-[24px] sm:rounded-[32px] overflow-hidden border border-white/[0.08] px-6 sm:px-14 py-6 sm:py-9"
        style={{ backgroundColor: "#080204" }}
      >
        {/* Crimson Ambient Corner Glows */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: [
              "radial-gradient(ellipse 52% 45% at 0% 0%, rgba(224, 35, 78, 0.62) 0%, rgba(138, 12, 42, 0.25) 45%, transparent 75%)",
              "radial-gradient(ellipse 48% 42% at 100% 0%, rgba(196, 22, 62, 0.52) 0%, rgba(112, 10, 34, 0.22) 45%, transparent 75%)",
            ].join(", "),
          }}
        />

        {/* Film Grain / Noise Texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "180px 180px",
          }}
        />

        {/* Shared Navbar */}
        <Navbar activePage="contact" />

        {/* Main Content */}
        <div className="relative z-10 mx-auto mt-12 sm:mt-16 max-w-380 pb-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 rounded-full bg-white/6 border border-white/10 px-4 py-1.5"
              >
                <span className="h-2 w-2 rounded-full bg-[#E0234E] shadow-[0_0_10px_#E0234E]" />
                <span className="font-mono text-xs text-white/80">
                  Direct Channels &amp; Office Location
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="mt-5 text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-white"
              >
                Get in Touch
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-4 max-w-2xl font-mono text-sm sm:text-[15px] text-white/65 leading-relaxed"
              >
                Have a product idea, enterprise platform, or fullstack system in
                mind? Reach out directly or visit my office.
              </motion.p>
            </div>

            <Link
              href="/"
              className="inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-white/6 border border-white/10 px-5 text-sm font-medium text-white/85 transition-all duration-200 hover:bg-white/12 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>

          {/* 4 Direct Channel Cards */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {channels.map((item, idx) => (
              <ChannelCard key={item.id} item={item} index={idx} />
            ))}
          </div>

          {/* Lower Split: Inquiry Form + Interactive Office Map */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Project Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="lg:col-span-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 backdrop-blur-sm flex flex-col justify-between"
            >
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-white">
                  Send a Project Brief
                </h2>
                <p className="mt-2 text-sm text-white/55">
                  Fill out the details below or message me directly on Telegram
                  for an immediate response.
                </p>

                <form onSubmit={handleFormSubmit} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-white/50 mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full rounded-xl bg-black/55 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#E0234E]/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-white/50 mb-2">
                        Email or Phone
                      </label>
                      <input
                        type="text"
                        required
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="you@company.com / 0912..."
                        className="w-full rounded-xl bg-black/55 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#E0234E]/60 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Project Type Selector */}
                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-white/50 mb-2.5">
                      Project Scope
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => {
                        const active = selectedType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setSelectedType(type)}
                            className={`rounded-xl px-3.5 py-2 font-mono text-xs transition-all cursor-pointer border ${
                              active
                                ? "bg-[#E0234E]/20 border-[#E0234E]/60 text-white shadow-[0_0_16px_rgba(224,35,78,0.25)]"
                                : "bg-black/45 border-white/10 text-white/60 hover:border-white/20 hover:text-white"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-white/50 mb-2">
                      Project Details
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your goals, timeline, and requirements..."
                      className="w-full resize-none rounded-xl bg-black/55 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#E0234E]/60 transition-colors"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-black shadow-[0_0_24px_rgba(255,255,255,0.16)] transition-all duration-200 hover:bg-white/90 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      Send Inquiry
                    </button>

                    <a
                      href="https://t.me/misiartist"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#38BDF8]/12 border border-[#38BDF8]/35 px-5 text-sm font-medium text-[#7DD3FC] transition-all duration-200 hover:bg-[#38BDF8]/22 hover:text-white"
                    >
                      <TelegramIcon className="h-4 w-4" />
                      Chat on Telegram
                    </a>
                  </div>
                </form>
              </div>
            </motion.div>

            {/* Right: Live Office Location Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38 }}
              className="lg:col-span-6 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 backdrop-blur-sm flex flex-col justify-between gap-5"
            >
              {/* Top Office Info Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 px-1">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E0234E]/15 border border-[#E0234E]/35 text-[#FF4D79]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight text-white">
                      Office Location
                    </h2>
                    <p className="mt-1 font-mono text-xs text-white/55">
                      Tehran Province · Damavand
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCoords}
                  className="inline-flex items-center gap-2 rounded-xl bg-black/55 border border-white/10 px-3 py-2 font-mono text-[11px] text-white/75 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                >
                  {coordsCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Coordinates Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-white/50" />
                      <span>35.68418° N, 52.02559° E</span>
                    </>
                  )}
                </button>
              </div>

              {/* Dark-Themed Embedded Interactive Map */}
              <div className="relative w-full min-h-[320px] flex-1 rounded-2xl overflow-hidden border border-white/12 bg-[#0B0B0E]">
                <iframe
                  title="Misaq Babakhani Office Location Map"
                  src={GOOGLE_MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full min-h-[320px] border-0"
                  style={{
                    filter:
                      "invert(90%) hue-rotate(180deg) brightness(95%) contrast(92%)",
                  }}
                />
              </div>

              {/* Bottom Map Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-white/55">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
                  In-person meetings by appointment
                </span>

                <div className="flex items-center gap-2.5">
                  <a
                    href={GOOGLE_MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#E0234E] px-4 text-xs font-semibold text-white shadow-[0_0_20px_rgba(224,35,78,0.4)] transition-all hover:bg-[#FF3366]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Get Directions
                  </a>
                  <a
                    href={GOOGLE_MAPS_VIEW_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white/[0.06] border border-white/10 px-4 text-xs font-medium text-white/85 transition-colors hover:bg-white/[0.12] hover:text-white"
                  >
                    Open Maps
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
