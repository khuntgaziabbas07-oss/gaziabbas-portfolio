import { cn } from "@/lib/cn";

/** A pool of dark, warm light that drifts very slowly, on the compositor only. */
export function AmbientLight({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(84_61_36/0.38),rgb(44_32_20/0.2)_55%,transparent)] motion-safe:animate-drift",
        className,
      )}
    />
  );
}
