import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import { AppShell, StatusPill } from "@/components/AppShell";
import { InstagramGlyph, YoutubeGlyph } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useApp } from "@/lib/app-state";
import emptyArt from "@/assets/empty-uploads.png";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Your relay HQ — Reelrelay" },
      { name: "description", content: "Your connected platforms and everything you've relayed lately." },
      { property: "og:title", content: "Your relay HQ — Reelrelay" },
      { property: "og:description", content: "Pick a reel, pick a platform, and let it fly." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { user, youtube, instagram, uploads, posts, connectYoutube, connectInstagram } = useApp();

  return (
    <AppShell>
      <section className="animate-rise relative overflow-hidden rounded-4xl border border-border bg-card p-8 shadow-lift sm:p-12">
        <div className="absolute -right-16 -top-24 size-72 rounded-full bg-brand-soft blur-2xl" aria-hidden />
        <h1 className="relative font-display text-4xl font-extrabold sm:text-5xl">
          Hey {user?.name.split(" ")[0]}, ready to{" "}
          <span className="text-gradient">relay something today?</span>
        </h1>
        <p className="relative mt-3 max-w-lg text-muted-foreground">
          Drop a reel link and it's on both platforms before your coffee gets cold.
        </p>
        <div className="relative mt-7 flex flex-wrap gap-3">
          <Button variant="brand" size="lg" asChild>
            <Link to="/to-youtube">
              <YoutubeGlyph className="size-5" /> Upload to YouTube
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/to-instagram">
              <InstagramGlyph className="size-5" /> Publish to Instagram
            </Link>
          </Button>
        </div>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-2">
        {youtube ? (
          <div className="hover-lift rounded-3xl border border-border bg-card p-6 shadow-lift">
            <div className="flex items-center gap-3">
              <Avatar className="size-12">
                <AvatarImage src={youtube.avatar} alt={youtube.channel} />
                <AvatarFallback>{youtube.channel[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold">{youtube.channel}</p>
                <p className="text-sm text-muted-foreground">{youtube.handle}</p>
              </div>
              <YoutubeGlyph className="ml-auto size-7 text-youtube" />
            </div>
            <div className="mt-5 flex gap-8">
              <Stat label="subscribers" value={youtube.subscribers} />
              <Stat label="videos" value={String(youtube.videos)} />
            </div>
          </div>
        ) : (
          <ConnectSlot
            title="Your channel is missing out"
            body="Link YouTube to turn these reels into Shorts."
            onConnect={connectYoutube}
            icon={<YoutubeGlyph className="size-6 text-youtube" />}
          />
        )}

        {instagram ? (
          <div className="hover-lift rounded-3xl border border-border bg-card p-6 shadow-lift">
            <div className="flex items-center gap-3">
              <Avatar className="size-12">
                <AvatarImage src={instagram.avatar} alt={instagram.handle} />
                <AvatarFallback>{instagram.handle[1]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold">{instagram.handle}</p>
                <span className="mt-1 inline-block rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-success">
                  Connected
                </span>
              </div>
              <InstagramGlyph className="ml-auto size-7 text-pink" />
            </div>
            <div className="mt-5 flex gap-8">
              <Stat label="followers" value={instagram.followers} />
              <Stat label="posts relayed" value={String(posts.length)} />
            </div>
          </div>
        ) : (
          <ConnectSlot
            title="Add your Instagram"
            body="Repost to your own grid in two taps."
            onConnect={connectInstagram}
            icon={<InstagramGlyph className="size-6 text-pink" />}
          />
        )}
      </section>

      <section className="mt-10">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Fresh off the relay</h2>
            <p className="text-sm text-muted-foreground">The last few clips you sent to YouTube.</p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/history">See everything</Link>
          </Button>
        </div>

        {uploads.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-dashed border-border bg-card p-12 text-center shadow-lift">
            <img src={emptyArt} alt="" width={768} height={768} loading="lazy" className="mx-auto w-44" />
            <h3 className="mt-4 font-display text-2xl font-bold">Nothing relayed yet</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
              Your first one is the fun one. Grab a reel link and let's get it in front of more people.
            </p>
            <Button variant="brand" className="mt-6" asChild>
              <Link to="/to-youtube">
                <Plus /> Relay my first reel
              </Link>
            </Button>
          </div>
        ) : (
          <ol className="mt-6 space-y-3">
            {uploads.slice(0, 4).map((u) => (
              <li
                key={u.id}
                className="hover-lift flex items-center gap-4 rounded-3xl border border-border bg-card p-3 pr-5 shadow-lift"
              >
                <img
                  src={u.thumbnail}
                  alt=""
                  loading="lazy"
                  className="h-20 w-14 rounded-2xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{u.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {new Date(u.createdAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    · {u.privacy}
                  </p>
                </div>
                <StatusPill status={u.status} />
                {u.url && (
                  <a
                    href={u.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    Watch <ArrowUpRight className="size-4" />
                  </a>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-display text-2xl font-extrabold">{value}</p>
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
    </div>
  );
}

function ConnectSlot({
  title,
  body,
  onConnect,
  icon,
}: {
  title: string;
  body: string;
  onConnect: () => void;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-center rounded-3xl border border-dashed border-border bg-card/60 p-6 text-center shadow-lift">
      <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-secondary">{icon}</div>
      <p className="mt-3 font-bold">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{body}</p>
      <Button variant="outline" size="sm" className="mx-auto mt-4" onClick={onConnect}>
        Connect now
      </Button>
    </div>
  );
}
