import type { ReactNode } from "react";
import { Mail } from "lucide-react";
import { profile } from "../data/profile";

type IconProps = { className?: string };

function Base({ children, className }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </Base>
  );
}

export function LinkedinIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </Base>
  );
}

export function WhatsappIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M3 21l1.65-4.13a8.5 8.5 0 1 1 3.22 3.22L3 21z" />
      <path d="M9.2 8.8c.2-.5.45-.5.65-.5h.5c.15 0 .4 0 .55.5.2.6.65 1.45.7 1.55.05.1.1.2 0 .35-.1.15-.15.25-.3.4-.15.15-.3.3-.1.55.2.3.85 1.35 1.95 1.85 1.15.55 1.45.45 1.7.35.25-.1.55-.5.7-.65.15-.2.35-.15.55-.05.25.1 1.35.65 1.6.8.25.15.4.2.45.35.05.15.05.85-.2 1.55-.25.7-1.35 1.3-1.85 1.3" />
    </Base>
  );
}

export const SOCIAL_LINKS = [
  { label: "WhatsApp", href: `https://wa.me/${profile.whatsapp}`, Icon: WhatsappIcon, external: true },
  { label: "Instagram", href: profile.instagram, Icon: InstagramIcon, external: true },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon, external: true },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail, external: false },
] as const;

export function SocialDock() {
  return (
    <nav
      aria-label="Contact Vishal"
      className="liquid-glass fixed bottom-6 right-4 z-40 hidden flex-col gap-1.5 rounded-full p-1.5 min-[1400px]:flex"
    >
      {SOCIAL_LINKS.map(({ label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          className="glass-btn flex h-9 w-9 items-center justify-center rounded-full text-paper/80 hover:text-accent"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </nav>
  );
}
