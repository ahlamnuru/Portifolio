import { profile } from "../data/profile";
import VisitorCount from "./VisitorCount";

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <VisitorCount />
      </div>
    </footer>
  );
}

export default Footer;