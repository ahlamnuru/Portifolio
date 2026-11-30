import { Link } from "react-router-dom";
import type { Project } from "../data/projects";

type Props = {
  project: Project;
};

function ProjectCard({ project }: Props) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-5">
      {project.image ? (
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          className="h-44 w-full rounded-lg object-cover object-top"
        />
      ) : (
        <div className="h-44 w-full rounded-lg bg-line" />
      )}

      <h3 className="text-xl font-bold text-main">{project.title}</h3>
      <p className="text-muted">{project.description}</p>

      <div className="flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-edge px-3 py-1 text-sm text-accent"
          >
            {item}
          </span>
        ))}
      </div>

      <Link
        to={`/projects/${project.id}`}
        className="mt-auto font-medium text-main hover:text-accent"
      >
        View details →
      </Link>
    </article>
  );
}

export default ProjectCard;