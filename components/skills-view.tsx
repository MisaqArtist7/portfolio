"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { ArrowLeft, Code2, Database, Layers, Server } from "lucide-react";
import { Navbar } from "@/components/navbar";

const skillCategories = [
  {
    title: "Frontend Engineering",
    icon: Code2,
    description:
      "Crafting fast, accessible, and interactive user interfaces with modern React architectures.",
    skills: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "State Management",
    ],
  },
  {
    title: "Backend & Architecture",
    icon: Server,
    description:
      "Designing scalable microservices, modular monoliths, and high-throughput APIs.",
    skills: [
      "NestJS",
      "Node.js",
      "REST & GraphQL",
      "WebSockets",
      "Clean Architecture",
      "Authentication & RBAC",
      "System Design",
    ],
  },
  {
    title: "Data & Infrastructure",
    icon: Database,
    description:
      "Reliable data modeling, caching layers, and automated cloud deployments.",
    skills: [
      "PostgreSQL",
      "Redis",
      "Prisma / TypeORM",
      "Docker",
      "CI/CD Pipelines",
      "Linux & Nginx",
      "Vercel & Cloud",
    ],
  },
  {
    title: "Engineering Leadership",
    icon: Layers,
    description:
      "7+ years shipping end-to-end products from architecture to production.",
    skills: [
      "Fullstack Product Delivery",
      "Performance Optimization",
      "Code Review & Mentoring",
      "Agile Collaboration",
      "Technical Discovery",
    ],
  },
];

function SkillCard({
  category,
  index,
}: {
  category: (typeof skillCategories)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function onMouseLeave() {
    mouseX.set(-500);
    mouseY.set(-500);
  }

  const cardGlow = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(224, 35, 78, 0.18), transparent 70%)`;
  const Icon = category.icon;

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 + index * 0.08, ease: "easeOut" }}
      className="group relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 backdrop-blur-sm overflow-hidden transition-colors duration-300 hover:border-[#E0234E]/40"
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: cardGlow }}
      />

      <div className="relative z-10">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E0234E]/15 border border-[#E0234E]/35 text-[#FF3366]">
          <Icon className="h-5 w-5" />
        </div>

        <h2 className="mt-5 text-xl sm:text-2xl font-semibold tracking-tight text-white">
          {category.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-white/60">
          {category.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg bg-black/50 border border-white/10 px-3 py-1.5 font-mono text-xs text-white/80 transition-colors duration-200 group-hover:border-white/15 hover:border-[#E0234E]/50 hover:text-white"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsView() {
  return (
    <main className="min-h-screen w-full bg-black text-white px-2 sm:px-3 pt-2 sm:pt-3 pb-20">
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

        {/* Shared Navbar with Home + Active Skills */}
        <Navbar activePage="skills" />

        {/* Content */}
        <div className="relative z-10 mx-auto mt-12 sm:mt-16 max-w-380">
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
                  Resume &amp; Technical Capabilities
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="mt-5 text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-white"
              >
                Skills &amp; Experience
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-4 max-w-2xl font-mono text-sm sm:text-[15px] text-white/65 leading-relaxed"
              >
                7+ years as a Software Engineer &amp; Fullstack Specialist —
                architecting resilient backends and high-craft web interfaces.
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

          {/* Skills Interactive Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category, idx) => (
              <SkillCard key={category.title} category={category} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
