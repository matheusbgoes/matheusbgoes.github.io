import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lang, SKILL_GROUPS, UI_COPY } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

interface SkillsProps {
  lang: Lang;
}

export function Skills({ lang }: SkillsProps) {
  const t = UI_COPY[lang].skills;
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".skill-deck-card");
        const offsets = [
          { x: 60, y: 18, rot: -5 },
          { x: 0, y: 10, rot: -2 },
          { x: -60, y: 18, rot: 4 },
          { x: 35, y: -18, rot: -3 },
          { x: -35, y: -18, rot: 3 },
        ];

        cards.forEach((card, i) => {
          const init = offsets[i % offsets.length];
          gsap.fromTo(
            card,
            { x: init.x, y: init.y, rotation: init.rot, opacity: 0.75 },
            {
              x: 0,
              y: 0,
              rotation: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: gridRef.current,
                start: "top 82%",
                end: "top 32%",
                scrub: 0.7,
              },
            }
          );
        });
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="tech" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#666666]">
          {t.eyebrow}
        </p>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-tight text-[#1A1A1A]">
          {t.title}
        </h2>
        <p className="mt-2 text-sm text-[#555555]">{t.sub}</p>

        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5"
        >
          {SKILL_GROUPS.map((group, idx) => {
            const colSpan =
              idx < 3
                ? "lg:col-span-2"
                : idx === 3
                  ? "lg:col-span-3"
                  : "lg:col-span-3";
            return (
              <div
                key={group.titleEn}
                className={`skill-deck-card ${colSpan} editorial-card rounded-3xl p-6 transition hover:border-emerald-300`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#1A1A1A]">
                    {lang === "en" ? group.titleEn : group.titlePt}
                  </h3>
                  <span className="font-mono text-xs text-emerald-700">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#E6E6E6] bg-[#FAFAF8] px-3 py-1 font-mono text-xs text-[#1A1A1A]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-12 text-center font-serif italic text-xl text-[#666666]">
          {t.quote}
        </p>
      </div>
    </section>
  );
}
