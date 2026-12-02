import { ArrowDownRight, MapPin } from "lucide-react";
import { profile } from "../../data/profile";
import { WhatsappIcon } from "../social-icons";
import { LiquidButton } from "../ui/liquid-glass-button";
import { tools } from "../../data/services";

export default function Hero() {
  const statBlocks = [
    { n: "01", label: "Primary Focus", value: "VIDEO EDITING" },
    { n: String(tools.length).padStart(2, "0"), label: "Creative Tools", value: "PREMIERE · AE · MAYA" },
    { n: String(profile.disciplines.length).padStart(2, "0"), label: "Disciplines", value: "MOTION · VFX · 3D" },
  ];

  return (
    <section id="top" className="relative overflow-hidden border-b border-line/70">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.08),transparent_38%),linear-gradient(180deg,rgba(0,0,0,0.55),transparent_45%)]" />
      <div className="pointer-events-none absolute -left-28 top-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(200,200,210,0.14),transparent_65%)] blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,40,40,0.10),transparent_68%)] blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="relative min-h-[720px] lg:min-h-[780px]">
          {/* left editorial column */}
          <div className="relative z-20 max-w-sm pt-8 lg:absolute lg:left-0 lg:top-12 lg:max-w-[330px] xl:max-w-[410px]">
            <div data-build-group data-build-label="Intro Labels" data-build-intro className="flex flex-col gap-2">
              <p className="eyebrow !text-accent">{profile.title}</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-paper/75">
                Visual Storyteller
              </p>
            </div>

            <p
              data-build="text"
              data-build-text="Hello, I'm"
              data-build-label="Hello"
              data-build-intro
              className="mt-8 font-serif text-4xl italic leading-none text-paper/95"
            >
              Hello, I&apos;m
            </p>

            <h1
              data-build="text"
              data-build-text={`${profile.name}.`}
              data-build-label="Name"
              data-build-intro
              data-build-solo
              className="mt-2 font-display text-[clamp(4.5rem,10vw,8rem)] leading-[0.86] tracking-[0.01em] text-paper"
            >
              {profile.name}
              <span className="text-signal">.</span>
            </h1>

            <p
              data-build="text"
              data-build-text="VIDEO EDITOR & VISUAL STORYTELLER"
              data-build-label="Role"
              data-build-intro
              className="mt-4 font-display text-3xl leading-[0.95] tracking-[0.03em] text-accent md:text-4xl"
            >
              VIDEO EDITOR &amp;
              <br />
              VISUAL STORYTELLER
            </p>

            <p
              data-build="text"
              data-build-label="Intro"
              data-build-intro
              className="mt-5 max-w-sm text-sm leading-relaxed text-muted md:text-base"
            >
              {profile.intro}
            </p>

            <div data-build-group data-build-label="Actions" data-build-intro className="mt-10 flex flex-wrap items-center gap-4">
              <LiquidButton
                size="xl"
                onClick={() => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })}
              >
                View My Work <ArrowDownRight className="h-4 w-4" />
              </LiquidButton>
              <LiquidButton
                variant="outline"
                size="xl"
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsappIcon className="h-5 w-5" /> WhatsApp
              </LiquidButton>
            </div>

            <p className="mt-8 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent" /> {profile.location}
            </p>
          </div>

          {/* portrait centre over VISHAL'S PORTFOLIO backdrop */}
          <div className="relative z-10 mx-auto mt-14 w-full max-w-sm lg:absolute lg:left-1/2 lg:top-[4%] lg:mt-0 lg:max-w-[360px] lg:-translate-x-1/2 xl:max-w-[430px]">
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-[2%] z-0 flex -translate-x-1/2 flex-col items-center whitespace-nowrap text-center font-display leading-[0.8] tracking-[0.01em]"
            >
              <span
                data-build="text"
                data-build-text="VISHAL'S"
                data-build-label="Backdrop"
                data-build-intro
                className="backdrop-word-sm text-[clamp(2.4rem,10vw,5rem)] tracking-[0.18em]"
              >
                VISHAL&apos;S
              </span>
              <span
                data-build="text"
                data-build-text="PORTFOLIO"
                data-build-label="Backdrop"
                data-build-intro
                className="backdrop-word text-[clamp(6rem,27vw,17rem)]"
              >
                PORTFOLIO
              </span>
            </div>

            <div
              className="pointer-events-none absolute inset-x-[8%] bottom-[10%] top-[18%] z-0 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.16),rgba(120,120,128,0.10)_45%,transparent_70%)] blur-2xl"
              aria-hidden
            />

            <div
              data-build="image"
              data-build-label="Portrait"
              data-build-intro
              data-build-solo
              className="relative z-10"
            >
              <img
                src={profile.photo}
                alt="Vishal — video editor"
                className="portrait-cutout relative mx-auto aspect-[2/3] w-[86%] object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)]"
              />
              <div className="liquid-glass absolute bottom-5 left-1/2 flex w-max -translate-x-1/2 items-center gap-3 rounded-full px-4 py-2.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-paper/80">
                  Video Editor
                </span>
                <span className="h-1 w-1 rounded-full bg-signal" aria-hidden />
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-paper">
                  Visual Storyteller
                </span>
              </div>
            </div>
          </div>

          {/* right stat rail */}
          <div className="relative z-20 mt-12 lg:absolute lg:right-0 lg:top-[14%] lg:mt-0 lg:w-[220px] xl:w-[255px]">
            <div className="space-y-4" data-build-group data-build-label="Hero Stats" data-build-intro>
              {statBlocks.map((s) => (
                <div key={s.label} className="liquid-glass relative rounded-[22px] px-5 py-4">
                  <p className="font-display text-5xl leading-none text-accent">
                    {s.n}
                    <span className="text-paper/80">.</span>
                  </p>
                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
                    {s.label}
                  </p>
                  <p className="mt-1 text-sm font-medium uppercase tracking-[0.14em] text-paper/85">
                    {s.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
