import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HERO_PHRASES, Lang, PROFILE_META, UI_COPY } from "../data/portfolioData";
import { RubiksCube3D } from "./RubiksCube3D";

interface HeroProps {
  lang: Lang;
  onOpenResumeModal: () => void;
}

export function Hero({ lang, onOpenResumeModal }: HeroProps) {
  const t = UI_COPY[lang].hero;
  const phrases = HERO_PHRASES[lang];
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setPhraseIdx(0);
    setCharIdx(0);
    setIsDeleting(false);
  }, [lang]);

  useEffect(() => {
    const current = phrases[phraseIdx];
    const delay = isDeleting
      ? 35
      : charIdx === current.length
        ? 1600
        : 65;

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIdx < current.length) {
        setCharIdx((c) => c + 1);
      } else if (!isDeleting && charIdx === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIdx((p) => (p + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIdx, isDeleting, phraseIdx, phrases]);

  const typed = phrases[phraseIdx].slice(0, charIdx);

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex items-center pt-28 pb-16"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-12">
          <div className="md:col-span-6 space-y-6">
            <div>
              <h1 className="font-serif text-6xl sm:text-7xl lg:text-[5.25rem] font-normal tracking-tight leading-[0.98] text-[#1A1A1A]">
                {PROFILE_META.name.split(" ")[0]}
                <br />
                {PROFILE_META.name.split(" ")[1]}
              </h1>
              <p className="mt-4 font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#555555]">
                {t.role}
              </p>
            </div>

            <div className="inline-flex w-full max-w-md items-center rounded-xl border border-[#E6E6E6] bg-white px-4 py-3 font-mono text-sm text-[#1A1A1A] shadow-[0_2px_10px_rgba(0,0,0,0.025)]">
              <span className="mr-2.5 text-emerald-600 font-semibold">&gt;</span>
              <span className="truncate">{typed}</span>
              <span className="terminal-cursor" />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#333333] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/30"
              >
                <span>{t.ctaResume}</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#E6E6E6] bg-white px-5 py-3 text-sm font-medium text-[#1A1A1A] transition hover:bg-[#F7F7F5]"
              >
                <span>{t.ctaProjects}</span>
                <ArrowRight className="h-4 w-4 text-[#555555]" />
              </a>
            </div>
          </div>

          <div className="md:col-span-6 flex justify-center">
            <RubiksCube3D />
          </div>
        </div>
      </div>
    </section>
  );
}
