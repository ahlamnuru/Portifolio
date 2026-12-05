import { useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";

const KEY = "portfolio-counted";

// Counts each browser once (it remembers that it already counted), then shows the total.
// If the API is not available (for example on localhost) it shows nothing.
function VisitorCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        let alreadyCounted = false;
        try {
          alreadyCounted = localStorage.getItem(KEY) === "1";
        } catch {
          /* private mode: treat as not counted */
        }

        const res = await fetch("/api/visits", { method: alreadyCounted ? "GET" : "POST" });
        const isJson = res.headers.get("content-type")?.includes("application/json");
        if (!res.ok || !isJson) return;

        const data: { visits?: unknown } = await res.json();
        if (typeof data.visits !== "number") return;

        if (!alreadyCounted) {
          try {
            localStorage.setItem(KEY, "1");
          } catch {
            /* ignore */
          }
        }
        if (!cancelled) setCount(data.visits);
      } catch {
        /* API not available: show nothing */
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (count === null) return null;

  return (
    <span className="flex items-center gap-2" title="Total visitors">
      <FaEye aria-hidden="true" />
      {count.toLocaleString()} visitors
    </span>
  );
}

export default VisitorCount;