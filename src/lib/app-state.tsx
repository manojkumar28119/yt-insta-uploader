import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import reel1 from "@/assets/reel-1.jpg";
import reel2 from "@/assets/reel-2.jpg";
import reel3 from "@/assets/reel-3.jpg";
import reel4 from "@/assets/reel-4.jpg";

export const reelThumbs = [reel1, reel2, reel3, reel4];

export type UploadStatus = "queued" | "completed" | "failed";

export type YoutubeUpload = {
  id: string;
  title: string;
  thumbnail: string;
  status: UploadStatus;
  createdAt: string;
  url?: string;
  privacy: "public" | "unlisted" | "private";
};

export type IgComment = {
  id: string;
  author: string;
  text: string;
  replies: string[];
};

export type IgPost = {
  id: string;
  caption: string;
  thumbnail: string;
  permalink: string;
  postedAt: string;
  insights: {
    reach: number;
    likes: number;
    comments: number;
    shares: number;
    saved: number;
    plays: number;
  };
  commentList: IgComment[];
};

export type User = { name: string; email: string; avatar: string };

export type YoutubeAccount = {
  channel: string;
  handle: string;
  avatar: string;
  subscribers: string;
  videos: number;
};

export type InstagramAccount = { handle: string; avatar: string; followers: string };

type State = {
  user: User | null;
  youtube: YoutubeAccount | null;
  instagram: InstagramAccount | null;
  uploads: YoutubeUpload[];
  posts: IgPost[];
  onboarded: boolean;
};

const AVATAR = "https://i.pravatar.cc/160?img=32";

const seedUploads: YoutubeUpload[] = [
  {
    id: "u1",
    title: "3-ingredient iced matcha that actually tastes good",
    thumbnail: reel1,
    status: "completed",
    createdAt: "2026-08-15T09:20:00Z",
    url: "https://youtube.com/shorts/demo1",
    privacy: "public",
  },
  {
    id: "u2",
    title: "Unboxing the sneakers everyone's arguing about",
    thumbnail: reel2,
    status: "queued",
    createdAt: "2026-08-16T14:05:00Z",
    privacy: "public",
  },
  {
    id: "u3",
    title: "Golden hour rooftop setup — 60 second breakdown",
    thumbnail: reel3,
    status: "failed",
    createdAt: "2026-08-12T18:40:00Z",
    privacy: "unlisted",
  },
];

const seedPosts: IgPost[] = [
  {
    id: "p1",
    caption: "Matcha season is officially open ☀️🍵 #reelrelay",
    thumbnail: reel1,
    permalink: "https://instagram.com/p/demo-matcha",
    postedAt: "2026-08-15T10:00:00Z",
    insights: { reach: 48210, likes: 3120, comments: 184, shares: 402, saved: 921, plays: 61240 },
    commentList: [
      { id: "c1", author: "@leafandlore", text: "Making this tomorrow!", replies: [] },
      { id: "c2", author: "@mika.shoots", text: "That light though 😍", replies: ["Thank you!! golden hour window 🙏"] },
    ],
  },
  {
    id: "p2",
    caption: "Are these worth the hype? Honest 45 seconds 👟",
    thumbnail: reel2,
    permalink: "https://instagram.com/p/demo-sneaks",
    postedAt: "2026-08-13T16:30:00Z",
    insights: { reach: 89120, likes: 7401, comments: 612, shares: 1180, saved: 2043, plays: 132900 },
    commentList: [{ id: "c3", author: "@soleofthecity", text: "Colorway is unreal", replies: [] }],
  },
  {
    id: "p3",
    caption: "Rooftop, one light, no crew. Golden hour does the rest.",
    thumbnail: reel3,
    permalink: "https://instagram.com/p/demo-rooftop",
    postedAt: "2026-08-09T19:10:00Z",
    insights: { reach: 22400, likes: 1840, comments: 96, shares: 214, saved: 618, plays: 30110 },
    commentList: [],
  },
  {
    id: "p4",
    caption: "Smoothie bowl that took 4 minutes and 300 photos 🍓",
    thumbnail: reel4,
    permalink: "https://instagram.com/p/demo-bowl",
    postedAt: "2026-08-04T08:45:00Z",
    insights: { reach: 15600, likes: 1290, comments: 71, shares: 133, saved: 402, plays: 21050 },
    commentList: [{ id: "c4", author: "@bowlsbyana", text: "Recipe pls 🙏", replies: [] }],
  },
];

