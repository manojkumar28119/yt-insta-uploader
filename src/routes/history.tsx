import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { AppShell, StatusPill } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { useApp, type UploadStatus } from "@/lib/app-state";
import emptyArt from "@/assets/empty-uploads.png";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Everything you've posted — Reelrelay" },
      { name: "description", content: "The full history of reels you've relayed to YouTube, filterable by status." },
      { property: "og:title", content: "Everything you've posted — Reelrelay" },
      { property: "og:description", content: "Every relay, with status and links." },
    ],
  }),
  component: History,
});

const FILTERS = [
  { key: "all", label: "Everything" },
  { key: "completed", label: "Live" },
  { key: "queued", label: "On its way" },
  { key: "failed", label: "Needs a retry" },
] as const;

function History() {
  const { uploads } = useApp();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");

  const rows = uploads.filter((u) => filter === "all" || u.status === (filter as UploadStatus));

  return (
    <AppShell>
      <header className="animate-rise max-w-xl">
        <h1 className="font-display text-4xl font-extrabold">
          Everything you've <span className="text-gradient">relayed</span>
        </h1>
        <p className="mt-2 text-muted-foreground">Every reel you've sent to YouTube, newest first.</p>
      </header>

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors",
              filter === f.key
                ? "border-transparent bg-brand text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:bg-secondary",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-border bg-card p-12 text-center shadow-lift">
          <img src={emptyArt} alt="" width={768} height={768} loading="lazy" className="mx-auto w-36" />
          <h2 className="mt-4 font-display text-2xl font-bold">Nothing here yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {filter === "all" ? "Your first relay will show up here." : "No relays with that status."}
          </p>
          <Button variant="brand" className="mt-6" asChild>
            <Link to="/to-youtube">
              <Plus /> Relay a reel
            </Link>
          </Button>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {rows.map((u) => (
            <li
              key={u.id}
              className="hover-lift flex flex-wrap items-center gap-4 rounded-3xl border border-border bg-card p-3 pr-5 shadow-lift"
            >
              <img src={u.thumbnail} alt="" loading="lazy" className="h-20 w-14 rounded-2xl object-cover" />
              <div className="min-w-[12rem] flex-1">
                <p className="font-semibold">{u.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(u.createdAt).toLocaleString(undefined, {
                    month: "short",
                    day: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                  })}{" "}
                  · {u.privacy}
                </p>
              </div>
              <StatusPill status={u.status} />
              {u.url ? (
                <a
                  href={u.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  Watch <ArrowUpRight className="size-4" />
                </a>
              ) : (
                <span className="text-sm text-muted-foreground">Link coming soon</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </AppShell>
  );
}
