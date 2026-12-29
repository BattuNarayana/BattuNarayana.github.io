import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Copy, Check, Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/BrandIcons";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

// TODO: create a free account at emailjs.com and fill these in. Until then,
// the form falls back to opening the visitor's email client with a mailto link.
const EMAILJS_SERVICE_ID = "";
const EMAILJS_TEMPLATE_ID = "";
const EMAILJS_PUBLIC_KEY = "";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        `Portfolio contact from ${name}`
      )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: name, from_email: email, message },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-28 border-t border-border">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          description="Open to internships, SDE roles, and interesting problems. Reach out directly, or use the form below."
          align="center"
        />

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <Reveal>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="text-xs text-muted mb-1.5 block">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-sm text-text outline-none focus:border-accent transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs text-muted mb-1.5 block">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-sm text-text outline-none focus:border-accent transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-xs text-muted mb-1.5 block">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface text-sm text-text outline-none focus:border-accent transition-colors resize-none"
                  placeholder="What are you building?"
                />
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-strong transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {status === "sending" ? "Sending..." : status === "sent" ? "Message sent" : "Send message"}
              </motion.button>
              {status === "error" && (
                <p className="text-xs text-red-400">Something went wrong. Try emailing directly instead.</p>
              )}
            </form>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-faint mb-4">Direct</p>
              <button
                onClick={copyEmail}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-surface-2 text-sm text-text mb-6 group"
              >
                <span className="flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 text-accent shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </span>
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-faint group-hover:text-text shrink-0" />
                )}
              </button>

              <p className="text-xs font-mono uppercase tracking-wider text-faint mb-4">Elsewhere</p>
              <div className="flex items-center gap-2">
                <SocialIcon href={profile.socials.github} icon={GithubIcon} label="GitHub" />
                <SocialIcon href={profile.socials.linkedin} icon={LinkedinIcon} label="LinkedIn" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SocialIcon({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof GithubIcon;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="p-2.5 rounded-lg border border-border text-muted hover:text-accent hover:border-accent transition-colors"
    >
      <Icon className="w-4 h-4" />
    </a>
  );
}
