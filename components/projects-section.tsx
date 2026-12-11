"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue } from "motion/react";
import { ArrowUpRight, Globe } from "lucide-react";

type ProjectCategory = "all" | "global" | "platforms";

interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  domain: string;
  url: string;
  category: Exclude<ProjectCategory, "all">;
  badge: string;
  description: string;
  tags: string[];
  accentFrom: string;
  accentTo: string;
  monogram: string;
}

const projects: ProjectItem[] = [
  {
    id: "bastex",
    index: "01",
    title: "Bastex Textile",
    subtitle: "Global Cotton & Fabric Manufacturing",
    domain: "bastextile.com",
    url: "https://bastextile.com/en",
    category: "global",
    badge: "International B2B · Turkey",
    description:
      "Multilingual B2B sourcing platform for a leading Turkish textile factory specializing in premium cotton supply and ethical fabric production for global fashion brands.",
    tags: ["Next.js", "Multilingual (i18n)", "B2B Sourcing", "Technical SEO"],
    accentFrom: "rgba(224, 35, 78, 0.35)",
    accentTo: "rgba(120, 14, 42, 0.08)",
    monogram: "BX",
  },
  {
    id: "izhab",
    index: "02",
    title: "IZHAB Trading",
    subtitle: "Industrial Equipment & Global Sourcing",
    domain: "izhab.org",
    url: "https://izhab.org/en",
    category: "global",
    badge: "Industrial B2B · International",
    description:
      "International trading and equipment sourcing portal connecting global enterprises with industrial machinery, pump systems, and verified power-generation manufacturers.",
    tags: ["Fullstack", "Multilingual (i18n)", "Enterprise UI", "Fast SSR"],
    accentFrom: "rgba(59, 130, 246, 0.32)",
    accentTo: "rgba(29, 78, 216, 0.08)",
    monogram: "IZ",
  },
  {
    id: "walmart-mussel",
    index: "03",
    title: "Walmart Mussel Co.",
    subtitle: "Sustainable Wool Tops Since 1951",
    domain: "walmartmussel.com",
    url: "https://walmartmussel.com/en",
    category: "global",
    badge: "Heritage Manufacturing · Germany",
    description:
      "Digital flagship for a German sustainable wool tops manufacturer operating a 94% wind-powered mill with ethical sourcing and supply-chain traceability.",
    tags: ["Next.js", "Multilingual (i18n)", "Brand Flagship", "Performance"],
    accentFrom: "rgba(16, 185, 129, 0.28)",
    accentTo: "rgba(6, 95, 70, 0.08)",
    monogram: "WM",
  },
  {
    id: "smart-electric",
    index: "04",
    title: "Smart Electric",
    subtitle: "Smart Home, Lighting & Network Store",
    domain: "smart-electric.ir",
    url: "https://smart-electric.ir/",
    category: "platforms",
    badge: "E-Commerce · Smart Home",
    description:
      "Full-featured online store offering smart home automation hardware, modern electrical and lighting systems, and enterprise networking equipment.",
    tags: ["E-Commerce", "Product Catalog", "Fullstack", "Search & Filters"],
    accentFrom: "rgba(245, 158, 11, 0.28)",
    accentTo: "rgba(146, 64, 14, 0.08)",
    monogram: "SE",
  },
  {
    id: "dr-motaghedi",
    index: "05",
    title: "Dr. Babak Motaghedi",
    subtitle: "Plastic & Reconstructive Surgery Clinic",
    domain: "dr-motaghedi.ir",
    url: "https://dr-motaghedi.ir/",
    category: "platforms",
    badge: "Healthcare · Medical Brand",
    description:
      "High-trust digital clinic and patient consultation platform for a board-certified plastic and reconstructive surgeon, crafted for clarity, speed, and conversion.",
    tags: ["Healthcare Web", "Custom UI/UX", "SEO Optimized", "Responsive"],
    accentFrom: "rgba(168, 85, 247, 0.30)",
    accentTo: "rgba(88, 28, 135, 0.08)",
    monogram: "DM",
  },
  {
    id: "totoroo",
    index: "06",
    title: "Totoroo Restaurant",
    subtitle: "Modern Japanese Dining & Digital Menu",
    domain: "totoroo.ir",
    url: "https://totoroo.ir/",
    category: "platforms",
    badge: "Hospitality · Interactive Web App",
    description:
      "Modern mobile-first digital menu and brand experience for an authentic Japanese restaurant specializing in handcrafted ramen, udon, and Japanese cuisine.",
    tags: ["Interactive Menu", "Mobile-First", "Motion UI", "Modern Web"],
    accentFrom: "rgba(244, 63, 94, 0.34)",
    accentTo: "rgba(136, 19, 55, 0.08)",
    monogram: "TR",
  },
];

