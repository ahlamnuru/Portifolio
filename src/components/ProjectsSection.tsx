import { projects } from "../data/projects";
import ProjectCarousel from "./ProjectCarousel";

type Props = { onOpen: (id: string) => void; paused: boolean };

function ProjectsSection({ onOpen, paused }: Props) {
  return (
    <section id="projects" className="relative scroll-mt-16 overflow-hidden py-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-72 max-w-3xl rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Projects</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Work I have built.</h2>
        <p className="mt-4 max-w-xl text-muted">
          Hover to pause, drag to rotate, click any project to see the details.
        </p>
      </div>
      <div className="relative mt-10">
        <ProjectCarousel items={projects} onOpen={onOpen} paused={paused} />
      </div>
    </section>
  );
}

export default ProjectsSection;