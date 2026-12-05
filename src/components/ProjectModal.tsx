import { useEffect } from "react";
import type { Project } from "../data/projects";

type Props = { project: Project | null; onClose: () => void };

function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-pop relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-edge bg-card shadow-2xl"
      >
        <button
          autoFocus
          onClick={onClose}
          aria-label="Close project"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-page/80 text-xl text-main backdrop-blur hover:text-accent"
        >
          ×
        </button>

        {project.image && (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            className="max-h-[50vh] w-full bg-page object-cover object-top"
          />
        )}

        <div className="p-6 md:p-8">
          <h3 id="project-title" className="text-3xl font-bold">
            {project.title}
          </h3>
          <p className="mt-3 text-lg text-muted">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="rounded-full border border-edge px-3 py-1 text-sm text-accent">
                {t}
              </span>
            ))}
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <ul className="mt-6 list-disc space-y-2 pl-5 text-muted">
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={project.codeurl}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-accent px-6 py-3 font-semibold text-page hover:opacity-90"
            >
              View code
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-edge px-6 py-3 font-semibold hover:border-accent hover:text-accent"
              >
                Open live app
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;