import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, Sparkles } from "lucide-react";
import { Blobs, InstagramGlyph, Logo, YoutubeGlyph } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useApp } from "@/lib/app-state";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/onboarding")({
  head: () => ({
    meta: [
      { title: "Link your platforms — Reelrelay" },
      { name: "description", content: "Connect YouTube and Instagram so Reelrelay can relay your reels." },
      { property: "og:title", content: "Link your platforms — Reelrelay" },
      { property: "og:description", content: "Connect one platform to start relaying your reels." },
    ],
  }),
  component: Onboarding,
});

function Onboarding() {
  const {
    ready,
    user,
    youtube,
    instagram,
    connectYoutube,
    connectInstagram,
    finishOnboarding,
  } = useApp();
  const navigate = useNavigate();

  if (!ready) return <div className="min-h-screen" />;

  const canContinue = Boolean(youtube || instagram);

  return (
    <div className="relative min-h-screen px-6 py-10">
      <Blobs />
      <div className="mx-auto max-w-4xl">
        <Logo />
        <div className="animate-rise mt-10 text-center">
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
            Nice to meet you{user ? `, ${user.name.split(" ")[0]}` : ""}.
            <br />
            <span className="text-gradient">Where should your reels land?</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
            Link at least one platform and you're ready to relay. You can always add the other later.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <PlatformCard
            connected={Boolean(youtube)}
            onConnect={connectYoutube}
            accent="youtube"
            icon={<YoutubeGlyph className="size-7" />}
            title="Connect YouTube"
            benefit="Turn reels into Shorts your subscribers will love."
            identity={
              youtube && { name: youtube.channel, handle: youtube.handle, avatar: youtube.avatar }
            }
            optionalNote={!youtube && Boolean(instagram) ? "optional — connect anytime later" : undefined}
            cta="Link my channel"
          />
          <PlatformCard
            connected={Boolean(instagram)}
            onConnect={connectInstagram}
            accent="instagram"
            icon={<InstagramGlyph className="size-7" />}
            title="Connect Instagram"
            benefit="Repost to your own grid without touching your camera roll."
            identity={
              instagram && { name: instagram.handle, handle: `${instagram.followers} followers`, avatar: instagram.avatar }
            }
            optionalNote={!instagram && Boolean(youtube) ? "optional — connect anytime later" : undefined}
            cta="Link my Instagram"
          />
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <Button
            variant="brand"
            size="lg"
            disabled={!canContinue}
            onClick={() => {
              finishOnboarding();
              navigate({ to: "/dashboard" });
            }}
          >
            <Sparkles /> Continue to dashboard
          </Button>
          {!canContinue && (
            <p className="text-sm text-muted-foreground">
              Link one platform above and this button wakes up.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function PlatformCard({
  connected,
  onConnect,
  icon,
  title,
  benefit,
  identity,
  optionalNote,
  cta,
  accent,
}: {
  connected: boolean;
  onConnect: () => void;
  icon: React.ReactNode;
  title: string;
  benefit: string;
  identity?: { name: string; handle: string; avatar: string } | null | false;
  optionalNote?: string | undefined;
  cta: string;
  accent: "youtube" | "instagram";
}) {
  return (
    <div
      className={cn(
        "hover-lift relative overflow-hidden rounded-3xl border bg-card p-7 shadow-lift transition-all",
        connected ? "border-success/40" : "border-border",
      )}
    >
      <div
        className={cn(
          "grid size-14 place-items-center rounded-2xl",
          accent === "youtube" ? "bg-youtube/10 text-youtube" : "bg-brand-soft text-pink",
        )}
      >
        {icon}
      </div>

      {connected && identity ? (
        <div className="animate-pop mt-5">
          <div className="flex items-center gap-3">
            <Avatar className="size-11">
              <AvatarImage src={identity.avatar} alt={identity.name} />
              <AvatarFallback>{identity.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{identity.name}</p>
              <p className="text-sm text-muted-foreground">{identity.handle}</p>
            </div>
            <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success">
              <Check className="size-3.5" /> Connected
            </span>
          </div>
        </div>
      ) : (
        <>
          <h2 className="mt-5 text-xl font-bold">{title}</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">{benefit}</p>
          <Button variant="outline" className="mt-5" onClick={onConnect}>
            {cta}
          </Button>
          {optionalNote && <p className="mt-3 text-xs text-muted-foreground">{optionalNote}</p>}
        </>
      )}
    </div>
  );
}
