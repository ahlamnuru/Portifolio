import { allSkills } from "../data/skills";

function Skills() {
  // The list is repeated so the scrolling row loops without a gap.
  const looped = [...allSkills, ...allSkills];

  return (
    <div className="overflow-hidden border-y border-line py-6">
      <div className="marquee-track flex w-max">
        {looped.map((skill, index) => (
          <div
            key={index}
            aria-hidden={index >= allSkills.length}
            className="mr-12 flex items-center gap-3 text-lg text-muted"
          >
            <skill.icon className="text-2xl text-accent" />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;