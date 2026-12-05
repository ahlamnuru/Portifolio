import { FaTelegramPlane, FaLinkedinIn, FaGithub, FaEnvelope } from "react-icons/fa";
import { profile } from "../data/profile";

const pill =
  "flex items-center gap-3 rounded-full border border-edge px-6 py-3 text-main transition-colors hover:border-accent hover:text-accent";

function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-16 py-32">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-5xl font-bold tracking-tight md:text-7xl">Say hi.</h2>
        <p className="mt-5 text-lg text-muted">I am happy to hear from you.</p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-full bg-accent px-6 py-3 font-medium text-page transition-opacity hover:opacity-90"
            >
              <FaEnvelope aria-hidden="true" /> Email me
            </a>
          )}
          <a href={profile.telegram} target="_blank" rel="noreferrer" className={pill}>
            <FaTelegramPlane aria-hidden="true" /> Telegram
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={pill}>
            <FaLinkedinIn aria-hidden="true" /> LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className={pill}>
            <FaGithub aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;