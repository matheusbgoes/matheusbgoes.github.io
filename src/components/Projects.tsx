import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github } from "lucide-react";
import { Lang, PROJECTS, ProjectItem, UI_COPY } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

interface ProjectsProps {
  lang: Lang;
}

function ProjectPreview({ type }: { type: ProjectItem["previewType"] }) {
  if (type === "vantage") {
    return (
      <div className="h-full w-full rounded-2xl border border-neutral-800 bg-[#121316] p-5 text-white shadow-inner flex flex-col justify-between font-sans">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-xs text-neutral-300">
              vantage-erp-backend.onrender.com
            </span>
          </div>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
            CI PASSING
          </span>
        </div>

        <div className="my-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
          Vantage AI Alert — Predictive depletion horizon &lt; 7 days detected
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-neutral-900/90 p-3 border border-neutral-800">
            <p className="font-mono text-[10px] text-neutral-400">STOCK VALUE</p>
            <p className="mt-1 text-base font-semibold text-emerald-400">
              R$ 137.4k
            </p>
          </div>
          <div className="rounded-xl bg-neutral-900/90 p-3 border border-neutral-800">
            <p className="font-mono text-[10px] text-neutral-400">SKUs TRACKED</p>
            <p className="mt-1 text-base font-semibold text-white">63 un.</p>
          </div>
          <div className="rounded-xl bg-neutral-900/90 p-3 border border-neutral-800">
            <p className="font-mono text-[10px] text-neutral-400">CRITICAL</p>
            <p className="mt-1 text-base font-semibold text-rose-400">1 item</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-neutral-900/70 p-3 border border-neutral-800 font-mono text-[11px] text-neutral-300 flex items-center justify-between">
          <span>GET /api/products/3/predict</span>
          <span className="text-emerald-400">200 OK · 1 dia</span>
        </div>
      </div>
    );
  }

  if (type === "finai") {
    return (
      <div className="h-full w-full rounded-2xl border border-neutral-800 bg-[#121316] p-5 text-white shadow-inner flex flex-col justify-between font-sans">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <span className="font-mono text-xs text-neutral-300">
            finai-matheusgoes.streamlit.app
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
            GEMINI RAG ACTIVE
          </span>
        </div>

        <div className="my-4 space-y-3">
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-neutral-800 px-3.5 py-2.5 text-xs text-neutral-200">
            Qual a diferença entre Tesouro Selic e CDB com liquidez diária?
          </div>
          <div className="mr-auto max-w-[92%] rounded-2xl rounded-tl-sm border border-emerald-500/30 bg-emerald-950/40 px-3.5 py-3 text-xs leading-relaxed text-emerald-100">
            <span className="font-mono text-[10px] text-emerald-400 block mb-1">
              [RAG Context · base_conhecimento.txt]
            </span>
            O Tesouro Selic acompanha a taxa básica com lastro soberano; CDBs
            bancários rendem percentual do CDI com cobertura FGC até R$ 250 mil.
          </div>
        </div>

        <div className="rounded-xl bg-neutral-900/80 p-3 border border-neutral-800 font-mono text-[11px] text-neutral-400 flex items-center justify-between">
          <span>Guardrails: Session 0/20</span>
          <span className="text-emerald-400">GEMINI_API_KEY ✓</span>
        </div>
      </div>
    );
  }

  if (type === "aws") {
    return (
      <div className="h-full w-full rounded-2xl border border-neutral-800 bg-[#121316] p-5 text-white shadow-inner flex flex-col justify-between font-mono text-xs">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <span className="text-neutral-300">CloudWatch JSON Logs</span>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] text-emerald-300">
            UNITTEST CI PASS
          </span>
        </div>

        <pre className="my-3 overflow-hidden rounded-xl bg-black/50 p-3.5 text-[11px] leading-relaxed text-emerald-300 border border-neutral-800">
{`{
  "event": "ObjectCreated:Put",
  "bucket": "intake-uploads-prod",
  "key": "batch/report 2026.csv",
  "size_bytes": 48210,
  "status": 200,
  "asl_state": "DiscountedFlow"
}`}
        </pre>

        <div className="flex items-center justify-between rounded-xl bg-neutral-900/80 px-3.5 py-2.5 text-[11px] text-neutral-300 border border-neutral-800">
          <span>S3 ➔ Lambda ➔ Step Functions</span>
          <span className="text-amber-300">CREATE_COMPLETE</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full rounded-2xl border border-neutral-800 bg-[#121316] p-5 text-white shadow-inner flex flex-col justify-between font-sans">
      <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
        <span className="font-mono text-xs text-neutral-300">
          matheusbgoes.github.io/ProjectConcurso
        </span>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          PWA OFFLINE READY
        </span>
      </div>

      <div className="my-4 space-y-2.5">
        <div className="rounded-xl bg-neutral-900 p-3 border border-neutral-800 flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] text-neutral-400">DAILY GOAL</p>
            <p className="text-sm font-semibold text-white">50 Questions · Streak Active</p>
          </div>
          <span className="rounded-lg bg-emerald-500/20 px-2.5 py-1 font-mono text-xs text-emerald-300">
            sw.js v3
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-neutral-900/80 p-3 border border-neutral-800">
            <p className="font-mono text-[10px] text-neutral-400">STORAGE</p>
            <p className="mt-1 text-xs font-medium text-neutral-200">
              Isolated Profiles
            </p>
          </div>
          <div className="rounded-xl bg-neutral-900/80 p-3 border border-neutral-800">
            <p className="font-mono text-[10px] text-neutral-400">AI PIPELINE</p>
            <p className="mt-1 text-xs font-medium text-neutral-200">
              JSON Pack Import
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-neutral-900/80 px-3.5 py-2.5 font-mono text-[11px] text-neutral-300 border border-neutral-800 flex items-center justify-between">
        <span>Weekly Analytics (Mon–Sun)</span>
        <span className="text-emerald-400">GitHub Pages ✓</span>
      </div>
    </div>
  );
}

export function Projects({ lang }: ProjectsProps) {
  const t = UI_COPY[lang].projects;
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".project-stack-card");
        cards.forEach((card, i) => {
          if (i === cards.length - 1) return;
          gsap.to(card, {
            scale: 0.95 - (cards.length - 1 - i) * 0.015,
            opacity: 0.72,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 110px",
              end: "bottom 110px",
              scrub: true,
            },
          });
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={containerRef} className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#666666]">
          {t.eyebrow}
        </p>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-tight text-[#1A1A1A]">
          {t.title}
        </h2>
        <p className="mt-2 text-sm text-[#555555]">{t.sub}</p>

        <div className="mt-12 space-y-8">
          {PROJECTS.map((proj, idx) => {
            const rotateClass =
              idx % 2 === 0 ? "lg:-rotate-[0.6deg]" : "lg:rotate-[0.6deg]";
            return (
              <article
                key={proj.id}
                style={{ top: `${88 + idx * 14}px` }}
                className={`project-stack-card lg:sticky editorial-card rounded-3xl p-6 sm:p-8 transition hover:border-[#D4D4D0] ${rotateClass}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-[#F5F5F2] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                        {lang === "en" ? proj.categoryEn : proj.categoryPt}
                      </span>
                      <span className="font-mono text-xs text-[#666666]">
                        {proj.year}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl tracking-tight text-[#1A1A1A]">
                      {proj.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#555555]">
                      {lang === "en" ? proj.descriptionEn : proj.descriptionPt}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {proj.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="rounded-full border border-[#E6E6E6] bg-[#FAFAF8] px-3 py-1 font-mono text-[11px] text-[#1A1A1A]"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1A1A] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#333333]"
                        >
                          <span>
                            {lang === "en"
                              ? proj.liveLabelEn
                              : proj.liveLabelPt}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}

                      <a
                        href={proj.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E6E6] bg-white px-5 py-2.5 text-xs font-medium text-[#1A1A1A] transition hover:bg-[#F7F7F5]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>{t.viewCode}</span>
                      </a>

                      {proj.secondaryCodeUrl && (
                        <a
                          href={proj.secondaryCodeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E6E6] bg-[#FAFAF8] px-4 py-2.5 text-xs font-medium text-[#555555] transition hover:text-[#1A1A1A]"
                        >
                          <span>{proj.secondaryLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-6 h-full min-h-[260px]">
                    <ProjectPreview type={proj.previewType} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-14 text-center font-serif italic text-xl text-[#666666]">
          {t.quote}
        </p>
      </div>
    </section>
  );
}
