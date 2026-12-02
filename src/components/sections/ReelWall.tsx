import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Volume2, VolumeX, X } from "lucide-react";
import { reels, type Reel } from "../../data/reels";

gsap.registerPlugin(ScrollTrigger);

/* =====================================================================
   VISUAL STORIES IN MOTION — pinned horizontal reel wall.
   Vertical 9:16 clips ride a track that slides as you scroll.
   The centered visible reel plays in a muted loop to avoid competing
   for bandwidth and decoder resources.
   ===================================================================== */

function playVideo(video: HTMLVideoElement, fileName: string) {
  void video.play().catch((error: unknown) => {
    console.error(`Unable to autoplay ${fileName}`, error);
  });
}

function ReelCard({
  item,
  isActive,
  onOpen,
}: {
  item: Reel;
  isActive: boolean;
  onOpen: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || missing) return;
    vid.muted = true;
    vid.defaultMuted = true;

    const syncPlayback = () => {
      if (!isActive || document.hidden) {
        vid.pause();
        return;
      }

      if (vid.paused) playVideo(vid, item.fileName);
    };

    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      document.removeEventListener("visibilitychange", syncPlayback);
      vid.pause();
    };
  }, [isActive, missing, item.fileName]);

  return (
    <article
      className="reel-card relative w-[clamp(13.5rem,64vw,17rem)] shrink-0 will-change-transform md:w-[clamp(13rem,23vh,16rem)] lg:w-[clamp(15rem,25vh,18rem)]"
      data-reel-card
      data-reel-id={item.id}
    >
      <button
        type="button"
        onClick={() => !missing && onOpen()}
        className="reel-frame group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-[26px] text-left"
        aria-label={missing ? `${item.fileName} missing` : `Open ${item.title} with sound`}
      >
        <span className="reel-media block h-full w-full">
          <video
            ref={videoRef}
            src={item.src}
            poster={item.thumb}
            loop
            muted
            playsInline
            disablePictureInPicture
            preload={isActive ? "auto" : "none"}
            className={`h-full w-full object-cover transition-opacity duration-500 ${
              missing ? "opacity-0" : "opacity-100"
            }`}
            onCanPlay={(e) => {
              const v = e.currentTarget;
              if (isActive && !document.hidden && v.paused) {
                playVideo(v, item.fileName);
              }
            }}
            onPause={(e) => {
              const v = e.currentTarget;
              if (isActive && !document.hidden && !missing) {
                playVideo(v, item.fileName);
              }
            }}
            onError={(e) => {
              console.error(`Video failed to load ${item.fileName}`, e.currentTarget.error);
              setMissing(true);
            }}
          />

          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.14),transparent_32%,rgba(0,0,0,0.82)_100%)]" />
        </span>

        {missing && (
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-surface p-5 text-center">
            <span className="font-display text-5xl text-paper/15">{item.index}</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-accent">
              Video unavailable
            </span>
          </span>
        )}

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/45 px-2.5 py-1 text-[9px] font-bold tracking-[0.2em] text-paper/85 backdrop-blur-md">
          {item.index}
        </span>

        <span className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-col gap-0.5">
          <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-accent">
            {item.category}
          </span>
          <span className="font-display text-xl tracking-wide text-paper">{item.title}</span>
        </span>
      </button>
    </article>
  );
}

