import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="grid size-9 place-items-center rounded-2xl bg-brand shadow-glow">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
          <path
            d="M4 7.5A3.5 3.5 0 0 1 7.5 4H14a6 6 0 0 1 0 12h-3l3.5 4"
            stroke="currentColor"
            className="text-primary-foreground"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display text-xl font-extrabold tracking-tight">Reelrelay</span>
    </span>
  );
}

export function YoutubeGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-6", className)} fill="currentColor" aria-hidden>
      <path d="M23 12s0-3.6-.46-5.33a2.8 2.8 0 0 0-1.97-1.98C18.84 4.2 12 4.2 12 4.2s-6.84 0-8.57.49A2.8 2.8 0 0 0 1.46 6.67C1 8.4 1 12 1 12s0 3.6.46 5.33a2.8 2.8 0 0 0 1.97 1.98c1.73.49 8.57.49 8.57.49s6.84 0 8.57-.49a2.8 2.8 0 0 0 1.97-1.98C23 15.6 23 12 23 12ZM9.75 15.5v-7L15.8 12l-6.05 3.5Z" />
    </svg>
  );
}

export function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-6", className)} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GoogleGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path fill="#EA4335" d="M12 10.2v3.9h5.5a4.7 4.7 0 0 1-2 3.1l3.2 2.5c1.9-1.7 3-4.3 3-7.4 0-.7-.1-1.4-.2-2H12Z" />
      <path fill="#34A853" d="M6.6 14.3 5.9 14.9 3.4 16.8A9 9 0 0 0 12 21c2.4 0 4.5-.8 6-2.2l-3.2-2.5c-.8.6-1.9.9-2.8.9-2.4 0-4.4-1.6-5.1-3.8Z" />
      <path fill="#FBBC05" d="M3.4 7.2A9 9 0 0 0 3.4 16.8l3.3-2.5a5.4 5.4 0 0 1 0-3.4L3.4 7.2Z" />
      <path fill="#4285F4" d="M12 6.6c1.3 0 2.5.5 3.5 1.4l2.6-2.6A9 9 0 0 0 3.4 7.2l3.3 2.6C7.4 7.6 9.5 6.6 12 6.6Z" />
    </svg>
  );
}

export function Blobs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="animate-blob absolute -left-24 -top-32 size-[26rem] rounded-full bg-coral/25 blur-3xl" />
      <div className="animate-blob absolute -right-20 top-10 size-[22rem] rounded-full bg-violet/20 blur-3xl" />
      <div className="animate-blob absolute bottom-0 left-1/3 size-[20rem] rounded-full bg-pink/15 blur-3xl" />
    </div>
  );
}
