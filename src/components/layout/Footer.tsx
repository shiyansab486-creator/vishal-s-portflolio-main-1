import { SOCIAL_LINKS } from "../social-icons";
import { profile } from "../../data/profile";

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p
            data-build="text"
            data-build-text={`${profile.name}.`}
            data-build-label="Wordmark"
            className="font-display text-4xl tracking-[0.08em] text-paper"
          >
            {profile.name}
            <span className="text-signal">.</span>
          </p>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-soft">
            {profile.title}
          </p>
          <p className="mt-3 text-xs text-muted">{profile.location}</p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:items-center" data-build-group data-build-label="Socials">
          {SOCIAL_LINKS.map(({ label, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="glass-btn group flex flex-col items-center gap-2 rounded-2xl px-3 py-3 text-paper/80 hover:text-accent sm:h-14 sm:w-14 sm:justify-center sm:rounded-full sm:p-0"
            >
              <Icon className="h-5 w-5" />
              <span className="text-[8px] font-semibold uppercase tracking-[0.1em] text-muted sm:sr-only">{label}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-[10px] font-semibold uppercase tracking-[0.22em] text-muted lg:px-8">
          <span>
            © {new Date().getFullYear()} {profile.firstName} — All rights reserved
          </span>
          <a href="#top" className="glass-btn rounded-full px-4 py-2 transition-colors hover:text-paper">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
