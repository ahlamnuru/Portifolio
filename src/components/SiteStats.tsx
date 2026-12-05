import { useEffect, useState } from "react";
import { FaEye, FaHeart, FaRegHeart } from "react-icons/fa";

const VISITED_KEY = "portfolio-counted";
const LIKED_KEY = "portfolio-liked";

type Stats = { visits: number; likes: number };

function readFlag(key: string) {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function writeFlag(key: string, on: boolean) {
  try {
    if (on) localStorage.setItem(key, "1");
    else localStorage.removeItem(key);
  } catch {
    /* private mode: ignore */
  }
}

async function callApi(method: "GET" | "POST", action?: string): Promise<Stats | null> {
  try {
    const res = await fetch("/api/visits", {
      method,
      ...(action
        ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action }) }
        : {}),
    });
    const isJson = res.headers.get("content-type")?.includes("application/json");
    if (!res.ok || !isJson) return null;
    const data: { visits?: unknown; likes?: unknown } = await res.json();
    if (typeof data.visits !== "number" || typeof data.likes !== "number") return null;
    return { visits: data.visits, likes: data.likes };
  } catch {
    return null;
  }
}

// Shows views and a like button. Each browser is counted once as a view and can like once.
// If the API is not available (for example on localhost) it shows nothing.
function SiteStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [liked, setLiked] = useState(readFlag(LIKED_KEY));
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const counted = readFlag(VISITED_KEY);
    callApi(counted ? "GET" : "POST", counted ? undefined : "visit").then((result) => {
      if (!result || cancelled) return;
      if (!counted) writeFlag(VISITED_KEY, true);
      setStats(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  async function toggleLike() {
    if (!stats || busy) return;
    const next = !liked;
    setBusy(true);
    setLiked(next); // update the screen at once
    setStats({ ...stats, likes: Math.max(stats.likes + (next ? 1 : -1), 0) });
    const result = await callApi("POST", next ? "like" : "unlike");
    if (result) {
      setStats(result);
      writeFlag(LIKED_KEY, next);
    } else {
      setLiked(!next); // it failed: put things back
      setStats(stats);
    }
    setBusy(false);
  }

  if (!stats) return null;

  return (
    <div className="flex items-center justify-center gap-6 text-muted">
      <button
        type="button"
        onClick={toggleLike}
        aria-pressed={liked}
        aria-label={liked ? "Unlike this portfolio" : "Like this portfolio"}
        className={`flex items-center gap-2 rounded-full border px-4 py-2 transition-all active:scale-95 ${
          liked ? "border-accent text-accent" : "border-edge hover:border-accent hover:text-accent"
        }`}
      >
        {liked ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
        <span>{stats.likes.toLocaleString()}</span>
      </button>
      <span className="flex items-center gap-2" title="Total views">
        <FaEye aria-hidden="true" />
        {stats.visits.toLocaleString()} views
      </span>
    </div>
  );
}

export default SiteStats;