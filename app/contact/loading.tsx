import { Skeleton } from "@/components/ui/skeleton";

export default function ContactLoading() {
  return (
    <div className="w-full bg-black text-white px-2 sm:px-3 pt-2 sm:pt-3 pb-10">
      <div
        className="relative mx-auto w-full min-h-[86vh] rounded-[24px] sm:rounded-[32px] overflow-hidden border border-white/[0.08] px-6 sm:px-14 py-6 sm:py-9"
        style={{ backgroundColor: "#080204" }}
      >
        <Skeleton className="mx-auto h-13 w-full max-w-310 rounded-full" />

        <div className="mx-auto mt-12 sm:mt-16 max-w-380 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-4">
              <Skeleton className="h-7 w-64 rounded-full" />
              <Skeleton className="h-14 w-72 sm:w-96 max-w-full rounded-2xl" />
              <Skeleton className="h-4 w-[440px] max-w-full rounded-lg" />
            </div>
            <Skeleton className="h-11 w-36 rounded-xl" />
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 space-y-6"
              >
                <div className="flex justify-between">
                  <Skeleton className="h-11 w-11 rounded-2xl" />
                  <Skeleton className="h-8 w-18 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-3 w-24 rounded-md" />
                  <Skeleton className="h-6 w-44 rounded-lg" />
                  <Skeleton className="h-3 w-36 rounded-md" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 space-y-5">
            <div className="flex justify-between items-center">
              <Skeleton className="h-11 w-56 rounded-xl" />
              <Skeleton className="h-10 w-64 rounded-xl" />
            </div>
            <Skeleton className="h-[380px] sm:h-[440px] w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
