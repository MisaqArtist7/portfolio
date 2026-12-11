"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import { ArrowUpRight, Globe } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/lib/i18n";

type ProjectCategory = "all" | "global" | "platforms";

interface ProjectMeta {
  id: string;
  index: string;
  domain: string;
  url: string;
  thumbnail: string;
  category: Exclude<ProjectCategory, "all">;
}

const projectMetas: ProjectMeta[] = [
  {
    id: "ecrano",
    index: "01",
    domain: "ecrano.ir",
    url: "https://ecrano.ir/",
    thumbnail: "/projects/ecrano.png",
    category: "platforms",
  },
  {
    id: "schmitz-global",
    index: "02",
    domain: "schmitzglobal.com",
    url: "https://schmitzglobal.com/",
    thumbnail: "/projects/schmitz-global.png",
    category: "global",
  },
  {
    id: "bastex",
    index: "03",
    domain: "bastextile.com",
    url: "https://bastextile.com/en",
    thumbnail: "/projects/bastex.png",
    category: "global",
  },
  {
    id: "izhab",
    index: "04",
    domain: "izhab.org",
    url: "https://izhab.org/en",
    thumbnail: "/projects/izhab.png",
    category: "global",
  },
  {
    id: "walmart-mussel",
    index: "05",
    domain: "walmartmussel.com",
    url: "https://walmartmussel.com/en",
    thumbnail: "/projects/walmart-mussel.png",
    category: "global",
  },
  {
    id: "smart-electric",
    index: "06",
    domain: "smart-electric.ir",
    url: "https://smart-electric.ir/",
    thumbnail: "/projects/smart-electric.png",
    category: "platforms",
  },
  {
    id: "dr-motaghedi",
    index: "07",
    domain: "dr-motaghedi.ir",
    url: "https://dr-motaghedi.ir/",
    thumbnail: "/projects/dr-motaghedi.png",
    category: "platforms",
  },
  {
    id: "totoroo",
    index: "08",
    domain: "totoroo.ir",
    url: "https://totoroo.ir/",
    thumbnail: "/projects/totoroo.png",
    category: "platforms",
  },
];

function ProjectCard({
  meta,
  idx,
}: {
  meta: ProjectMeta;
  idx: number;
}) {
  const { t } = useLanguage();
  const [imgLoaded, setImgLoaded] = useState(false);
  const copy = t.projects.items[meta.id];
  const cardRef = useRef<HTMLAnchorElement>(null);
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-600);
    mouseY.set(-600);
  }

  const spotlight = useMotionTemplate`radial-gradient(440px circle at ${mouseX}px ${mouseY}px, rgba(224, 35, 78, 0.18), transparent 70%)`;

  return (
    <motion.a
      ref={cardRef}
      href={meta.url}
      target="_blank"
      rel="noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (idx % 3) * 0.08, ease: "easeOut" }}
      className="group relative flex flex-col justify-between rounded-[26px] border border-white/[0.08] bg-[#0B0B0E] p-4 sm:p-5 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E0234E]/45 hover:shadow-[0_24px_70px_rgba(224,35,78,0.16)]"
    >
      {/* Interactive Mouse Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />

      {/* Top Browser Frame with Real Screenshot */}
      <div className="relative z-10">
        <div className="rounded-2xl border border-white/10 bg-[#121216] overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.5)] transition-colors duration-300 group-hover:border-white/20">
          {/* Browser Chrome Top Bar (always LTR for window controls & domain) */}
          <div
            dir="ltr"
            className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.08] bg-[#141418]"
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20 transition-colors duration-200 group-hover:bg-[#FF5F56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors duration-200 group-hover:bg-[#FFBD2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors duration-200 group-hover:bg-[#27C93F]" />
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-black/60 border border-white/[0.08] px-3 py-0.5 font-code text-[11px] text-white/75">
              <Globe className="h-3 w-3 text-[#FF3366]" />
              <span>{meta.domain}</span>
            </div>

            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.06] text-white/70 transition-all duration-300 group-hover:bg-[#E0234E] group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          {/* Real Website Screenshot with Shimmer Skeleton */}
          <div className="relative w-full aspect-16/10 overflow-hidden bg-black">
            {!imgLoaded && (
              <Skeleton className="absolute inset-0 z-0 rounded-none border-0" />
            )}
            <Image
              src={meta.thumbnail}
              alt={`${copy.title} — ${meta.domain}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              onLoad={() => setImgLoaded(true)}
              className={`object-cover object-top transition-all duration-700 ease-out group-hover:scale-[1.04] ${
                imgLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-black/45 to-transparent" />
          </div>
        </div>

        {/* Project Meta & Description */}
        <div className="mt-5 px-1 text-start">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#FF3366]/90">
              {copy.badge}
            </span>
            <span dir="ltr" className="font-code text-xs text-white/35">
              /{meta.index}
            </span>
          </div>

          <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight text-white">
            {copy.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-white/60">
            {copy.description}
          </p>
        </div>
      </div>

      {/* Bottom Tags & Live CTA */}
      <div className="relative z-10 mt-6 pt-4 px-1 border-t border-white/[0.06] flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {copy.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 font-mono text-[11px] text-white/70"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 text-white/50">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            {t.projects.liveStatus}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-white/80 transition-colors duration-200 group-hover:text-[#FF3366]">
            {t.projects.visitWebsite}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}

export function ProjectsSection() {
  const { t, isRtl } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filters: { id: ProjectCategory; label: string }[] = [
    { id: "all", label: t.projects.filters.all },
    { id: "global", label: t.projects.filters.global },
    { id: "platforms", label: t.projects.filters.platforms },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projectMetas
      : projectMetas.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="w-full bg-black text-white px-2 sm:px-3 pt-6 pb-20"
    >
      <div className="mx-auto w-full max-w-380 px-2 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="text-start">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] border border-white/10 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#E0234E] shadow-[0_0_10px_#E0234E]" />
              <span className="font-mono text-xs text-white/80 uppercase tracking-wider">
                {t.projects.sectionBadge}
              </span>
            </div>

            <h2
              className={`mt-5 text-4xl sm:text-5xl md:text-6xl font-semibold text-white ${
                isRtl ? "leading-[1.22]" : "tracking-[-0.03em]"
              }`}
            >
              {t.projects.heading}
            </h2>

            <p className="mt-4 max-w-2xl font-mono text-sm sm:text-[15px] leading-relaxed text-white/60">
              {t.projects.subheading}
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white/[0.04] border border-white/[0.08] p-1.5 w-fit">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-white/55 hover:text-white/85"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#E0234E]/20 border border-[#E0234E]/50 shadow-[0_0_20px_rgba(224,35,78,0.25)]"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((meta, idx) => (
              <ProjectCard key={meta.id} meta={meta} idx={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
