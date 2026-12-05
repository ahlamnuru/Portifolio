import { profile } from "../data/profile";

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-muted">
        © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Tailwind.
      </div>
    </footer>
  );
}

export default Footer;