export default function ReelWall() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState<Reel | null>(null);
  const [activeReelId, setActiveReelId] = useState<string | null>(null);
  const [modalShape, setModalShape] = useState<"portrait" | "square" | "landscape">("portrait");
  const [muted, setMuted] = useState(false);
  const [cleared, setCleared] = useState(false);

  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches
  );
  const reduced =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    let frame = 0;
    const selectActiveReel = () => {
      frame = 0;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      let closestId: string | null = null;
      let closestDistance = Infinity;

      section.querySelectorAll<HTMLElement>("[data-reel-card]").forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const visibleWidth = Math.max(0, Math.min(rect.right, window.innerWidth) - Math.max(rect.left, 0));
        const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
        const visibleRatio = (visibleWidth * visibleHeight) / (rect.width * rect.height);
        if (visibleRatio < 0.15) return;

        const distance = Math.hypot(
          centerX - (rect.left + rect.width / 2),
          centerY - (rect.top + rect.height / 2)
        );
        if (distance < closestDistance) {
          closestId = card.dataset.reelId ?? null;
          closestDistance = distance;
        }
      });

      setActiveReelId((current) => (current === closestId ? current : closestId));
    };
    const scheduleSelection = () => {
      if (!frame) frame = requestAnimationFrame(selectActiveReel);
    };

    window.addEventListener("scroll", scheduleSelection, { passive: true });
    window.addEventListener("resize", scheduleSelection);
    track.addEventListener("scroll", scheduleSelection, { passive: true });
    scheduleSelection();

    return () => {
      window.removeEventListener("scroll", scheduleSelection);
      window.removeEventListener("resize", scheduleSelection);
      track.removeEventListener("scroll", scheduleSelection);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [isMobile]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const nodes = Array.from(section.querySelectorAll<HTMLElement>("[data-reel-type]"));
    if (!nodes.length) return;
    const typed = new Set<HTMLElement>();
    let settled = false;

    const clear = () => {
      if (settled) return;
      settled = true;
      setCleared(true);
    };

    const onTyped = (event: Event) => {
      const el = (event as CustomEvent<{ element?: HTMLElement }>).detail?.element;
      if (!el || !el.hasAttribute("data-reel-type")) return;
      typed.add(el);
      if (typed.size >= nodes.length) clear();
    };

    window.addEventListener("swarm:task-complete", onTyped);

    let timer = 0;
    const guard = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !timer) {
            timer = window.setTimeout(clear, 4500);
            guard.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    guard.observe(section);

    return () => {
      window.removeEventListener("swarm:task-complete", onTyped);
      guard.disconnect();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const change = () => setIsMobile(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);

  useLayoutEffect(() => {
    if (reduced || isMobile || !sectionRef.current || !trackRef.current) return;

    const observers: IntersectionObserver[] = [];
    let sectionEl: HTMLElement | null = null;
    const handlers: {
      down?: (e: PointerEvent) => void;
      move?: (e: PointerEvent) => void;
      up?: () => void;
      clickGuard?: (e: MouseEvent) => void;
    } = {};

    const ctx = gsap.context(() => {
      const section = sectionRef.current!;
      sectionEl = section;
      const track = trackRef.current!;
      const cards = gsap.utils.toArray<HTMLElement>("[data-reel-card]", section);
      if (!cards.length) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const focus = () => {
        const mid = window.innerWidth / 2;
        const range = window.innerWidth * 0.38;
        cards.forEach((card) => {
          const r = card.getBoundingClientRect();
          const d = Math.abs(mid - (r.left + r.width / 2));
          const t = gsap.utils.clamp(0, 1, 1 - d / range);
          gsap.set(card, {
            scale: 0.78 + 0.56 * t,
            opacity: 0.34 + 0.66 * t,
            y: 0,
            zIndex: Math.round(t * 100),
          });
        });
      };

      gsap.set(cards, { scale: 0.7, opacity: 0.34, transformOrigin: "center center" });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.6,
        invalidateOnRefresh: true,
        animation: gsap.fromTo(track, { x: 0 }, { x: () => -distance(), ease: "none" }),
        onUpdate: focus,
        onRefresh: focus,
      });

      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        }
      );

      requestAnimationFrame(focus);

      let dragging = false;
      let didDrag = false;
      let startX = 0;
      let startScroll = 0;
      handlers.down = (e: PointerEvent) => {
        if (e.button !== 0 || (e.target as HTMLElement).closest("[role='dialog']")) return;
        dragging = true;
        didDrag = false;
        startX = e.clientX;
        startScroll = window.scrollY;
        section.classList.add("is-dragging");
      };
      handlers.move = (e: PointerEvent) => {
        if (!dragging) return;
        if (Math.abs(e.clientX - startX) > 6) didDrag = true;
        window.scrollTo({ top: startScroll + (startX - e.clientX) * 1.5 });
      };
      handlers.up = () => {
        dragging = false;
        section.classList.remove("is-dragging");
        window.setTimeout(() => (didDrag = false), 0);
      };
      handlers.clickGuard = (e: MouseEvent) => {
        if (!didDrag) return;
        e.preventDefault();
        e.stopPropagation();
      };

      section.addEventListener("pointerdown", handlers.down);
      section.addEventListener("click", handlers.clickGuard, true);
      window.addEventListener("pointermove", handlers.move);
      window.addEventListener("pointerup", handlers.up);
      window.addEventListener("pointercancel", handlers.up);

      cards.forEach((card, i) => {
        const media = card.querySelector<HTMLElement>(".reel-media");
        if (!media) return;
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                gsap.fromTo(
                  media,
                  { clipPath: "inset(0 0 100% 0)" },
                  {
                    clipPath: "inset(0 0 0% 0)",
                    duration: 0.55,
                    ease: "power2.inOut",
                    delay: i * 0.05,
                    onComplete: () => {
                      if (i === 0) window.dispatchEvent(new Event("reel:first-built"));
                    },
                  }
                );
                io.disconnect();
              }
            });
          },
          { threshold: 0.25 }
        );
        io.observe(card);
        observers.push(io);
      });
    }, sectionRef);

    return () => {
      observers.forEach((o) => o.disconnect());
      if (sectionEl && handlers.down) sectionEl.removeEventListener("pointerdown", handlers.down);
      if (sectionEl && handlers.clickGuard)
        sectionEl.removeEventListener("click", handlers.clickGuard, true);
      if (handlers.move) window.removeEventListener("pointermove", handlers.move);
      if (handlers.up) {
        window.removeEventListener("pointerup", handlers.up);
        window.removeEventListener("pointercancel", handlers.up);
      }
      ctx.revert();
    };
  }, [isMobile, reduced]);

  useEffect(() => {
    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
    window.addEventListener("portfolio:entered", refresh);
    window.addEventListener("load", refresh);
    window.addEventListener("resize", refresh);
    document.fonts?.ready?.then?.(refresh);
    const timers = [400, 1200, 2400].map((ms) => window.setTimeout(refresh, ms));
    return () => {
      window.removeEventListener("portfolio:entered", refresh);
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", refresh);
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    const vid = modalVideoRef.current;
    if (vid) {
      vid.play().catch(() => {
        vid.muted = true;
        setMuted(true);
        vid.play().catch(() => undefined);
      });
    }

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className={`reel-section relative z-20 overflow-hidden border-b border-line md:h-screen ${
        cleared ? "reels-cleared" : ""
      }`}
    >
      <div className="reel-head pointer-events-none relative z-20 px-5 pb-4 pt-10 md:absolute md:inset-x-0 md:top-0 md:px-10 md:pb-0 md:pt-6">
        <p data-build="text" data-build-label="Work" data-reel-type data-build-eager className="eyebrow">
          Work · Reels &amp; Projects
        </p>
        <div className="mt-4 flex flex-col gap-4">
          <div>
            <h2
              data-build="text"
              data-build-text="VISUAL STORIES IN MOTION."
              data-build-label="Visual Stories"
              data-reel-type
              data-build-eager
              className="font-display text-5xl leading-[0.92] tracking-[0.01em] text-paper md:text-7xl"
            >
              VISUAL STORIES
              <br />
              <span className="text-accent">IN MOTION.</span>
            </h2>
            <p
              data-build="text"
              data-build-label="Reel Instructions"
              data-reel-type
              data-build-eager
              className="mt-3 max-w-xl text-sm leading-relaxed text-muted"
            >
              Scroll or drag to move the wall. Click any reel to watch in full view with sound.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="glass-btn rounded-full px-4 py-2.5">
              <p
                data-build="text"
                data-build-label="Reel Count"
                data-reel-type
                data-build-eager
                className="text-[10px] uppercase tracking-[0.24em] text-muted"
              >
                <span className="text-accent">{reels.length} videos</span> · drag ↔ · click for sound
              </p>
            </div>
            <p
              data-build="text"
              data-build-label="Drag Instruction"
              data-reel-type
              data-build-eager
              className="text-[9px] uppercase tracking-[0.3em] text-muted/80"
            >
              Drag or scroll to move the wall
            </p>
          </div>
        </div>
      </div>

      <div className="reel-band md:absolute md:inset-x-0 md:bottom-[40px] md:top-[290px] md:flex md:items-center">
        <div
          ref={trackRef}
          className={`reel-track flex items-center gap-5 py-10 md:shrink-0 md:gap-9 md:py-0 ${
            isMobile
              ? "no-scrollbar snap-x snap-mandatory overflow-x-auto px-5"
              : "px-[calc(50vw-8.5rem)]"
          }`}
        >
          {reels.map((item) => (
            <div key={item.id} className={isMobile ? "snap-center" : undefined}>
              <ReelCard
                item={item}
                isActive={activeReelId === item.id && !open}
                onOpen={() => {
                  setModalShape("portrait");
                  setMuted(false);
                  setOpen(item);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="reel-foot pointer-events-none absolute bottom-6 left-0 right-0 z-10 hidden px-10 md:block">
        <div className="h-[2px] w-full bg-line">
          <div ref={barRef} className="h-[2px] origin-left scale-x-0 bg-signal" />
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center bg-ink/96 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
        >
          <div
            className={`relative flex h-full max-h-[88vh] w-full flex-col ${
              modalShape === "landscape"
                ? "max-w-[min(94vw,68rem)]"
                : modalShape === "square"
                  ? "max-w-[min(94vw,36rem)]"
                  : "max-w-[min(94vw,26rem)]"
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.26em] text-accent">{open.category}</p>
                <p className="font-display text-2xl tracking-wide text-paper">{open.title}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Unmute" : "Mute"}
                  className="glass-btn inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-paper/80 hover:text-accent"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  aria-label="Close"
                  className="glass-btn inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-paper/80 hover:text-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="relative flex min-h-0 flex-1 overflow-hidden rounded-[26px] border border-line bg-ink">
              <video
                ref={modalVideoRef}
                key={open.id}
                src={open.src}
                poster={open.thumb}
                className="h-full w-full object-contain"
                autoPlay
                loop
                playsInline
                disablePictureInPicture
                preload="auto"
                muted={muted}
                onLoadedMetadata={(e) => {
                  const v = e.currentTarget;
                  if (!v.videoWidth || !v.videoHeight) return;
                  const ratio = v.videoWidth / v.videoHeight;
                  setModalShape(ratio > 1.2 ? "landscape" : ratio >= 0.85 ? "square" : "portrait");
                }}
                onPause={(e) => {
                  if (!document.hidden) e.currentTarget.play().catch(() => undefined);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
