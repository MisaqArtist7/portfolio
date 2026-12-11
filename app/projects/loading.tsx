import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectsLoading() {
  return (
    <div className="w-full bg-black text-white px-2 sm:px-3 pt-2 sm:pt-3 pb-10">
      <div
        className="relative mx-auto w-full min-h-[86vh] rounded-[24px] sm:rounded-[32px] overflow-hidden border border-white/[0.08] px-6 sm:px-14 py-6 sm:py-9"
        style={{ backgroundColor: "#080204" }}
      >
        <Skeleton className="mx-auto h-13 w-full max-w-310 rounded-full" />

        <div className="mx-auto mt-12 sm:mt-16 max-w-380 pb-6">
          <div className="space-y-4">
            <Skeleton className="h-7 w-56 rounded-full" />
            <Skeleton className="h-14 w-72 sm:w-96 max-w-full rounded-2xl" />
            <Skeleton className="h-4 w-[460px] max-w-full rounded-lg" />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="rounded-[26px] border border-white/[0.08] bg-[#0B0B0E] p-4 sm:p-5 space-y-5"
              >
                <Skeleton className="w-full aspect-16/10 rounded-2xl" />
                <div className="space-y-2.5">
                  <Skeleton className="h-3.5 w-36 rounded-md" />
                  <Skeleton className="h-7 w-52 rounded-lg" />
                  <Skeleton className="h-4 w-full rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
