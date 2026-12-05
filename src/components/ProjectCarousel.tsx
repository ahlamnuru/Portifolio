import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Project } from "../data/projects";

type Props = {
  items: Project[];
  onOpen: (id: string) => void;
  paused?: boolean;
};

const AUTO_SPEED = -6; // degrees per second (negative: cards drift to the left)
const MIN_SLOTS = 8; // keeps the ring round even with few projects

function ProjectCarousel({ items, onOpen, paused = false }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [cardW, setCardW] = useState(300);

  const slots = Math.max(items.length, MIN_SLOTS);
  const step = 360 / slots;
  const radius = Math.round((cardW / 2 / Math.tan(Math.PI / slots)) * 1.12);
  const imgH = Math.round(cardW * 0.75);
  const cardH = imgH + 64;

  // values the animation loop reads on every frame
  const rot = useRef(0);
  const inertia = useRef(0);
  const target = useRef<number | null>(null);
  const dragging = useRef(false);
  const hovering = useRef(false);
  const suppressClick = useRef(false);
  const drag = useRef({ lastX: 0, lastT: 0, moved: 0, vel: 0 });
  const geo = useRef({ radius, step });
  const pausedRef = useRef(paused);
  const reduceMotion = useRef(false);

  useLayoutEffect(() => {
    geo.current = { radius, step };
    pausedRef.current = paused;
  }, [radius, step, paused]);

  // card size follows the width of the container
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const observer = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setCardW(Math.round(Math.min(340, Math.max(210, w * 0.3))));
    });
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  // animation loop: auto-rotation, inertia, snapping and fading of the back cards
  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!dragging.current) {
        if (target.current !== null) {
          const diff = target.current - rot.current;
          if (Math.abs(diff) < 0.05) {
            rot.current = target.current;
            target.current = null;
          } else {
            rot.current += diff * Math.min(1, dt * 8);
          }
          inertia.current = 0;
        } else {
          rot.current += inertia.current * dt;
          inertia.current *= Math.pow(0.02, dt);
          if (Math.abs(inertia.current) < 0.5) inertia.current = 0;
          if (!hovering.current && !pausedRef.current && !reduceMotion.current) {
            rot.current += AUTO_SPEED * dt;
          }
        }
      }

      const { radius: r, step: s } = geo.current;
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-r}px) rotateY(${rot.current}deg)`;
      }
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = ((((i * s + rot.current) % 360) + 540) % 360) - 180;
        const f = Math.cos((d * Math.PI) / 180); // 1 = facing us, -1 = facing away
        const o = 0.14 + 0.86 * Math.min(1, Math.max(0, (f + 0.35) / 1.35));
        el.style.opacity = o.toFixed(3);
        const front = f > 0.55;
        if (el.dataset.front !== String(front)) {
          el.dataset.front = String(front);
          el.style.pointerEvents = front ? "auto" : "none";
          el.querySelector("button")?.setAttribute("tabindex", front ? "0" : "-1");
        }
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // dragging (mouse, pen and touch) and horizontal wheel
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      const d = drag.current;
      const now = performance.now();
      const dx = e.clientX - d.lastX;
      const deg = dx * ((180 / Math.PI) / geo.current.radius);
      rot.current += deg;
      d.moved += Math.abs(dx);
      const dt = (now - d.lastT) / 1000;
      if (dt > 0) d.vel = 0.8 * d.vel + 0.2 * (deg / dt);
      d.lastX = e.clientX;
      d.lastT = now;
    };

    const onUp = () => {
      if (!dragging.current) return;
      dragging.current = false;
      wrap.style.cursor = "grab";
      const d = drag.current;
      const stale = performance.now() - d.lastT > 80;
      inertia.current = stale ? 0 : Math.max(-220, Math.min(220, d.vel));
      suppressClick.current = d.moved > 6;
      setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        target.current = null;
        rot.current -= e.deltaX * 0.12;
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    wrap.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      wrap.removeEventListener("wheel", onWheel);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging.current = true;
    target.current = null;
    inertia.current = 0;
    drag.current = { lastX: e.clientX, lastT: performance.now(), moved: 0, vel: 0 };
    if (wrapRef.current) wrapRef.current.style.cursor = "grabbing";
  };

  const go = (dir: 1 | -1) => {
    const base = target.current ?? rot.current;
    target.current = Math.round(base / step) * step + dir * step;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(1);
    if (e.key === "ArrowRight") go(-1);
  };

  return (
    <div className="relative">
      <div
        ref={wrapRef}
        role="region"
        aria-label="Projects carousel. Drag, scroll or use the arrow keys to rotate."
        onPointerDown={onPointerDown}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") hovering.current = true;
        }}
        onPointerLeave={() => {
          hovering.current = false;
        }}
        onFocusCapture={() => {
          hovering.current = true;
        }}
        onBlurCapture={() => {
          hovering.current = false;
        }}
        onKeyDown={onKeyDown}
        className="relative w-full select-none overflow-hidden"
        style={{
          height: cardH + 70,
          perspective: 1500,
          perspectiveOrigin: "50% 35%",
          touchAction: "pan-y",
          cursor: "grab",
        }}
      >
        <div
          ref={ringRef}
          className="absolute inset-x-0 top-8"
          style={{ height: cardH, transformStyle: "preserve-3d" }}
        >
          {items.map((p, i) => (
            <div
              key={p.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="absolute left-1/2 top-0"
              style={{
                width: cardW,
                height: cardH,
                marginLeft: -cardW / 2,
                transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  if (!suppressClick.current) onOpen(p.id);
                }}
                aria-label={`Open project: ${p.title}`}
                className="block h-full w-full overflow-hidden rounded-2xl border border-edge bg-card text-left shadow-2xl transition duration-300 hover:-translate-y-2 hover:scale-[1.05] hover:border-accent"
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt=""
                    draggable={false}
                    decoding="async"
                    className="w-full object-cover object-top"
                    style={{ height: imgH }}
                  />
                ) : (
                  <div
                    className="flex w-full items-center justify-center bg-line text-lg font-bold text-muted"
                    style={{ height: imgH }}
                  >
                    {p.title}
                  </div>
                )}
                <div className="px-4 py-3">
                  <p className="truncate font-semibold text-main">{p.title}</p>
                  <p className="truncate text-xs text-muted">{p.tech.join(" · ")}</p>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Previous project"
          className="rounded-full border border-edge px-4 py-2 text-muted transition hover:border-accent hover:text-accent"
        >
          ←
        </button>
        <p className="text-sm text-muted">Drag, scroll or hover · click a project to open it</p>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Next project"
          className="rounded-full border border-edge px-4 py-2 text-muted transition hover:border-accent hover:text-accent"
        >
          →
        </button>
      </div>
    </div>
  );
}

export default ProjectCarousel;