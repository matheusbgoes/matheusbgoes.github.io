import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lang, MILESTONES, UI_COPY } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

interface MilestonesProps {
  lang: Lang;
}

export function Milestones({ lang }: MilestonesProps) {
  const t = UI_COPY[lang].milestones;
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = pathRef.current;
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.8,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>(".milestone-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.2, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="milestones" ref={sectionRef} className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#666666]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-tight text-[#1A1A1A]">
              {t.title}
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#666666]">
            {t.hint} ↓
          </p>
        </div>

        <div className="relative mt-14">
          {/* Emerald SVG winding path behind cards on desktop */}
          <svg
            viewBox="0 0 800 920"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            aria-hidden="true"
          >
            <path
              ref={pathRef}
              d="M 400 20 C 660 80, 700 220, 400 280 C 120 340, 110 470, 400 540 C 680 610, 660 750, 400 840 L 400 905"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.65"
            />
          </svg>

          <div className="relative space-y-8">
            {MILESTONES.map((item, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <div
                  key={item.badge}
                  className={`milestone-card flex ${
                    isRight ? "lg:justify-end" : "lg:justify-start"
                  }`}
                >
                  <article
                    className={`editorial-card w-full lg:w-[54%] rounded-2xl p-6 transition hover:border-emerald-300 ${item.tilt} hover:rotate-0`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-serif text-2xl sm:text-3xl text-[#1A1A1A]">
                        {item.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-semibold text-[#1A1A1A]">
                      {lang === "en" ? item.titleEn : item.titlePt}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                      {lang === "en" ? item.summaryEn : item.summaryPt}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <p className="font-serif italic text-3xl text-emerald-600">
              {t.endTitle}
            </p>
            <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#666666]">
              {t.endSub}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
