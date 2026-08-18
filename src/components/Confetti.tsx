import { useEffect, useState } from "react";

const COLORS = ["bg-coral", "bg-pink", "bg-violet", "bg-warning", "bg-success"];

export function Confetti({ run }: { run: boolean }) {
  const [pieces, setPieces] = useState<number[]>([]);

  useEffect(() => {
    if (!run) return;
    setPieces(Array.from({ length: 40 }, (_, i) => i));
    const t = setTimeout(() => setPieces([]), 2600);
    return () => clearTimeout(t);
  }, [run]);

  if (!pieces.length) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
      {pieces.map((i) => (
        <span
          key={i}
          className={`absolute top-0 size-2 rounded-[3px] ${COLORS[i % COLORS.length]}`}
          style={{
            left: `${(i * 37) % 100}%`,
            ["--drift" as string]: `${((i % 7) - 3) * 40}px`,
            animation: `confetti-fall ${1.6 + (i % 5) * 0.25}s cubic-bezier(0.2,0.7,0.4,1) ${(i % 10) * 0.06}s forwards`,
          }}
        />
      ))}
    </div>
  );
}
