import type { ReactNode } from "react";
import { FaTelegramPlane, FaLinkedinIn, FaGithub, FaEnvelope } from "react-icons/fa";
import { profile } from "../data/profile";
import SiteStats from "./SiteStats";

function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  const external = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-edge text-2xl text-main transition-colors hover:border-accent hover:text-accent"
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 whitespace-nowrap rounded-md bg-card px-3 py-1 text-sm text-main opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {label}
      </span>
    </a>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-16 py-32">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-5xl font-bold tracking-tight md:text-7xl">Contact me</h2>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
          <IconLink href={profile.github} label="GitHub">
            <FaGithub />
          </IconLink>
          <IconLink href={profile.linkedin} label="LinkedIn">
            <FaLinkedinIn />
          </IconLink>
          <IconLink href={profile.telegram} label="Telegram">
            <FaTelegramPlane />
          </IconLink>
          {profile.email && (
            <IconLink href={`mailto:${profile.email}`} label="Email">
              <FaEnvelope />
            </IconLink>
          )}
        </div>

        <div className="mt-14">
          <SiteStats />
        </div>
      </div>
    </section>
  );
}

export default ContactSection;