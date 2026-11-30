import { useSearchParams } from "react-router-dom";
import { projects, filterTech } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedTech = searchParams.get("tech");

  // if a tool is selected, keep only the projects that use it
  const shownProjects = selectedTech
    ? projects.filter((project) => project.tech.includes(selectedTech))
    : projects;

  const base = "rounded-full px-5 py-2 transition-colors";
  const on = "bg-accent text-page";
  const off = "border border-edge text-muted hover:text-main";

  return (
    <div>
      <h1 className="text-5xl font-bold">Projects</h1>
      <p className="mt-3 text-lg text-muted">
        Click a tool to see only the projects that use it.
      </p>

      <div className="mb-8 mt-6 flex flex-wrap gap-3">
        <button
          onClick={() => setSearchParams({})}
          aria-pressed={!selectedTech}
          className={`${base} ${!selectedTech ? on : off}`}
        >
          All
        </button>

        {filterTech.map((item) => (
          <button
            key={item}
            onClick={() => setSearchParams({ tech: item })}
            aria-pressed={selectedTech === item}
            className={`${base} ${selectedTech === item ? on : off}`}
          >
            {item}
          </button>
        ))}
      </div>

      {shownProjects.length === 0 ? (
        <p className="text-muted">No projects use this tool yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shownProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Projects;