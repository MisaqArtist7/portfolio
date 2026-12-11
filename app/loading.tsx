import { Skeleton } from "@/components/ui/skeleton";

export default function HomeLoading() {
  return (
    <div className="w-full bg-black text-white px-2 sm:px-3 pt-2 sm:pt-3 pb-20">
      {/* Hero Skeleton Card */}
      <div
        className="relative mx-auto w-full min-h-[82vh] sm:min-h-[86vh] rounded-[24px] sm:rounded-[32px] overflow-hidden border border-white/[0.08] flex flex-col justify-between px-6 sm:px-14 py-6 sm:py-9"
        style={{ backgroundColor: "#080204" }}
      >
        {/* Subtle Crimson Ambient Glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 50% 45% at 0% 0%, rgba(224, 35, 78, 0.45) 0%, transparent 72%)",
          }}
        />

        {/* Pill Navbar Skeleton */}
        <Skeleton className="relative z-10 mx-auto h-13 w-full max-w-310 rounded-full" />

        {/* Center Hero 2-Col Skeleton */}
        <div className="relative z-10 my-auto mx-auto w-full max-w-380 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start gap-5">
            <Skeleton className="h-8 w-64 rounded-full" />
            <div className="space-y-3 w-full max-w-md flex flex-col items-center lg:items-start">
              <Skeleton className="h-16 sm:h-20 w-72 sm:w-96 rounded-2xl" />
              <Skeleton className="h-16 sm:h-20 w-80 sm:w-[430px] rounded-2xl" />
            </div>
            <div className="space-y-2.5 w-full max-w-xl pt-2">
              <Skeleton className="h-4 w-full rounded-lg" />
              <Skeleton className="h-4 w-5/6 rounded-lg" />
              <Skeleton className="h-4 w-2/3 rounded-lg" />
            </div>
            <div className="flex items-center gap-4 pt-3">
              <Skeleton className="h-12 w-36 rounded-xl" />
              <Skeleton className="h-12 w-28 rounded-xl" />
            </div>
          </div>

          {/* Portrait Skeleton */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <Skeleton className="w-full max-w-[320px] sm:max-w-90 aspect-4/5 rounded-[28px]" />
          </div>
        </div>

        {/* Bottom Stats + Loading Spinner Indicator */}
        <div className="relative z-10 flex items-end justify-between">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.04] border border-white/10 px-3.5 py-1.5">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#E0234E] border-t-transparent animate-spin" />
            <span className="text-xs text-white/60">Loading...</span>
          </div>
          <div className="flex flex-col gap-2 items-end">
            <Skeleton className="h-4 w-44 rounded-md" />
            <Skeleton className="h-4 w-52 rounded-md" />
            <Skeleton className="h-4 w-40 rounded-md" />
          </div>
        </div>
      </div>

      {/* Projects Grid Skeleton */}
      <div className="mx-auto mt-16 w-full max-w-380 px-2 sm:px-6">
        <Skeleton className="h-7 w-52 rounded-full" />
        <Skeleton className="mt-5 h-12 w-96 max-w-full rounded-2xl" />
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-[26px] border border-white/[0.08] bg-[#0B0B0E] p-4 sm:p-5 space-y-5"
            >
              <Skeleton className="w-full aspect-16/10 rounded-2xl" />
              <div className="space-y-2.5">
                <Skeleton className="h-3.5 w-36 rounded-md" />
                <Skeleton className="h-7 w-56 rounded-lg" />
                <Skeleton className="h-4 w-full rounded-md" />
                <Skeleton className="h-4 w-4/5 rounded-md" />
              </div>
              <div className="flex gap-2 pt-2">
                <Skeleton className="h-6 w-20 rounded-lg" />
                <Skeleton className="h-6 w-24 rounded-lg" />
                <Skeleton className="h-6 w-16 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