const initialState: State = {
  user: null,
  youtube: null,
  instagram: null,
  uploads: seedUploads,
  posts: seedPosts,
  onboarded: false,
};

type Ctx = State & {
  ready: boolean;
  signIn: () => void;
  signOut: () => void;
  connectYoutube: () => void;
  disconnectYoutube: () => void;
  connectInstagram: () => void;
  disconnectInstagram: () => void;
  finishOnboarding: () => void;
  addUpload: (u: Omit<YoutubeUpload, "id" | "createdAt">) => void;
  addPost: (p: Omit<IgPost, "id" | "postedAt" | "insights" | "commentList">) => void;
  deletePost: (id: string) => void;
  replyToComment: (postId: string, commentId: string, text: string) => void;
  deleteComment: (postId: string, commentId: string) => void;
};

const AppContext = createContext<Ctx | null>(null);
const KEY = "reelrelay-state-v1";

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initialState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setState({ ...initialState, ...(JSON.parse(raw) as State) });
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state, ready]);

  const patch = useCallback((p: Partial<State>) => setState((s) => ({ ...s, ...p })), []);

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      ready,
      signIn: () =>
        patch({ user: { name: "Maya Rivers", email: "maya@riversmedia.co", avatar: AVATAR } }),
      signOut: () => setState({ ...initialState }),
      connectYoutube: () =>
        patch({
          youtube: {
            channel: "Rivers Media",
            handle: "@riversmedia",
            avatar: "https://i.pravatar.cc/160?img=15",
            subscribers: "48.2K",
            videos: 212,
          },
        }),
      disconnectYoutube: () => patch({ youtube: null }),
      connectInstagram: () =>
        patch({
          instagram: { handle: "@maya.rivers", avatar: AVATAR, followers: "31.6K" },
        }),
      disconnectInstagram: () => patch({ instagram: null }),
      finishOnboarding: () => patch({ onboarded: true }),
      addUpload: (u) =>
        setState((s) => ({
          ...s,
          uploads: [{ ...u, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...s.uploads],
        })),
      addPost: (p) =>
        setState((s) => ({
          ...s,
          posts: [
            {
              ...p,
              id: crypto.randomUUID(),
              postedAt: new Date().toISOString(),
              insights: { reach: 0, likes: 0, comments: 0, shares: 0, saved: 0, plays: 0 },
              commentList: [],
            },
            ...s.posts,
          ],
        })),
      deletePost: (id) => setState((s) => ({ ...s, posts: s.posts.filter((p) => p.id !== id) })),
      replyToComment: (postId, commentId, text) =>
        setState((s) => ({
          ...s,
          posts: s.posts.map((p) =>
            p.id === postId
              ? {
                  ...p,
                  commentList: p.commentList.map((c) =>
                    c.id === commentId ? { ...c, replies: [...c.replies, text] } : c,
                  ),
                }
              : p,
          ),
        })),
      deleteComment: (postId, commentId) =>
        setState((s) => ({
          ...s,
          posts: s.posts.map((p) =>
            p.id === postId ? { ...p, commentList: p.commentList.filter((c) => c.id !== commentId) } : p,
          ),
        })),
    }),
    [state, ready, patch],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppStateProvider");
  return ctx;
}

export function resolveReel(url: string) {
  const seed = Math.abs([...url].reduce((a, c) => a + c.charCodeAt(0), 0));
  const thumb = reelThumbs[seed % reelThumbs.length] ?? reelThumbs[0]!;
  const captions = [
    "3-ingredient iced matcha that actually tastes good ☀️",
    "Unboxing the sneakers everyone's arguing about 👟",
    "Golden hour rooftop setup — 60 second breakdown 🌇",
    "Smoothie bowl that took 4 minutes and 300 photos 🍓",
  ];
  return {
    thumbnail: thumb,
    caption: captions[seed % captions.length] ?? captions[0]!,
    duration: `0:${20 + (seed % 40)}`,
    author: "@maya.rivers",
  };
}
