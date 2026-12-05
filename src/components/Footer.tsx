import { profile } from "../data/profile";

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Tailwind.
        </span>
        <span className="flex gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent">
            LinkedIn
          </a>
        </span>
      </div>
    </footer>
  );
}

export default Footer;