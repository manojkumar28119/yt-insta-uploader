import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Blobs, GoogleGlyph, InstagramGlyph, Logo, YoutubeGlyph } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { PhoneFrame } from "@/components/PhoneFrame";
import { useApp } from "@/lib/app-state";
import heroArt from "@/assets/hero-relay.png";
import reel1 from "@/assets/reel-1.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Reelrelay — One reel. Every platform." },
      {
        name: "description",
        content:
          "Paste an Instagram Reel link and republish it to YouTube Shorts and Instagram in a couple of clicks. Built for solo creators and small social teams.",
      },
      { property: "og:title", content: "Reelrelay — One reel. Every platform." },
      {
        property: "og:description",
        content: "Your reel, everywhere it belongs. Repost to YouTube and Instagram in two clicks.",
      },
    ],
  }),
  component: Landing,
});

const STEPS = [
  { n: "01", t: "Paste the link", d: "Drop any Instagram Reel URL. We pull the clip and caption for you." },
  { n: "02", t: "Tweak the details", d: "Title, description, tags, privacy — or just keep what you wrote." },
  { n: "03", t: "Relay it", d: "One tap sends it to YouTube Shorts, Instagram, or both at once." },
];

function Landing() {
  const { user, onboarded, signIn, ready } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (ready && user) navigate({ to: onboarded ? "/dashboard" : "/onboarding" });
  }, [ready, user, onboarded, navigate]);

  return (
    <div className="relative min-h-screen">
      <Blobs />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Logo />
        <Button variant="outline" onClick={signIn}>
          Sign in
        </Button>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-2">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-lift">
            <span className="size-2 rounded-full bg-brand" /> Made for people who post everywhere
          </span>
          <h1 className="mt-5 font-display text-5xl font-extrabold leading-[0.95] sm:text-6xl">
            Your reel,
            <br />
            <span className="text-gradient">everywhere it belongs.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            You already made the clip. Stop re-uploading it. Paste one Instagram Reel link and
            Reelrelay sends it to YouTube Shorts and Instagram while you go make the next one.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button variant="brand" size="lg" onClick={signIn}>
              <GoogleGlyph /> Continue with Google
            </Button>
            <span className="text-sm text-muted-foreground">Free while you're finding your rhythm</span>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <YoutubeGlyph className="size-5 text-youtube" /> YouTube Shorts
            </span>
            <span className="inline-flex items-center gap-2">
              <InstagramGlyph className="size-5 text-pink" /> Instagram Reels
            </span>
          </div>
        </div>

        <div className="relative flex justify-center">
          <img
            src={heroArt}
            alt="A reel being relayed from a phone to YouTube and Instagram"
            width={1024}
            height={1024}
            className="w-full max-w-md drop-shadow-xl"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-center font-display text-3xl font-bold">
          Three steps. Then it's out of your hands.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="hover-lift rounded-3xl border border-border bg-card p-7 shadow-lift">
              <span className="font-display text-sm font-bold text-gradient">{s.n}</span>
              <h3 className="mt-3 text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-28 lg:grid-cols-2">
        <PhoneFrame src={reel1} caption="3-ingredient iced matcha ☀️" author="@maya.rivers" duration="0:32" />
        <div>
          <h2 className="font-display text-4xl font-bold leading-tight">
            One clip, two audiences, <span className="text-gradient">zero re-uploads.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            See exactly what your followers will see before it ships — caption, thumbnail and all.
            Then track how each relay is doing without opening five apps.
          </p>
          <Button variant="brand" size="lg" className="mt-7" onClick={signIn}>
            <GoogleGlyph /> Start relaying
          </Button>
        </div>
      </section>

      <footer className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground">
        Reelrelay — one reel, every platform.
      </footer>
    </div>
  );
}
