import { Skeleton } from "@/components/ui/skeleton";

export default function SkillsLoading() {
  return (
    <div className="w-full bg-black text-white px-2 sm:px-3 pt-2 sm:pt-3 pb-10">
      <div
        className="relative mx-auto w-full min-h-[86vh] rounded-[24px] sm:rounded-[32px] overflow-hidden border border-white/[0.08] px-6 sm:px-14 py-6 sm:py-9"
        style={{ backgroundColor: "#080204" }}
      >
        <Skeleton className="mx-auto h-13 w-full max-w-310 rounded-full" />

        <div className="mx-auto mt-12 sm:mt-16 max-w-380">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-4">
              <Skeleton className="h-7 w-60 rounded-full" />
              <Skeleton className="h-14 w-80 sm:w-[420px] max-w-full rounded-2xl" />
              <Skeleton className="h-4 w-96 max-w-full rounded-lg" />
            </div>
            <Skeleton className="h-11 w-36 rounded-xl" />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 space-y-5"
              >
                <Skeleton className="h-11 w-11 rounded-2xl" />
                <Skeleton className="h-7 w-56 rounded-lg" />
                <Skeleton className="h-4 w-full rounded-md" />
                <div className="flex flex-wrap gap-2 pt-2">
                  {[0, 1, 2, 3, 4].map((j) => (
                    <Skeleton key={j} className="h-7 w-24 rounded-lg" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
