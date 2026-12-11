"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MisaqLogo } from "@/components/logo";
import { Skeleton } from "@/components/ui/skeleton";

export function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="site-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-black px-2 sm:px-3 pt-2 sm:pt-3 pb-4 overflow-hidden"
        >
          <div
            className="relative mx-auto w-full h-full rounded-[24px] sm:rounded-[32px] overflow-hidden border border-white/[0.08] flex flex-col justify-between px-6 sm:px-14 py-6 sm:py-9"
            style={{ backgroundColor: "#080204" }}
          >
            {/* Subtle Crimson Corner Glows */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: [
                  "radial-gradient(ellipse 52% 48% at 0% 0%, rgba(224, 35, 78, 0.55) 0%, transparent 72%)",
                  "radial-gradient(ellipse 48% 44% at 100% 0%, rgba(196, 22, 62, 0.42) 0%, transparent 72%)",
                ].join(", "),
              }}
            />

            {/* Top Pill Navbar Skeleton Shimmer */}
            <Skeleton className="relative z-10 mx-auto h-13 w-full max-w-310 rounded-full opacity-70" />

            {/* Background Subtle Hero Layout Skeleton Shimmer + Foreground Brand Loader */}
            <div className="relative z-10 my-auto mx-auto w-full max-w-380 flex flex-col items-center justify-center">
              {/* Background Skeleton Preview Grid */}
              <div className="pointer-events-none w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-10 opacity-35">
                <div className="lg:col-span-7 flex flex-col items-center lg:items-start gap-4">
                  <Skeleton className="h-7 w-56 rounded-full" />
                  <Skeleton className="h-16 w-72 sm:w-96 rounded-2xl" />
                  <Skeleton className="h-16 w-64 sm:w-80 rounded-2xl" />
                  <Skeleton className="h-4 w-80 max-w-full rounded-lg mt-2" />
                  <div className="flex gap-3 mt-2">
                    <Skeleton className="h-11 w-32 rounded-xl" />
                    <Skeleton className="h-11 w-24 rounded-xl" />
                  </div>
                </div>
                <div className="hidden lg:flex lg:col-span-5 justify-end">
                  <Skeleton className="w-80 aspect-4/5 rounded-[28px]" />
                </div>
              </div>

              {/* Center Floating Brand Loader Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                dir="ltr"
                className="absolute flex flex-col items-center gap-5 rounded-3xl bg-black/75 backdrop-blur-2xl border border-white/12 px-9 py-7 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_50px_rgba(224,35,78,0.18)]"
              >
                <div className="flex items-center gap-3.5">
                  {/* Glowing Crimson Spinner Ring */}
                  <span className="relative flex h-5 w-5 items-center justify-center">
                    <span className="absolute inset-0 rounded-full border-2 border-[#E0234E]/25" />
                    <span className="absolute inset-0 rounded-full border-2 border-[#FF3366] border-t-transparent animate-spin" />
                  </span>
                  <MisaqLogo className="text-[19px] sm:text-[21px]" />
                </div>

                {/* Animated Glowing Crimson Progress Bar */}
                <div className="relative h-1 w-48 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ scaleX: 0.08 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full origin-left rounded-full bg-linear-to-r from-[#991133] via-[#E0234E] to-[#FF6B8B] shadow-[0_0_14px_#E0234E]"
                  />
                </div>
              </motion.div>
            </div>

            {/* Bottom Shimmer Stats */}
            <div className="relative z-10 flex justify-end opacity-55">
              <div className="flex flex-col gap-2 items-end">
                <Skeleton className="h-3.5 w-36 rounded-md" />
                <Skeleton className="h-3.5 w-44 rounded-md" />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
