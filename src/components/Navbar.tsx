import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { OPEN_PALETTE_EVENT } from "../lib/events";
import { profile } from "../data/profile";

const links = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["top", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const linkClass = (id: string) =>
    `rounded-lg px-3 py-1.5 text-sm transition-colors ${
      active === id ? "text-accent" : "text-muted hover:text-main"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-page/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <a href="#top" className="text-lg font-bold text-main">
          {profile.name}
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Sections">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={linkClass(l.id)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
            aria-label="Open search and shortcuts"
            className="flex items-center gap-2 rounded-lg border border-edge px-3 py-2 text-sm text-muted hover:text-main"
          >
            Search
            <kbd className="hidden rounded border border-edge px-1.5 text-xs sm:inline">Ctrl K</kbd>
          </button>
          <ThemeToggle />
        </div>
      </div>

      <nav
        className="flex justify-center gap-1 border-t border-line/60 px-4 py-1 md:hidden"
        aria-label="Sections"
      >
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={linkClass(l.id)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;