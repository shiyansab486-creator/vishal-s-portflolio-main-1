import { useState } from "react";
import { Mail } from "lucide-react";
import { InstagramIcon, LinkedinIcon, WhatsappIcon } from "../social-icons";
import { profile } from "../../data/profile";
import { LiquidButton } from "../ui/liquid-glass-button";

const PROJECT_TYPES = [
  "Instagram Reel / Short",
  "YouTube Video",
  "Promotional / Advertisement",
  "Cinematic Edit",
  "Podcast / Interview",
  "Product Video",
  "Other",
];

type SavedInquiry = {
  name: string;
  email: string;
  phone: string;
  type: string;
  message: string;
  createdAt: string;
};

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", type: "", message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.website) return;
    if (form.name.trim().length < 2) return setError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError("Please enter a valid email.");
    if (form.message.trim().length < 10) return setError("Tell me a little about the project (10+ characters).");

    setStatus("sending");
    try {
      const existingRaw = localStorage.getItem("vishal_portfolio_inquiries");
      const existing: SavedInquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      existing.unshift({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        type: form.type || "General",
        message: form.message.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem("vishal_portfolio_inquiries", JSON.stringify(existing.slice(0, 25)));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }

    await new Promise((r) => setTimeout(r, 350));
    setStatus("success");
  };

  const whatsappBrief = encodeURIComponent(
    `Hi Vishal, I'm ${form.name.trim()} (${form.email.trim()}). Project type: ${form.type || "Video Edit"}. ${form.message.trim()}`
  );
  const emailSubject = encodeURIComponent(
    `Project Inquiry: ${form.type || "Video Editing"} — ${form.name.trim()}`
  );

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="eyebrow">Contact</p>
          <h2
            data-build="text"
            data-build-text="HAVE A PROJECT IN MIND? LET'S CREATE SOMETHING GREAT."
            data-build-label="Contact"
            className="mt-5 font-display text-5xl leading-[0.9] tracking-[0.01em] text-paper md:text-7xl"
          >
            HAVE A PROJECT IN MIND?
            <br />
            <span className="text-accent">LET&apos;S CREATE SOMETHING GREAT.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted md:text-base">
            Tell me about your footage, your audience, and your deadline — I&apos;ll reply with a plan
            and a quote, usually within 24 hours.
          </p>

          <div className="mt-10 space-y-3" data-build-group data-build-label="Direct contact">
            <a
              href={`mailto:${profile.email}`}
              className="glass-btn flex items-center gap-4 rounded-2xl px-4 py-3.5"
            >
              <Mail className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-paper">{profile.email}</span>
            </a>
            <a
              href={`https://wa.me/${profile.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="glass-btn flex items-center gap-4 rounded-2xl px-4 py-3.5"
            >
              <WhatsappIcon className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-paper">WhatsApp — {profile.phone}</span>
            </a>
            <div className="flex gap-3 pt-2">
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="glass-btn flex h-11 w-11 items-center justify-center rounded-full text-paper/80 hover:text-accent"
              >
                <InstagramIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="glass-btn flex h-11 w-11 items-center justify-center rounded-full text-paper/80 hover:text-accent"
              >
                <LinkedinIcon className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="liquid-glass relative rounded-2xl border-accent/20 p-8 md:p-10" data-build="rect" data-build-label="Inquiry form">
          {status === "success" ? (
            <div className="flex h-full flex-col items-start justify-center">
              <p className="font-display text-4xl tracking-wide text-paper">
                INQUIRY READY<span className="text-signal">.</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Thanks {form.name.split(" ")[0]} — your project brief has been saved. Send it directly on
                WhatsApp or Email so I can review your footage right away.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <LiquidButton
                  href={`https://wa.me/${profile.whatsapp}?text=${whatsappBrief}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsappIcon className="h-4 w-4" /> Send on WhatsApp
                </LiquidButton>
                <LiquidButton
                  variant="outline"
                  href={`mailto:${profile.email}?subject=${emailSubject}&body=${whatsappBrief}`}
                >
                  <Mail className="h-4 w-4" /> Send via Email
                </LiquidButton>
                <LiquidButton
                  variant="ghost"
                  onClick={() => {
                    setStatus("idle");
                    setForm({ name: "", email: "", phone: "", type: "", message: "", website: "" });
                  }}
                >
                  Send another inquiry
                </LiquidButton>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-accent">
                Project Inquiry
              </p>

              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />

              <div className="mt-6 grid gap-5 sm:grid-cols-2" data-build-group data-build-label="Fields">
                <input
                  className="field"
                  placeholder="Your name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={120}
                />
                <input
                  className="field"
                  type="email"
                  placeholder="Email address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  maxLength={160}
                />
                <input
                  className="field"
                  placeholder="Phone / WhatsApp"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  maxLength={40}
                />
                <select
                  className="field"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="">Project type</option>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <textarea
                className="field mt-5 resize-none"
                rows={5}
                placeholder="Describe your project — footage, style references, deadline... *"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={4000}
              />

              {error && (
                <p className="mt-4 rounded-xl border border-signal/40 bg-signal/10 px-3 py-2 text-xs text-paper">
                  {error}
                </p>
              )}

              <div className="mt-8">
                <LiquidButton type="submit" className="w-full" size="xl" disabled={status === "sending"}>
                  {status === "sending" ? "Sending..." : "Submit Inquiry"}
                </LiquidButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
