import { Link } from "react-router-dom";
import Skills from "../components/Skills";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";
import { profile } from "../data/profile";

const featured = projects.filter((project) => project.featured);

function Home() {
  return (
    <div>
      <section className="flex flex-wrap items-center justify-between gap-12 py-10">
        <div className="flex max-w-3xl flex-1 basis-96 flex-col gap-6">
          <p className="text-sm font-medium tracking-widest text-accent">
            {profile.role.toUpperCase()}
          </p>
          <h1 className="text-5xl font-bold leading-tight md:text-6xl">
            {profile.headline}
          </h1>
          <p className="text-lg text-muted">
            {profile.intro}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="rounded-lg bg-accent px-7 py-3 font-medium text-page"
            >
              View projects
            </Link>
            <Link
              to="/contact"
              className="rounded-lg border border-edge px-7 py-3 font-medium"
            >
              Contact me
            </Link>
          </div>
        </div>

        <div className="hidden w-full max-w-md rounded-2xl border border-line bg-card p-8 font-mono lg:block">
          <div className="mb-5 flex gap-2">
            <span className="h-3 w-3 rounded-full bg-edge" />
            <span className="h-3 w-3 rounded-full bg-edge" />
            <span className="h-3 w-3 rounded-full bg-edge" />
          </div>
          <p>
            <span className="text-accent">const</span> developer = {"{"}
          </p>
          <p className="ml-6 text-muted">name: "Ahlam Nuru",</p>
          <p className="ml-6 text-muted">stack: ["React", "Node.js", "PostgreSQL"],</p>
          <p className="ml-6 text-muted">learning: "every day",</p>
          <p className="ml-6 text-muted">available: true,</p>
          <p>{"};"}</p>
        </div>
      </section>

      <div className="mt-10">
        <Skills />
      </div>

      <section className="mt-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Featured projects</h2>
          <Link to="/projects" className="text-accent">
            See all →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;