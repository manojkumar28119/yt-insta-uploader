import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, ImagePlus, Sparkles } from "lucide-react";
import { AppShell, ConnectPrompt } from "@/components/AppShell";
import { PhoneFrame } from "@/components/PhoneFrame";
import { Confetti } from "@/components/Confetti";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { resolveReel, useApp } from "@/lib/app-state";

export const Route = createFileRoute("/to-youtube")({
  head: () => ({
    meta: [
      { title: "Send this reel to YouTube — Reelrelay" },
      { name: "description", content: "Paste an Instagram Reel link and publish it as a YouTube Short." },
      { property: "og:title", content: "Send this reel to YouTube — Reelrelay" },
      { property: "og:description", content: "Title it, tag it, ship it as a Short." },
    ],
  }),
  component: ToYoutube,
});

type Phase = "form" | "uploading" | "done";

function ToYoutube() {
  const { youtube, addUpload } = useApp();
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("entertainment");
  const [privacy, setPrivacy] = useState<"public" | "unlisted" | "private">("public");
  const [thumbName, setThumbName] = useState("");
  const [phase, setPhase] = useState<Phase>("form");
  const [progress, setProgress] = useState(0);

  const reel = url.trim().length > 8 ? resolveReel(url.trim()) : null;

  if (!youtube) {
    return (
      <AppShell>
        <ConnectPrompt
          platform="youtube"
          title="Link your channel first"
          body="Once YouTube is connected, every reel you paste here becomes a Short in a couple of clicks."
        />
      </AppShell>
    );
  }

  const start = () => {
    if (!reel) return;
    setPhase("uploading");
    setProgress(8);
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          return 100;
        }
        return p + 9;
      });
    }, 220);
    setTimeout(() => {
      clearInterval(timer);
      setProgress(100);
      addUpload({
        title: title || reel.caption,
        thumbnail: reel.thumbnail,
        status: "completed",
        url: "https://youtube.com/shorts/relayed-demo",
        privacy,
      });
      setPhase("done");
    }, 2600);
  };

  const reset = () => {
    setUrl("");
    setTitle("");
    setDescription("");
    setTags("");
    setThumbName("");
    setProgress(0);
    setPhase("form");
  };

  return (
    <AppShell>
      <Confetti run={phase === "done"} />
      <header className="animate-rise max-w-xl">
        <h1 className="font-display text-4xl font-extrabold">
          Send this reel to <span className="text-gradient">YouTube</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Paste the link, give it a title your subscribers will click, and we'll handle the rest.
        </p>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_300px]">
        <div className="rounded-3xl border border-border bg-card p-7 shadow-lift">
          {phase === "form" && (
            <div className="space-y-5">
              <Field label="Reel link" hint="Any public Instagram Reel URL">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://instagram.com/reel/..."
                />
              </Field>

              <Field label="Give it a title">
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={reel?.caption ?? "Something worth clicking"}
                />
              </Field>

              <Field label="Say a bit more">
                <Textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Context, links, credits — whatever helps people stick around."
                />
              </Field>

              <Field label="Tags" hint="Comma separated">
                <Input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="matcha, recipe, shorts"
                />
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Category">
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entertainment">Entertainment</SelectItem>
                      <SelectItem value="howto">Howto & Style</SelectItem>
                      <SelectItem value="people">People & Blogs</SelectItem>
                      <SelectItem value="food">Food</SelectItem>
                      <SelectItem value="music">Music</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Who can see it">
                  <Select value={privacy} onValueChange={(v) => setPrivacy(v as typeof privacy)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Everyone (public)</SelectItem>
                      <SelectItem value="unlisted">Only with the link</SelectItem>
                      <SelectItem value="private">Just me</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <Field label="Custom cover" hint="Optional — we'll grab a frame if you skip it">
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-border bg-secondary/40 px-4 py-4 text-sm text-muted-foreground transition-colors hover:bg-secondary">
                  <ImagePlus className="size-5" />
                  {thumbName || "Drop an image or browse"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setThumbName(e.target.files?.[0]?.name ?? "")}
                  />
                </label>
              </Field>

              <Button variant="brand" size="lg" disabled={!reel} onClick={start}>
                <Sparkles /> Relay it to YouTube
              </Button>
              {!reel && (
                <p className="text-xs text-muted-foreground">Paste a reel link to wake this button up.</p>
              )}
            </div>
          )}

          {phase === "uploading" && (
            <div className="py-10 text-center">
              <h2 className="font-display text-2xl font-bold">Sending it over…</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Grabbing the clip, re-encoding for Shorts, and handing it to YouTube.
              </p>
              <Progress value={Math.min(progress, 100)} className="mx-auto mt-7 max-w-sm" />
              <p className="mt-3 text-sm font-semibold">{Math.min(progress, 100)}%</p>
            </div>
          )}

          {phase === "done" && (
            <div className="animate-pop py-10 text-center">
              <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-success/15 text-success">
                <Sparkles className="size-8" />
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold">It's live. Go you.</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Your reel is now a Short. Share it around while the algorithm is paying attention.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Button variant="brand" asChild>
                  <a href="https://youtube.com/shorts/relayed-demo" target="_blank" rel="noreferrer">
                    Watch on YouTube <ArrowUpRight className="size-4" />
                  </a>
                </Button>
                <Button variant="outline" onClick={reset}>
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
              caption={title || reel.caption}
              author={reel.author}
              duration={reel.duration}
            />
          ) : (
            <PhoneFrame>
              <div className="grid h-full place-items-center bg-brand-soft p-6 text-center">
                <p className="text-sm font-medium text-muted-foreground">
                  Paste a link and your reel shows up right here.
                </p>
              </div>
            </PhoneFrame>
          )}
        </aside>
      </div>
    </AppShell>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-semibold">{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
