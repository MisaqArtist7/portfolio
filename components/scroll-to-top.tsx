"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
  });

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 280);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="scroll-to-top"
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          initial={{ opacity: 0, y: 18, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.85 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="group fixed bottom-5 left-3.5 sm:bottom-6 sm:left-3.5 z-40 flex h-[54px] w-[54px] items-center justify-center rounded-2xl bg-[#0D0D11]/85 backdrop-blur-2xl border border-white/[0.12] text-white/80 shadow-[0_16px_40px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-200 hover:border-[#E0234E]/60 hover:text-white hover:shadow-[0_0_28px_rgba(224,35,78,0.45)] cursor-pointer"
        >
          {/* Circular Crimson Scroll Progress Ring */}
          <svg
            viewBox="0 0 44 44"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90 p-1"
            aria-hidden="true"
          >
            <circle
              cx="22"
              cy="22"
              r="18"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
            />
            <motion.circle
              cx="22"
              cy="22"
              r="18"
              fill="none"
              stroke="#E0234E"
              strokeWidth="2.2"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
              className="drop-shadow-[0_0_6px_rgba(224,35,78,0.85)]"
            />
          </svg>

          <ArrowUp className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-[#FF4D79]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
