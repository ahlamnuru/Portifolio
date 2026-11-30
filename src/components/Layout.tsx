import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import CommandPalette from "./CommandPalette";
import { profile } from "../data/profile";

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-page text-main">
      <Navbar />
      <CommandPalette />

      <main className="mx-auto w-full max-w-screen-2xl flex-1 px-6 py-10 md:px-12 lg:px-20">
        <Outlet />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-screen-2xl flex-wrap justify-between gap-2 px-6 py-6 text-sm text-muted md:px-12 lg:px-20">
          <span>© 2026 Ahlam Nuru</span>
          <span className="flex gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-accent">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent">LinkedIn</a>
          </span>
        </div>
      </footer>
    </div>
  );
}

export default Layout;