import { profile } from "../../data/profile";

const FOCUS_AREAS = [
  "Visual Storytelling",
  "Video Production",
  "Digital Content Creation",
  "Motion Graphics",
  "Visual Effects",
  "3D Modelling",
];

export default function About() {
  return (
    <section id="about" className="border-b border-line py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col">
          <p className="eyebrow">About Me</p>
          <h2
            data-build="text"
            data-build-text="THE EDITOR BEHIND THE TIMELINE."
            data-build-label="About"
            className="mt-5 font-display text-5xl leading-[0.9] tracking-[0.01em] text-paper md:text-7xl"
          >
            THE EDITOR BEHIND
            <br />
            <span className="text-accent">THE TIMELINE.</span>
          </h2>

          <div
            data-build="image"
            data-build-label="Creator Avatar"
            className="relative mt-6 flex min-h-[280px] flex-1 items-end justify-center lg:min-h-[360px]"
          >
            <div
              className="pointer-events-none absolute inset-x-[14%] bottom-4 top-[10%] -z-10 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.12),rgba(215,25,32,0.08)_46%,transparent_72%)] blur-2xl"
              aria-hidden
            />
            <img
              src="/assets/about-avatar-cutout.png"
              alt={`${profile.firstName} — 3D creator avatar with laptop`}
              loading="lazy"
              decoding="async"
              className="h-full max-h-[400px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)] lg:max-h-[470px]"
            />
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-base leading-relaxed text-muted">{profile.about}</p>
          <p className="text-base leading-relaxed text-muted">{profile.positioning}</p>

          <div className="liquid-glass relative overflow-hidden rounded-2xl" data-build-group data-build-label="Details">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">Base</span>
              <span className="text-sm font-medium text-paper">{profile.location}</span>
            </div>
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">Experience</span>
              <span className="text-sm font-medium text-paper">Expert Video Editor</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-muted">Email</span>
              <a
                href={`mailto:${profile.email}`}
                className="text-sm font-medium text-paper transition-colors hover:text-accent"
              >
                {profile.email}
              </a>
            </div>
          </div>

          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-accent">
              Areas of specialization
            </p>
            <div className="flex flex-wrap gap-2" data-build-group data-build-label="Focus">
              {FOCUS_AREAS.map((f) => (
                <span
                  key={f}
                  className="glass-btn rounded-full px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-paper/75"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
