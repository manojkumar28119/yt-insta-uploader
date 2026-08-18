import { createFileRoute } from "@tanstack/react-router";
import { Check, RefreshCw, Unplug } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/AppShell";
import { InstagramGlyph, YoutubeGlyph } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useApp } from "@/lib/app-state";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Your setup — Reelrelay" },
      { name: "description", content: "Manage your profile and the platforms Reelrelay posts to." },
      { property: "og:title", content: "Your setup — Reelrelay" },
      { property: "og:description", content: "Profile and platform connections." },
    ],
  }),
  component: Settings,
});

function Settings() {
  const {
    user,
    youtube,
    instagram,
    connectYoutube,
    disconnectYoutube,
    connectInstagram,
    disconnectInstagram,
  } = useApp();

  return (
    <AppShell>
      <header className="animate-rise max-w-xl">
        <h1 className="font-display text-4xl font-extrabold">
          Your <span className="text-gradient">setup</span>
        </h1>
        <p className="mt-2 text-muted-foreground">Who you are and where your reels are allowed to land.</p>
      </header>

      <section className="mt-8 flex items-center gap-4 rounded-3xl border border-border bg-card p-6 shadow-lift">
        <Avatar className="size-14">
          <AvatarImage src={user?.avatar} alt={user?.name ?? ""} />
          <AvatarFallback>{user?.name[0]}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-display text-xl font-bold">{user?.name}</p>
          <p className="text-sm text-muted-foreground">{user?.email}</p>
        </div>
        <span className="ml-auto hidden rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground sm:inline">
          Signed in with Google
        </span>
      </section>

      <section className="mt-6 grid gap-5 md:grid-cols-2">
        <ConnectionCard
          accent="youtube"
          icon={<YoutubeGlyph className="size-7" />}
          title="Your YouTube channel"
          benefit="Turn reels into Shorts your subscribers will love."
          identity={youtube && { name: youtube.channel, sub: `${youtube.handle} · ${youtube.subscribers} subscribers`, avatar: youtube.avatar }}
          onConnect={connectYoutube}
          onDisconnect={() => {
            disconnectYoutube();
            toast("YouTube unlinked — reconnect anytime.");
          }}
          connectLabel="Link my channel"
        />
        <ConnectionCard
          accent="instagram"
          icon={<InstagramGlyph className="size-7" />}
          title="Your Instagram"
          benefit="Repost to your own grid without touching your camera roll."
          identity={instagram && { name: instagram.handle, sub: `${instagram.followers} followers`, avatar: instagram.avatar }}
          onConnect={connectInstagram}
          onDisconnect={() => {
            disconnectInstagram();
            toast("Instagram unlinked — reconnect anytime.");
          }}
          connectLabel="Link my Instagram"
        />
      </section>
    </AppShell>
  );
}

function ConnectionCard({
  accent,
  icon,
  title,
  benefit,
  identity,
  onConnect,
  onDisconnect,
  connectLabel,
}: {
  accent: "youtube" | "instagram";
  icon: React.ReactNode;
  title: string;
  benefit: string;
  identity: { name: string; sub: string; avatar: string } | null;
  onConnect: () => void;
  onDisconnect: () => void;
  connectLabel: string;
}) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-lift">
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "grid size-12 place-items-center rounded-2xl",
            accent === "youtube" ? "bg-youtube/10 text-youtube" : "bg-brand-soft text-pink",
          )}
        >
          {icon}
        </div>
        <h2 className="font-display text-lg font-bold">{title}</h2>
        {identity && (
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success">
            <Check className="size-3.5" /> Connected
          </span>
        )}
      </div>

      {identity ? (
        <>
          <div className="mt-5 flex items-center gap-3">
            <Avatar className="size-11">
              <AvatarImage src={identity.avatar} alt={identity.name} />
              <AvatarFallback>{identity.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{identity.name}</p>
              <p className="text-sm text-muted-foreground">{identity.sub}</p>
            </div>
          </div>
          <div className="mt-5 flex gap-2">
            <Button variant="outline" size="sm" onClick={() => toast.success("Reconnected — all good.")}>
              <RefreshCw /> Reconnect
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-destructive hover:bg-destructive/10"
              onClick={onDisconnect}
            >
              <Unplug /> Disconnect
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="mt-4 text-sm text-muted-foreground">{benefit}</p>
          <Button variant="brand" size="sm" className="mt-5" onClick={onConnect}>
            {connectLabel}
          </Button>
        </>
      )}
    </div>
  );
}
