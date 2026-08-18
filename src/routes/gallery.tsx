import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Eye,
  Heart,
  MessageCircle,
  Play,
  Send,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { AppShell, ConnectPrompt } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useApp, type IgPost } from "@/lib/app-state";
import emptyArt from "@/assets/empty-uploads.png";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Your Instagram grid — Reelrelay" },
      { name: "description", content: "Every reel you've relayed to Instagram, with insights and comments." },
      { property: "og:title", content: "Your Instagram grid — Reelrelay" },
      { property: "og:description", content: "Insights and comments for everything you've posted." },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  const { instagram, posts, deletePost } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);
  const active = posts.find((p) => p.id === openId) ?? null;

  if (!instagram) {
    return (
      <AppShell>
        <ConnectPrompt
          platform="instagram"
          title="Your grid lives here"
          body="Connect Instagram and every relayed post shows up with reach, likes and comments."
        />
      </AppShell>
    );
  }

  return (
    <AppShell>
      <header className="animate-rise max-w-xl">
        <h1 className="font-display text-4xl font-extrabold">
          Everything on <span className="text-gradient">your grid</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Tap any post to see how it's doing and answer the people showing up for you.
        </p>
      </header>

      {posts.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-border bg-card p-12 text-center shadow-lift">
          <img src={emptyArt} alt="" width={768} height={768} loading="lazy" className="mx-auto w-40" />
          <h2 className="mt-4 font-display text-2xl font-bold">Your grid is a blank canvas</h2>
          <p className="mt-2 text-sm text-muted-foreground">Relay a reel and it'll land right here.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {posts.map((p) => (
            <button
              key={p.id}
              onClick={() => setOpenId(p.id)}
              className="hover-lift group relative overflow-hidden rounded-3xl border border-border bg-card text-left shadow-lift"
            >
              <img src={p.thumbnail} alt="" loading="lazy" className="aspect-9/16 w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-3 pt-12">
                <p className="line-clamp-2 text-xs font-medium text-background/90">{p.caption}</p>
                <p className="mt-1.5 flex items-center gap-3 text-[11px] text-background/70">
                  <span className="inline-flex items-center gap-1">
                    <Play className="size-3" /> {compact(p.insights.plays)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Heart className="size-3" /> {compact(p.insights.likes)}
                  </span>
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      <Dialog open={Boolean(active)} onOpenChange={(o) => !o && setOpenId(null)}>
        <DialogContent className="max-w-3xl rounded-3xl">
          {active && (
            <PostDetail
              post={active}
              onDelete={() => {
                deletePost(active.id);
                setOpenId(null);
                toast.success("Post removed from your grid");
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}

function PostDetail({ post, onDelete }: { post: IgPost; onDelete: () => void }) {
  const { replyToComment, deleteComment } = useApp();
  const [draft, setDraft] = useState<Record<string, string>>({});

  return (
    <div className="grid gap-6 sm:grid-cols-[180px_1fr]">
      <div>
        <img src={post.thumbnail} alt="" className="aspect-9/16 w-full rounded-2xl object-cover" />
        <a
          href={post.permalink}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          Open on Instagram <ArrowUpRight className="size-4" />
        </a>
      </div>

      <div className="min-w-0">
        <DialogTitle className="font-display text-xl font-bold leading-snug">{post.caption}</DialogTitle>
        <p className="mt-1 text-xs text-muted-foreground">
          Posted {new Date(post.postedAt).toLocaleDateString(undefined, { month: "long", day: "numeric" })}
        </p>

        <Tabs defaultValue="insights" className="mt-5">
          <TabsList className="rounded-full">
            <TabsTrigger value="insights" className="rounded-full">
              How it's doing
            </TabsTrigger>
            <TabsTrigger value="comments" className="rounded-full">
              Conversations ({post.commentList.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="insights" className="mt-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Tile icon={<Eye className="size-4" />} label="Reach" value={compact(post.insights.reach)} />
              <Tile icon={<Play className="size-4" />} label="Plays" value={compact(post.insights.plays)} />
              <Tile icon={<Heart className="size-4" />} label="Likes" value={compact(post.insights.likes)} />
              <Tile icon={<MessageCircle className="size-4" />} label="Comments" value={compact(post.insights.comments)} />
              <Tile icon={<Send className="size-4" />} label="Shares" value={compact(post.insights.shares)} />
              <Tile icon={<Bookmark className="size-4" />} label="Saved" value={compact(post.insights.saved)} />
            </div>
          </TabsContent>

          <TabsContent value="comments" className="mt-4 space-y-3">
            {post.commentList.length === 0 && (
              <p className="rounded-2xl bg-secondary/60 p-5 text-sm text-muted-foreground">
                Quiet in here. Give it a few hours.
              </p>
            )}
            {post.commentList.map((c) => (
              <div key={c.id} className="rounded-2xl border border-border p-4">
                <div className="flex items-start gap-2">
                  <div>
                    <p className="text-sm font-semibold">{c.author}</p>
                    <p className="text-sm text-muted-foreground">{c.text}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="ml-auto text-muted-foreground hover:text-destructive"
                    aria-label="Delete comment"
                    onClick={() => deleteComment(post.id, c.id)}
                  >
                    <Trash2 />
                  </Button>
                </div>
                {c.replies.map((r, i) => (
                  <p key={i} className="mt-2 rounded-xl bg-secondary/70 px-3 py-2 text-sm">
                    You: {r}
                  </p>
                ))}
                <div className="mt-3 flex gap-2">
                  <Input
                    value={draft[c.id] ?? ""}
                    onChange={(e) => setDraft((d) => ({ ...d, [c.id]: e.target.value }))}
                    placeholder="Write back…"
                    className="h-9"
                  />
                  <Button
                    size="sm"
                    variant="brand"
                    disabled={!(draft[c.id] ?? "").trim()}
                    onClick={() => {
                      replyToComment(post.id, c.id, (draft[c.id] ?? "").trim());
                      setDraft((d) => ({ ...d, [c.id]: "" }));
                    }}
                  >
                    Reply
                  </Button>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>

        <Button variant="ghost" className="mt-5 text-destructive hover:bg-destructive/10" onClick={onDelete}>
          <Trash2 /> Take this post down
        </Button>
      </div>
    </div>
  );
}

function Tile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-lift">
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        {icon} {label}
      </span>
      <p className="mt-1 font-display text-2xl font-extrabold">{value}</p>
    </div>
  );
}

function compact(n: number) {
  return Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 }).format(n);
}
