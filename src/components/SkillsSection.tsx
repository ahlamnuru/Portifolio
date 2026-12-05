import { skillGroups } from "../data/skills";
import Skills from "./Skills";

function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Skills</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
          What I work with.
        </h2>
      </div>

      <div className="mt-10">
        <Skills />
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl gap-6 px-6 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} className="rounded-2xl border border-line bg-card p-6">
            <h3 className="text-lg font-bold">{group.title}</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {group.items.map((skill) => (
                <li key={skill.name} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-3">
                    <skill.icon className="text-xl text-accent" aria-hidden="true" />
                    {skill.name}
                  </span>
                  <span className="rounded-full border border-edge px-2.5 py-0.5 text-xs text-muted">
                    {skill.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;