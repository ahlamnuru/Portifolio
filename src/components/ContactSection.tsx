import { useState } from "react";
import { profile } from "../data/profile";

const MAX = 1000;

// One tap fills the box, so leaving a comment takes a few seconds.
const quickStarts = [
  "I really liked your projects!",
  "I would like to work with you.",
  "I have a question about ",
];

type Status = "idle" | "sending" | "sent" | "error";

function ContactSection() {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState(""); // hidden field: real people never fill it
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (trap) return;
    if (!profile.formspreeId) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          message,
          name: name || "Anonymous",
          ...(email ? { email } : {}),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setMessage("");
      setName("");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: ignore */
    }
  }

  const linkClass =
    "rounded-lg border border-edge px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent";

  return (
    <section id="contact" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Contact</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Say hi, leave a comment.</h2>
        <p className="mt-4 max-w-xl text-muted">
          No sign-up and no long form. Write a line or two, and add your email only if you want a reply.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-2xl border border-line bg-card p-6 md:p-8"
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

            <div className="flex flex-wrap gap-2" aria-label="Quick starts">
              {quickStarts.map((text) => (
                <button
                  key={text}
                  type="button"
                  onClick={() => setMessage(text)}
                  className="rounded-full border border-edge px-3 py-1 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {text.trim()}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm text-muted">
                Your message
              </label>
              <textarea
                id="message"
                required
                maxLength={MAX}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write anything: a comment, a question, an idea..."
                className="h-36 resize-none rounded-lg border border-edge bg-page px-4 py-3 text-main placeholder:text-muted"
              />
              <span className="self-end text-xs text-muted">
                {message.length}/{MAX}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm text-muted">
                  Name <span className="text-xs">(optional)</span>
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 rounded-lg border border-edge bg-page px-4 text-main"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm text-muted">
                  Email <span className="text-xs">(only if you want a reply)</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 rounded-lg border border-edge bg-page px-4 text-main"
                />
              </div>
            </div>

            {/* spam trap: hidden from people */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <button
              type="submit"
              disabled={status === "sending" || message.trim().length === 0}
              className="h-12 rounded-lg bg-accent font-medium text-page transition-opacity disabled:opacity-50"
            >
              {status === "sending" ? "Sending..." : "Send"}
            </button>
          </form>

          <div className="flex flex-col gap-5">
            <h3 className="text-lg font-semibold">Or reach me directly</h3>
            <div className="flex flex-wrap gap-3">
              <a href={profile.telegram} target="_blank" rel="noreferrer" className={linkClass}>
                Telegram
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>
                GitHub
              </a>
              {profile.email && (
                <button type="button" onClick={copyEmail} className={linkClass}>
                  {copied ? "Copied!" : "Copy email"}
                </button>
              )}
            </div>
            <p className="text-sm text-muted">Based in {profile.location}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;