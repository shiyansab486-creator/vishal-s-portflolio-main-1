import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../../data/profile";
import { WhatsappIcon } from "../social-icons";
import { LiquidButton } from "../ui/liquid-glass-button";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8">
        <a href="#top" className="flex items-baseline gap-1.5">
          <span className="font-display text-2xl tracking-[0.1em] text-paper">{profile.name}</span>
          <span className="h-2 w-2 rounded-full bg-signal" aria-hidden />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted transition-colors hover:text-paper"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="glass-btn hidden h-9 w-9 items-center justify-center rounded-full text-paper/80 hover:text-accent sm:flex"
          >
            <WhatsappIcon className="h-4.5 w-4.5" />
          </a>
          <LiquidButton
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Hire Me
          </LiquidButton>
          <button
            className="glass-btn flex h-10 w-10 items-center justify-center rounded-full text-paper lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="liquid-glass mx-3 mb-3 overflow-hidden rounded-3xl lg:hidden" aria-label="Mobile">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line/60 px-5 py-4 font-display text-2xl tracking-wide text-paper"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="glass-btn m-3 flex items-center justify-center gap-3 rounded-full px-5 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-paper"
          >
            <WhatsappIcon className="h-5 w-5" /> WhatsApp Me
          </a>
        </nav>
      )}
    </header>
  );
}
