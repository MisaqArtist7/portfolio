import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden rounded-xl bg-white/[0.04] border border-white/[0.06]",
        className
      )}
      {...props}
    >
      <div
        className="animate-shimmer pointer-events-none absolute inset-0 will-change-transform"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 35%, rgba(224,35,78,0.16) 50%, rgba(255,255,255,0.05) 65%, transparent 100%)",
        }}
      />
    </div>
  );
}