const filters: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Works (6)" },
  { id: "global", label: "International & B2B" },
  { id: "platforms", label: "E-Commerce & Platforms" },
];

function ProjectCard({
  project,
  idx,
}: {
  project: ProjectItem;
  idx: number;
}) {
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

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(224, 35, 78, 0.18), transparent 70%)`;

  return (
    <motion.a
      ref={cardRef}
      href={project.url}
      target="_blank"
      rel="noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (idx % 3) * 0.08, ease: "easeOut" }}
      className="group relative flex flex-col justify-between rounded-[26px] border border-white/[0.08] bg-[#0B0B0E] p-5 sm:p-6 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#E0234E]/45 hover:shadow-[0_24px_70px_rgba(224,35,78,0.14)]"
    >
      {/* Interactive Mouse Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />

      {/* Top Browser Preview Frame */}
      <div className="relative z-10">
        <div
          className="relative h-48 sm:h-52 w-full rounded-2xl border border-white/[0.08] overflow-hidden flex flex-col justify-between p-4 transition-colors duration-300 group-hover:border-white/15"
          style={{
            backgroundColor: "#060608",
            backgroundImage: `radial-gradient(ellipse 85% 80% at 15% 10%, ${project.accentFrom}, ${project.accentTo}, transparent 80%)`,
          }}
        >
          {/* Subtle Grid Overlay inside Preview */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Browser Chrome Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20 transition-colors group-hover:bg-[#FF5F56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors group-hover:bg-[#FFBD2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15 transition-colors group-hover:bg-[#27C93F]" />
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10 px-3 py-1 font-mono text-[11px] text-white/75">
              <Globe className="h-3 w-3 text-[#FF3366]" />
              <span>{project.domain}</span>
            </div>

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.07] border border-white/10 text-white/75 transition-all duration-300 group-hover:bg-[#E0234E] group-hover:border-[#E0234E] group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          {/* Center Editorial Preview Typography */}
          <div className="relative z-10 my-auto pt-2 flex items-end justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/45">
                {project.badge}
              </p>
              <p className="mt-1 text-lg sm:text-xl font-semibold tracking-tight text-white/95">
                {project.subtitle}
              </p>
            </div>
            <span className="select-none font-mono text-3xl sm:text-4xl font-bold tracking-tighter text-white/[0.12] transition-colors duration-300 group-hover:text-white/25">
              {project.monogram}
            </span>
          </div>
        </div>

        {/* Project Meta & Description */}
        <div className="mt-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white transition-colors duration-200 group-hover:text-white">
              {project.title}
            </h3>
            <span className="font-mono text-xs text-white/35">
              /{project.index}
            </span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-white/60">
            {project.description}
          </p>
        </div>
      </div>

      {/* Bottom Tags & Live CTA */}
      <div className="relative z-10 mt-6 pt-5 border-t border-white/[0.06] flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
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
            Live in Production
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-white/80 transition-colors duration-200 group-hover:text-[#FF3366]">
            Visit Website
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="w-full bg-black text-white px-2 sm:px-3 pt-6 pb-20"
    >
      <div className="mx-auto w-full max-w-380 px-2 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] border border-white/10 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#E0234E] shadow-[0_0_10px_#E0234E]" />
              <span className="font-mono text-xs text-white/80 uppercase tracking-wider">
                Selected Production Works
              </span>
            </div>

            <h2 className="mt-5 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-white">
               Engineered for real-world impact
            </h2>

            <p className="mt-4 max-w-2xl font-mono text-sm sm:text-[15px] leading-relaxed text-white/60">
              A curated selection of international B2B platforms, e-commerce
              stores, and custom web applications shipped to production.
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
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} idx={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
