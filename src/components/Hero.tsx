import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { allSkills } from "../data/skills";

function Hero() {
  const stats = [
    { value: `${projects.length}`, label: "Projects built" },
    { value: `${allSkills.length}`, label: "Technologies" },
    { value: "Front + Back", label: "End to end" },
  ];

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-accent-2/20 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-6 py-20">
        <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-edge bg-card/60 px-4 py-1.5 text-sm text-muted backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Hi, I am {profile.name} · {profile.role}
        </p>

        <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          {profile.headline}{" "}
          <span className="bg-linear-to-r from-accent to-accent-2 bg-clip-text text-transparent">
            {profile.headlineAccent}
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted">{profile.intro}</p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="rounded-xl bg-accent px-7 py-3.5 font-semibold text-page transition hover:-translate-y-0.5 hover:opacity-90"
          >
            See my work
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-edge px-7 py-3.5 font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
          >
            Contact me
          </a>
          <span className="hidden text-sm text-muted sm:inline">
            Tip: press <kbd className="rounded border border-edge px-1.5">Ctrl K</kbd> to search
          </span>
        </div>

        <dl className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-8">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="mt-1 text-2xl font-bold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Hero;