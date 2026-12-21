import { Cpu, Database, GraduationCap, Layers, Briefcase, Terminal, Compass } from "lucide-react";
import { Lang, UI_COPY } from "../data/portfolioData";

interface AboutProps {
  lang: Lang;
}

const BADGE_ICONS = [Terminal, Database, Cpu, Layers];
const CARD_ICONS = [GraduationCap, Briefcase, Compass];

export function About({ lang }: AboutProps) {
  const t = UI_COPY[lang].about;

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#666666]">
          {t.eyebrow}
        </p>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-tight text-[#1A1A1A]">
          {t.title}
        </h2>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-serif text-2xl sm:text-3xl leading-snug text-[#1A1A1A]">
              {t.taglineStart}{" "}
              <span className="italic text-emerald-600">{t.taglineAccent}</span>
            </p>

            <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#555555]">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {t.badges.map((badge, idx) => {
                const Icon = BADGE_ICONS[idx % BADGE_ICONS.length];
                return (
                  <div
                    key={badge}
                    className="editorial-card flex items-center gap-3 rounded-2xl px-4 py-3.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F5F2] text-[#1A1A1A]">
                      <Icon className="h-4 w-4 text-emerald-600" />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#1A1A1A]">
                      {badge}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {t.cards.map((card, idx) => {
              const Icon = CARD_ICONS[idx % CARD_ICONS.length];
              return (
                <div
                  key={card.label}
                  className="editorial-card flex items-start gap-4 rounded-2xl p-5 sm:p-6 transition hover:border-[#D4D4D0]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E6E6E6] bg-[#FAFAF8]">
                    <Icon className="h-5 w-5 text-[#1A1A1A]" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
                      {card.label}
                    </p>
                    <h3 className="mt-1 font-serif text-xl sm:text-2xl text-[#1A1A1A]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#555555]">
                      {card.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
