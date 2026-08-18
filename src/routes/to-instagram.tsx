import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Copy, Heart } from "lucide-react";
import { toast } from "sonner";
import { AppShell, ConnectPrompt } from "@/components/AppShell";
import { PhoneFrame } from "@/components/PhoneFrame";
import { Confetti } from "@/components/Confetti";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { resolveReel, useApp } from "@/lib/app-state";

export const Route = createFileRoute("/to-instagram")({
  head: () => ({
    meta: [
      { title: "Post this reel to Instagram — Reelrelay" },
      { name: "description", content: "Paste a reel link, write a caption, and publish straight to your grid." },
      { property: "og:title", content: "Post this reel to Instagram — Reelrelay" },
      { property: "og:description", content: "Two fields and it's on your grid." },
    ],
  }),
  component: ToInstagram,
});

const PERMALINK = "https://instagram.com/p/relayed-demo";

function ToInstagram() {
  const { instagram, addPost } = useApp();
  const [url, setUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [posting, setPosting] = useState(false);
  const [done, setDone] = useState(false);

  const reel = url.trim().length > 8 ? resolveReel(url.trim()) : null;

  if (!instagram) {
    return (
      <AppShell>
        <ConnectPrompt
          platform="instagram"
          title="Link your Instagram first"
          body="Connect the account you post from and this becomes a two-field job."
        />
      </AppShell>
    );
  }

  const publish = () => {
    if (!reel) return;
    setPosting(true);
    setTimeout(() => {
      addPost({
        caption: caption || reel.caption,
        thumbnail: reel.thumbnail,
        permalink: PERMALINK,
      });
      setPosting(false);
      setDone(true);
    }, 1800);
  };

  return (
    <AppShell>
      <Confetti run={done} />
      <header className="animate-rise max-w-xl">
        <h1 className="font-display text-4xl font-extrabold">
          Put this reel on <span className="text-gradient">your grid</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          A link and a caption. That's genuinely the whole job.
        </p>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_300px]">
        <div className="rounded-3xl border border-border bg-card p-7 shadow-lift">
          {!done ? (
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-sm font-semibold">Reel link</Label>
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://instagram.com/reel/..."
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold">Caption</Label>
                <Textarea
                  rows={5}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder={reel?.caption ?? "Say something worth stopping the scroll for…"}
                />
              </div>
              <Button variant="brand" size="lg" disabled={!reel || posting} onClick={publish}>
                <Heart /> {posting ? "Posting…" : "Send it live"}
              </Button>
              {!reel && (
                <p className="text-xs text-muted-foreground">Paste a reel link to wake this button up.</p>
              )}
            </div>
          ) : (
            <div className="animate-pop py-10 text-center">
              <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-brand-soft text-pink">
                <Heart className="size-8" />
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold">Posted. Go check the likes.</h2>
              <p className="mt-2 text-sm text-muted-foreground">It's on your grid right now.</p>
              <div className="mx-auto mt-6 flex max-w-sm items-center gap-2 rounded-2xl border border-border bg-secondary/50 px-4 py-3 text-sm">
                <span className="truncate">{PERMALINK}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-auto"
                  onClick={() => {
                    void navigator.clipboard.writeText(PERMALINK);
                    toast.success("Link copied");
                  }}
                  aria-label="Copy link"
                >
                  <Copy />
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button variant="brand" asChild>
                  <a href={PERMALINK} target="_blank" rel="noreferrer">
                    Open the post <ArrowUpRight className="size-4" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setUrl("");
                    setCaption("");
                    setDone(false);
                  }}
                >
                  Publish another
                </Button>
              </div>
            </div>
          )}
        </div>

        <aside>
          <p className="mb-4 text-sm font-semibold text-muted-foreground">Live preview</p>
          {reel ? (
            <PhoneFrame
              src={reel.thumbnail}
              caption={caption || reel.caption}
              author={instagram.handle}
              duration={reel.duration}
            />
          ) : (
            <PhoneFrame>
              <div className="grid h-full place-items-center bg-brand-soft p-6 text-center">
                <p className="text-sm font-medium text-muted-foreground">
                  Your reel will appear here the second you paste a link.
                </p>
              </div>
            </PhoneFrame>
          )}
        </aside>
      </div>
    </AppShell>
  );
}
