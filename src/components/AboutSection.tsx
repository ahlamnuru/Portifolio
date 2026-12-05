import { journey, profile } from "../data/profile";

function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">About</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">A bit about me.</h2>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-4 text-lg text-muted">
            <p>
              I am a full-stack web development student in {profile.location}. I love turning ideas
              into websites that are simple and easy to use.
            </p>
            <p>
              I started with HTML and CSS, then JavaScript, and built apps with React and
              TypeScript. Now I am learning the back end with Node.js, Express, PostgreSQL and
              MongoDB, so I can build the whole app myself. I learn best by building real projects.
            </p>
          </div>

          <dl className="grid h-fit grid-cols-2 gap-4 rounded-2xl border border-line bg-card p-6">
            <div>
              <dt className="text-sm text-muted">Location</dt>
              <dd className="mt-1 font-semibold">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Focus</dt>
              <dd className="mt-1 font-semibold">Full-stack web</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-sm text-muted">Learning now</dt>
              <dd className="mt-1 font-semibold">Node.js · PostgreSQL · MongoDB</dd>
            </div>
          </dl>
        </div>

        <h3 className="mt-20 text-2xl font-bold">My learning path</h3>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((step, index) => (
            <div key={step.title} className="relative border-t-2 border-line pt-6">
              <span className="absolute -top-1.5 left-0 h-3 w-3 rounded-full bg-accent" />
              <p className="text-sm font-medium text-accent">0{index + 1}</p>
              <h4 className="mt-1 text-xl font-bold">{step.title}</h4>
              <p className="mt-2 text-muted">{step.text}</p>
              {index === journey.length - 1 && (
                <span className="mt-3 inline-block rounded-full border border-edge px-3 py-1 text-xs text-accent">
                  Learning now
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;