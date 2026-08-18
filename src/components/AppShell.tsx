import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  Home,
  Grid3X3,
  History as HistoryIcon,
  Settings as SettingsIcon,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
} from "lucide-react";
import { Logo, Blobs, YoutubeGlyph, InstagramGlyph } from "@/components/brand";
import { useApp } from "@/lib/app-state";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/dashboard", label: "Home", icon: Home },
  { to: "/to-youtube", label: "Send to YouTube", icon: YoutubeGlyph },
  { to: "/to-instagram", label: "Post to Instagram", icon: InstagramGlyph },
  { to: "/gallery", label: "Your grid", icon: Grid3X3 },
  { to: "/history", label: "Everything you've posted", icon: HistoryIcon },
  { to: "/settings", label: "Settings", icon: SettingsIcon },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { user, ready, signOut } = useApp();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [collapsed, setCollapsed] = useState(false);
  const pathname = useRouterState({ select: (r) => r.location.pathname });

  useEffect(() => {
    setCollapsed(isMobile);
  }, [isMobile]);

  if (!ready) {
    return <div className="min-h-screen bg-background" />;
  }

  if (!user) {
    return (
      <div className="relative grid min-h-screen place-items-center px-6">
        <Blobs />
        <div className="animate-rise max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-lift">
          <Logo className="mb-4" />
          <h1 className="text-2xl font-bold">You'll need to sign in first</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Hop back to the front door and we'll get your reels moving.
          </p>
          <Button variant="brand" size="lg" className="mt-6 w-full" onClick={() => navigate({ to: "/" })}>
            Take me there
          </Button>
        </div>
      </div>
    );
  }

  const active = NAV.find((i) => pathname.startsWith(i.to));

  return (
    <div className="relative min-h-screen">
      <Blobs />
      <div className="flex min-h-screen w-full">
        <aside
          className={cn(
            "sticky top-0 z-40 flex h-screen shrink-0 flex-col border-r border-border/60 bg-background/80 backdrop-blur-xl transition-[width] duration-300",
            collapsed ? "w-[72px]" : "w-[220px]",
          )}
        >
          <div className={cn("flex items-center gap-2 px-3 py-4", collapsed && "flex-col")}>
            <Link to="/dashboard" aria-label="Reelrelay home" className="min-w-0">
              {collapsed ? (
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
              ) : (
                <Logo />
              )}
            </Link>
            <button
              onClick={() => setCollapsed((c) => !c)}
              className="ml-auto grid size-8 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
            </button>
          </div>

          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-2 py-2">
            {NAV.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  title={item.label}
                  className={cn(
                    "relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                    collapsed && "justify-center px-0",
                    isActive && "bg-brand-soft text-foreground",
                  )}
                >
                  {isActive && (
                    <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-brand" />
                  )}
                  <Icon className="size-5 shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-border/60 p-2">
            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  "flex w-full items-center gap-2 rounded-2xl px-2 py-2 text-sm transition-colors hover:bg-secondary",
                  collapsed && "justify-center px-0",
                )}
              >
                <Avatar className="size-8 shrink-0">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name[0]}</AvatarFallback>
                </Avatar>
                {!collapsed && (
                  <span className="min-w-0 flex-1 truncate text-left font-medium">
                    {user.name.split(" ")[0]}
                  </span>
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-56">
                <DropdownMenuLabel className="truncate">{user.name}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate({ to: "/settings" })}>
                  <SettingsIcon /> Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={signOut}>
                  <LogOut /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 px-5 py-3 backdrop-blur-xl">
            <p className="truncate text-sm font-semibold text-muted-foreground">
              {active?.label ?? "Reelrelay"}
            </p>
          </header>
          <main className="mx-auto max-w-6xl px-5 pb-24 pt-8">{children}</main>
        </div>
      </div>
    </div>
  );
}


export function StatusPill({ status }: { status: "queued" | "completed" | "failed" }) {
  const map = {
    queued: { label: "On its way", cls: "bg-warning/25 text-warning-foreground" },
    completed: { label: "Live", cls: "bg-success/20 text-success" },
    failed: { label: "Needs a retry", cls: "bg-destructive/15 text-destructive" },
  } as const;
  const s = map[status];
  return (
    <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", s.cls)}>{s.label}</span>
  );
}

export function ConnectPrompt({
  platform,
  title,
  body,
}: {
  platform: "youtube" | "instagram";
  title: string;
  body: string;
}) {
  const { connectYoutube, connectInstagram } = useApp();
  const isYt = platform === "youtube";
  return (
    <div className="animate-rise mx-auto max-w-lg rounded-3xl border border-border bg-card p-10 text-center shadow-lift">
      <div
        className={cn(
          "mx-auto grid size-16 place-items-center rounded-3xl",
          isYt ? "bg-youtube/10 text-youtube" : "bg-brand-soft text-pink",
        )}
      >
        {isYt ? <YoutubeGlyph className="size-8" /> : <InstagramGlyph className="size-8" />}
      </div>
      <h2 className="mt-5 text-2xl font-bold">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{body}</p>
      <Button
        variant="brand"
        size="lg"
        className="mt-6"
        onClick={isYt ? connectYoutube : connectInstagram}
      >
        {isYt ? "Link my channel" : "Link my Instagram"}
      </Button>
    </div>
  );
}
