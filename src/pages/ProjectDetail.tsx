import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <div>
        <h1 className="text-3xl font-bold">Project not found</h1>
        <Link to="/projects" className="mt-4 inline-block text-accent">
          ← Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/projects" className="text-muted hover:text-main">
        ← Back to projects
      </Link>

      <h1 className="mt-6 text-5xl font-bold">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{project.description}</p>

      {project.image ? (
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          className="mt-8 w-full max-w-4xl rounded-2xl border border-line"
        />
      ) : (
        <div className="mt-8 h-64 w-full rounded-2xl bg-line" />
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-edge px-3 py-1 text-sm text-accent"
          >
            {item}
          </span>
        ))}
      </div>

      {project.highlights && project.highlights.length > 0 && (
        <ul className="mt-8 max-w-2xl list-disc space-y-2 pl-5 text-muted">
          {project.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="mr-4 mt-8 inline-block rounded-lg border border-edge px-6 py-3 font-medium hover:text-accent"
        >
          Open live app
        </a>
      )}

      <a
        href={project.codeurl}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-block rounded-lg bg-accent px-6 py-3 font-medium text-page"
      >
        View code on GitHub
      </a>
    </div>
  );
}

export default ProjectDetail;