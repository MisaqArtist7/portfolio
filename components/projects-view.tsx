"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/projects-section";
import { useLanguage } from "@/lib/i18n";
import { projectMetas, type ProjectCategory } from "@/lib/projects";

export function ProjectsView() {
  const { t, isRtl } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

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
        <Navbar activePage="projects" />

        {/* Content */}
        <div className="relative z-10 mx-auto mt-12 sm:mt-16 max-w-380 pb-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="text-start">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 rounded-full bg-white/6 border border-white/10 px-4 py-1.5"
              >
                <span className="h-2 w-2 rounded-full bg-[#E0234E] shadow-[0_0_10px_#E0234E]" />
                <span className="font-mono text-xs text-white/80">
                  {t.projects.sectionBadge}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className={`mt-5 text-4xl sm:text-6xl font-semibold text-white ${
                  isRtl ? "leading-[1.22]" : "tracking-[-0.03em]"
                }`}
              >
                {t.projects.allProjectsHeading}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-4 max-w-2xl font-mono text-sm sm:text-[15px] text-white/65 leading-relaxed"
              >
                {t.projects.allProjectsSubheading}
              </motion.p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] p-1.5">
                {filters.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setActiveFilter(filter.id)}
                      className={`relative rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? "text-white"
                          : "text-white/55 hover:text-white/85"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="projectsPageFilterPill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-xl bg-[#E0234E]/20 border border-[#E0234E]/50 shadow-[0_0_20px_rgba(224,35,78,0.25)]"
                        />
                      )}
                      <span className="relative z-10">{filter.label}</span>
                    </button>
                  );
                })}
              </div>

              <Link
                href="/"
                className="inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-white/6 border border-white/10 px-5 text-sm font-medium text-white/85 transition-all duration-200 hover:bg-white/12 hover:text-white"
              >
                <BackArrow className="h-4 w-4" />
                {t.projects.backHome}
              </Link>
            </div>
          </div>

          {/* Full Projects Grid (Unlimited on /projects) */}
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
      </div>
    </main>
  );
}
