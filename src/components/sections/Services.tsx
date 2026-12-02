import type { ComponentType } from "react";
import { Clapperboard, Film, Megaphone, Sparkles, Youtube } from "lucide-react";
import { services } from "../../data/services";

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  Clapperboard,
  Film,
  Megaphone,
  Youtube,
  Sparkles,
};

export default function Services() {
  return (
    <section id="services" className="border-b border-line py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Services</p>
            <h2
              data-build="text"
              data-build-text="VIDEO EDITING SERVICES."
              data-build-label="Heading"
              className="mt-5 font-display text-5xl leading-[0.9] tracking-[0.01em] text-paper md:text-7xl"
            >
              VIDEO EDITING
              <br />
              <span className="text-accent">SERVICES.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Post-production, motion graphics, VFX, and 3D storytelling tailored for creators,
            brands, and businesses.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-build-group data-build-label="Services">
          {services.map((s) => {
            const Icon = ICONS[s.icon] ?? Clapperboard;
            return (
              <article
                key={s.title}
                className="liquid-glass hover:liquid-border-red relative rounded-xl border-t-2 border-t-accent p-8 transition-all"
              >
                <Icon className="mb-2 h-8 w-8 text-accent" />
                <h3 className="mt-5 font-display text-2xl tracking-[0.03em] text-paper">
                  {s.title.toUpperCase()}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-muted">
                      <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
