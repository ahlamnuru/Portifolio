import { useState } from "react";
import { profile } from "../data/profile";

function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!profile.formspreeId) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  const linkClass = "hover:text-accent";

  return (
    <section id="contact" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Contact</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Let us talk.</h2>

        <div className="mt-10 flex flex-wrap gap-10">
          <div className="flex flex-1 basis-80 flex-col gap-4 text-lg text-muted">
            <p>Have a question or a project in mind? Send me a message.</p>
            <p className="text-main">{profile.telegramHandle}</p>
            <p>Location: {profile.location}</p>
            <div className="flex gap-5 text-base">
              <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
                LinkedIn
              </a>
              <a href={profile.telegram} target="_blank" rel="noreferrer" className={linkClass}>
                Telegram
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-1 basis-96 flex-col gap-5 rounded-2xl border border-line bg-card p-8"
          >
            {status === "sent" && (
              <p role="status" className="rounded-lg bg-accent/10 p-3 text-accent">
                Thank you! Your message was sent.
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-red-500">
                Sorry, the message could not be sent. Please try again or write to me on Telegram.
              </p>
            )}

            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm text-muted">
                Your name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 rounded-lg border border-edge bg-page px-4 text-main"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm text-muted">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 rounded-lg border border-edge bg-page px-4 text-main"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm text-muted">
                Message
              </label>
              <textarea
                id="message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="h-32 rounded-lg border border-edge bg-page px-4 py-3 text-main"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="h-12 rounded-lg bg-accent font-medium text-page disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;