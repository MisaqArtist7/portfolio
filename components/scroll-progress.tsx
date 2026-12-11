"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const tipLeft = useTransform(smoothProgress, (v) => `${v * 100}%`);
  const tipOpacity = useTransform(smoothProgress, [0, 0.02, 0.99, 1], [0, 1, 1, 0.85]);

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 z-50 h-1"
    >
      {/* Subtle dark track */}
      <div className="absolute inset-0 bg-white/[0.04]" />

      {/* Ambient Blurred Crimson Downlight Glow */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="absolute inset-x-0 top-0 h-2.5 origin-left bg-linear-to-r from-[#991133]/60 via-[#E0234E]/85 to-[#FF4D79] blur-[6px]"
      />

      {/* Crisp Glowing Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="relative h-[3px] w-full origin-left bg-linear-to-r from-[#991133] via-[#E0234E] to-[#FF6B8B] shadow-[0_0_14px_rgba(224,35,78,0.95),0_0_28px_rgba(255,51,102,0.65)]"
      />

      {/* Leading-Edge Spotlight Flare / Beam */}
      <motion.div
        style={{ left: tipLeft, opacity: tipOpacity }}
        className="absolute top-0 -translate-x-1/2"
      >
        {/* Bright white-rose core spark */}
        <div className="h-[3px] w-8 rounded-full bg-linear-to-r from-transparent via-white to-white shadow-[0_0_14px_#FFFFFF,0_0_24px_#FF3366]" />
        {/* Downward spotlight cone */}
        <div className="mx-auto -mt-0.5 h-6 w-20 -translate-x-1/4 rounded-full bg-[#FF3366]/45 blur-md" />
      </motion.div>
    </div>
  );
}
