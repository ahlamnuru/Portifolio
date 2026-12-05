import { useEffect, useMemo, useState } from "react";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import { useTheme } from "../theme/theme-context";
import { OPEN_PALETTE_EVENT } from "../lib/events";
import { scrollToSection } from "../lib/scroll";

type Item = { id: string; label: string; group: string; run: () => void };

function CommandPalette({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const { toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
        setActive(0);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  const items = useMemo<Item[]>(() => {
    const goTo = (id: string) => () => scrollToSection(id);
    const list: Item[] = [
      { id: "home", label: "Home", group: "Sections", run: goTo("top") },
      { id: "projects", label: "Projects", group: "Sections", run: goTo("projects") },
      { id: "skills", label: "Skills", group: "Sections", run: goTo("skills") },
      { id: "about", label: "About", group: "Sections", run: goTo("about") },
      { id: "contact", label: "Contact", group: "Sections", run: goTo("contact") },
      ...projects.map((p) => ({
        id: `project-${p.id}`,
        label: p.title,
        group: "Projects",
        run: () => onOpenProject(p.id),
      })),
      { id: "theme", label: "Toggle dark / light mode", group: "Actions", run: toggle },
      {
        id: "github",
        label: "Open my GitHub",
        group: "Actions",
        run: () => window.open(profile.github, "_blank", "noopener"),
      },
      {
        id: "linkedin",
        label: "Open my LinkedIn",
        group: "Actions",
        run: () => window.open(profile.linkedin, "_blank", "noopener"),
      },
    ];
    if (profile.email) {
      list.push({
        id: "email",
        label: "Copy my email",
        group: "Actions",
        run: () => void navigator.clipboard.writeText(profile.email),
      });
    }
    return list;
  }, [onOpenProject, toggle]);

  const filtered = items.filter((i) =>
    i.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const choose = (item?: Item) => {
    if (!item) return;
    close();
    item.run();
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(filtered[active]);
    }
  };

  useEffect(() => {
    if (open) document.getElementById(`cmd-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-[15vh] backdrop-blur-sm"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-lg overflow-hidden rounded-xl border border-edge bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          placeholder="Type a section, project or action..."
          aria-label="Search sections, projects and actions"
          className="w-full border-b border-line bg-transparent px-4 py-3 text-main outline-none placeholder:text-muted"
        />
        <ul role="listbox" className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted">No results</li>
          )}
          {filtered.map((item, i) => (
            <li key={item.id} role="presentation">
              {(i === 0 || filtered[i - 1].group !== item.group) && (
                <div className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-muted">
                  {item.group}
                </div>
              )}
              <button
                id={`cmd-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(item)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                  i === active ? "bg-accent text-page" : "text-main"
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-line px-4 py-2 text-xs text-muted">
          <span>↑↓ navigate · Enter select</span>
          <span>Esc close</span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;