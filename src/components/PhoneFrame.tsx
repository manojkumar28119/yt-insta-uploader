import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function PhoneFrame({
  src,
  caption,
  duration,
  author,
  className,
  children,
}: {
  src?: string | undefined;
  caption?: string | undefined;
  duration?: string | undefined;
  author?: string | undefined;
  className?: string | undefined;
  children?: ReactNode;
}) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[260px]", className)}>
      <div className="absolute -inset-6 -z-10 rounded-4xl bg-brand-soft blur-2xl" aria-hidden />
      <div className="rounded-4xl border border-border bg-ink p-2 shadow-float">
        <div className="relative aspect-9/16 overflow-hidden rounded-3xl bg-muted">
          <div className="absolute left-1/2 top-2 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-background/40" />
          {src ? (
            <img src={src} alt={caption ?? "Reel preview"} loading="lazy" className="h-full w-full object-cover" />
          ) : (
            children
          )}
          {(caption || author) && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-3 pt-10">
              {author && <p className="text-xs font-semibold text-background/90">{author}</p>}
              {caption && <p className="mt-1 line-clamp-2 text-xs text-background/80">{caption}</p>}
            </div>
          )}
          {duration && (
            <span className="absolute right-2 top-3 rounded-full bg-ink/70 px-2 py-0.5 text-[10px] font-semibold text-background">
              {duration}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
