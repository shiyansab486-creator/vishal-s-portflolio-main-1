import { approachSteps, tools } from "../../data/services";

export function Approach() {
  return (
    <section id="process" className="border-b border-line py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <p className="eyebrow">Workflow</p>
        <h2
          data-build="text"
          data-build-text="MY EDITING APPROACH."
          data-build-label="Process"
          className="mt-5 font-display text-5xl leading-[0.9] tracking-[0.01em] text-paper md:text-7xl"
        >
          MY EDITING
          <br />
          <span className="text-accent">APPROACH.</span>
        </h2>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-build-group data-build-label="Steps">
          {approachSteps.map((s) => (
            <div key={s.n} className="liquid-glass relative rounded-2xl p-7">
              <p className="font-display text-4xl text-accent">{s.n}</p>
              <h3 className="mt-4 font-display text-2xl tracking-[0.04em] text-paper">
                {s.title.toUpperCase()}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Tools() {
  return (
    <section id="tools" className="border-b border-line py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Toolkit</p>
            <h2
              data-build="text"
              data-build-text="SOFTWARE & TOOLS"
              data-build-label="Tools"
              className="mt-5 font-display text-4xl leading-[0.9] tracking-[0.01em] text-paper md:text-6xl"
            >
              SOFTWARE &amp; TOOLS
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Industry-standard software pipeline for editing, motion graphics, VFX, and 3D production.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" data-build-group data-build-label="Software">
          {tools.map((t) => (
            <div key={t.name} className="card flex flex-col items-start justify-between gap-6 p-4">
              <span className="text-2xl font-extrabold text-accent">{t.short}</span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
