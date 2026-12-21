import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Code2,
  GitCommitHorizontal,
  GitFork,
  Star,
  TerminalSquare,
} from "lucide-react";
import {
  Lang,
  LEETCODE_CONFIG,
  PROFILE_META,
  UI_COPY,
} from "../data/portfolioData";

interface MetricsSectionProps {
  lang: Lang;
}

interface GithubSnapshot {
  publicRepos: number;
  followers: number;
  totalStars: number;
  recentCommits: number;
  recentEvents: Array<{ repo: string; type: string; date: string }>;
}

const PINNED_CARDS = [
  {
    name: "vantage-erp",
    descEn:
      "Full-stack inventory platform (Java 21, Spring Boot, React) with AI stockout prediction, Docker & CI.",
    descPt:
      "Plataforma Full Stack (Java 21, Spring Boot, React) com IA preditiva de ruptura, Docker e CI.",
    lang: "Java / React",
    langColor: "#b07219",
    url: "https://github.com/matheusbgoes/vantage-erp",
  },
  {
    name: "FinAI-Agente-de-Inteligencia-Financeira",
    descEn:
      "Conversational financial assistant with local RAG, Google Gemini API, guardrails & Streamlit deploy.",
    descPt:
      "Assistente financeiro conversacional com RAG local, Google Gemini API, guardrails e Streamlit.",
    lang: "Python",
    langColor: "#3572A5",
    url: "https://github.com/matheusbgoes/FinAI-Agente-de-Inteligencia-Financeira",
  },
  {
    name: "aws-lambda-s3-automation",
    descEn:
      "Event-driven Python automation connecting Amazon S3 triggers to AWS Lambda, CloudWatch JSON & unittest CI.",
    descPt:
      "Automação serverless em Python conectando Amazon S3 ao AWS Lambda, logs JSON CloudWatch e CI.",
    lang: "Python",
    langColor: "#3572A5",
    url: "https://github.com/matheusbgoes/aws-lambda-s3-automation",
  },
  {
    name: "meu-workflow-aws-step-functions",
    descEn:
      "Serverless conditional workflow orchestration using AWS Step Functions (ASL) and S3 CloudFormation IaC.",
    descPt:
      "Orquestração condicional com AWS Step Functions (ASL) e bucket S3 via CloudFormation (IaC).",
    lang: "ASL / YAML",
    langColor: "#FF9900",
    url: "https://github.com/matheusbgoes/meu-workflow-aws-step-functions",
  },
  {
    name: "ProjectConcurso",
    descEn:
      "Offline-first Adaptive Study & Exam PWA with Service Worker caching and AI-assisted JSON bank import.",
    descPt:
      "PWA offline-first de estudos e simulados com Service Worker e importação JSON assistida por IA.",
    lang: "HTML / JS",
    langColor: "#e34c26",
    url: "https://github.com/matheusbgoes/ProjectConcurso",
  },
];

const FALLBACK_RECENT_EVENTS = [
  {
    repo: "matheusbgoes/FinAI-Agente-de-Inteligencia-Financeira",
    type: "Playwright Keep-Alive CI",
    date: "2026-12-21",
  },
  {
    repo: "matheusbgoes/vantage-erp",
    type: "Render Keep-Alive CI",
    date: "2026-12-21",
  },
  {
    repo: "matheusbgoes/ProjectConcurso",
    type: "English Docs & MIT License",
    date: "2026-12-21",
  },
  {
    repo: "matheusbgoes/aws-lambda-s3-automation",
    type: "Unittest CI & EN README",
    date: "2026-12-21",
  },
];

export function MetricsSection({ lang }: MetricsSectionProps) {
  const t = UI_COPY[lang].metrics;
  const [tab, setTab] = useState<"github" | "impact" | "leetcode">("github");
  const [gh, setGh] = useState<GithubSnapshot>({
    publicRepos: 12,
    followers: 1,
    totalStars: 0,
    recentCommits: 24,
    recentEvents: FALLBACK_RECENT_EVENTS,
  });

  useEffect(() => {
    let active = true;
    async function loadGithub() {
      try {
        const [uRes, rRes, eRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE_META.githubUsername}`),
          fetch(
            `https://api.github.com/users/${PROFILE_META.githubUsername}/repos?per_page=100`
          ),
          fetch(
            `https://api.github.com/users/${PROFILE_META.githubUsername}/events/public?per_page=30`
          ),
        ]);
        if (!uRes.ok || !rRes.ok) return;
        const user = await uRes.json();
        const repos = (await rRes.json()) as Array<{ stargazers_count?: number }>;
        let recentEvents = FALLBACK_RECENT_EVENTS;
        let commitCount = 24;

        if (eRes.ok) {
          const evs = (await eRes.json()) as Array<{
            type?: string;
            repo?: { name?: string };
            created_at?: string;
            payload?: { size?: number; commits?: unknown[] };
          }>;
          const mapped = evs
            .filter((e) => e.repo?.name)
            .slice(0, 4)
            .map((e) => ({
              repo: e.repo?.name ?? "",
              type: (e.type ?? "PushEvent").replace("Event", ""),
              date: (e.created_at ?? "").slice(0, 10),
            }));
          if (mapped.length > 0) {
            recentEvents = mapped;
          }
          const sum = evs.reduce((acc, e) => {
            if (e.type === "PushEvent") {
              return acc + (e.payload?.size ?? e.payload?.commits?.length ?? 1);
            }
            return acc;
          }, 0);
          if (sum > 0) commitCount = sum;
        }

        if (!active) return;
        const stars = repos.reduce(
          (sum, r) => sum + (r.stargazers_count ?? 0),
          0
        );
        setGh({
          publicRepos: user.public_repos ?? 12,
          followers: user.followers ?? 1,
          totalStars: stars,
          recentCommits: commitCount,
          recentEvents,
        });
      } catch {
        // Keep verified fallback snapshot if rate-limited or offline
      }
    }
    loadGithub();
    return () => {
      active = false;
    };
  }, []);

  const headingMeta =
    tab === "github"
      ? { eyebrow: t.eyebrowGithub, title: t.titleGithub, sub: t.subGithub }
      : tab === "impact"
        ? { eyebrow: t.eyebrowImpact, title: t.titleImpact, sub: t.subImpact }
        : {
            eyebrow: t.eyebrowLeetcode,
            title: t.titleLeetcode,
            sub: t.subLeetcode,
          };

  return (
    <section id="impact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#666666]">
              {headingMeta.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-tight text-[#1A1A1A]">
              {headingMeta.title}
            </h2>
            <p className="mt-2 text-sm text-[#555555]">{headingMeta.sub}</p>
          </div>

          <div
            role="tablist"
            aria-label="Engineering metrics tabs"
            className="inline-flex flex-wrap self-start rounded-full border border-[#E6E6E6] bg-white p-1 shadow-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "github"}
              onClick={() => setTab("github")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
                tab === "github"
                  ? "bg-[#1A1A1A] text-white"
                  : "text-[#555555] hover:text-[#1A1A1A]"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>{t.tabGithub}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "impact"}
              onClick={() => setTab("impact")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
                tab === "impact"
                  ? "bg-[#1A1A1A] text-white"
                  : "text-[#555555] hover:text-[#1A1A1A]"
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>{t.tabImpact}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "leetcode"}
              onClick={() => setTab("leetcode")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
                tab === "leetcode"
                  ? "bg-[#1A1A1A] text-white"
                  : "text-[#555555] hover:text-[#1A1A1A]"
              }`}
            >
              <TerminalSquare className="h-3.5 w-3.5" />
              <span>{t.tabLeetcode}</span>
            </button>
          </div>
        </div>

        {tab === "github" && (
          <div className="mt-10 space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="editorial-card rounded-2xl p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                  {t.statsLabels.repos}
                </p>
                <p className="mt-2 font-serif text-4xl text-[#1A1A1A]">
                  {gh.publicRepos}
                </p>
              </div>
              <div className="editorial-card rounded-2xl p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                  {t.statsLabels.pinned}
                </p>
                <p className="mt-2 font-serif text-4xl text-[#1A1A1A]">5</p>
              </div>
              <div className="editorial-card rounded-2xl p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                  {t.statsLabels.demos}
                </p>
                <p className="mt-2 font-serif text-4xl text-emerald-600">3</p>
              </div>
              <div className="editorial-card rounded-2xl p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                  {t.statsLabels.ci}
                </p>
                <p className="mt-2 font-serif text-4xl text-[#1A1A1A]">4</p>
              </div>
            </div>

            <div className="editorial-card rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-[#1A1A1A]">
                    {t.heatmapTitle}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-emerald-700">
                    {gh.recentCommits}+{" "}
                    {lang === "en"
                      ? "recent public pushes ·"
                      : "pushes públicos recentes ·"}{" "}
                    {gh.followers}{" "}
                    {lang === "en" ? "followers ·" : "seguidores ·"}{" "}
                    {gh.totalStars} stars ·{" "}
                    {lang === "en"
                      ? "20+ verified AI & Cloud certs"
                      : "20+ certificações IA & Cloud"}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTab("impact")}
                    className="rounded-full border border-[#E6E6E6] bg-[#FAFAF8] px-3.5 py-1.5 text-xs font-medium text-[#1A1A1A] transition hover:bg-[#F0F0ED]"
                  >
                    {t.switchToImpact}
                  </button>
                  <a
                    href={PROFILE_META.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#1A1A1A] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#333333]"
                  >
                    <span>{t.viewGithub}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {gh.recentEvents.map((ev, i) => (
                  <div
                    key={`${ev.repo}-${i}`}
                    className="rounded-2xl border border-[#E6E6E6] bg-[#FAFAF8] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#666666]">
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <GitCommitHorizontal className="h-3.5 w-3.5" />
                        {ev.type}
                      </span>
                      <span>{ev.date}</span>
                    </div>
                    <p className="mt-1.5 truncate font-mono text-xs text-[#1A1A1A]">
                      {ev.repo.replace(`${PROFILE_META.githubUsername}/`, "")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-[#666666]">
                {t.pinnedHeading}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {PINNED_CARDS.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-card group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-emerald-300"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-xs font-semibold text-[#1A1A1A] group-hover:text-emerald-700">
                          {repo.name}
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#666666] group-hover:text-[#1A1A1A]" />
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#555555]">
                        {lang === "en" ? repo.descEn : repo.descPt}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-4 text-[11px] font-mono text-[#666666]">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: repo.langColor }}
                        />
                        {repo.lang}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" /> MIT / Open
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" /> main
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <p className="pt-2 text-center font-serif italic text-xl text-[#666666]">
              {t.quoteGithub}
            </p>
          </div>
        )}

        {tab === "impact" && (
          <div className="mt-10 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <article className="editorial-card rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    JUL 2026 – {lang === "en" ? "PRESENT" : "ATUAL"}
                  </span>
                  <span className="font-mono text-xs text-[#666666]">
                    Recife, PE · GTIC
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-3xl text-[#1A1A1A]">
                  Hemobrás — {lang === "en" ? "IT Internship" : "Estágio em TI"}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#555555]">
                  {lang === "en"
                    ? "Backend & Data Engineering on Production Corporate Systems"
                    : "Desenvolvimento Backend & Engenharia de Dados em Produção"}
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#555555]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      {lang === "en"
                        ? "Collaborate on modernizing a 56-table ACID legacy Java/Servlets system into Node.js, TypeScript, Express, Sequelize, MySQL 8 & Next.js."
                        : "Apoio e evolução na modernização de legado Java/Servlets (56 tabelas ACID) para Node.js, TypeScript, Express, Sequelize, MySQL 8 e Next.js."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      {lang === "en"
                        ? "Built layered APIs across 10 entities, xlsx ingestion with deduplication, JWT/RBAC, rotating SHA-256 refresh tokens, XSS sanitization & daily node-cron aggregations for 23 units."
                        : "APIs em 10 entidades, ingestão xlsx com deduplicação, JWT/RBAC, rotação SHA-256 em cookies httpOnly, proteção XSS e jobs node-cron para 23 unidades."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      {lang === "en"
                        ? "Executed 60+ automated API/E2E verifications and supported production rollout via Docker Compose & Nginx (TLS)."
                        : "60+ verificações automatizadas de API/E2E e suporte a deploy em produção com Docker Compose e Nginx (TLS)."}
                    </span>
                  </li>
                </ul>
              </article>

              <article className="editorial-card rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#F5F5F2] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                    2016 – 2025 · 9 {lang === "en" ? "YEARS" : "ANOS"}
                  </span>
                  <span className="font-mono text-xs text-[#666666]">
                    Top Light · Salvador, BA
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-3xl text-[#1A1A1A]">
                  {lang === "en"
                    ? "Sales Manager → Automation"
                    : "Gerente de Vendas → Automação"}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#555555]">
                  {lang === "en"
                    ? "Commercial Leadership & Organic Transition to Python / SQL"
                    : "Liderança Comercial & Transição Orgânica para Python / SQL"}
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#555555]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      {lang === "en"
                        ? "Started coding to eliminate manual work: Python (Pandas) scripts automating 50,000+ monthly rows and cutting report generation time by 65%."
                        : "Início na programação eliminando gargalos: scripts Python (Pandas) processando +50 mil registros/mês com redução de 65% no tempo de geração."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      {lang === "en"
                        ? "Wrote analytical MySQL queries supporting B2B credit evaluation, raising healthy credit approvals by 18%."
                        : "Consultas analíticas em MySQL apoiando análise de risco PJ, elevando em 18% as aprovações saudáveis de crédito."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      {lang === "en"
                        ? "Built REST API reconciliations between order entry and billing (-40% manual errors) alongside Power BI KPI dashboards."
                        : "Integrações via API REST entre pedidos e faturamento (-40% falhas manuais) e painéis de KPIs no Power BI."}
                    </span>
                  </li>
                </ul>
              </article>
            </div>

            <div className="editorial-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    {lang === "en"
                      ? "APPLIED CERTIFICATIONS (2026)"
                      : "CERTIFICAÇÕES APLICADAS (2026)"}
                  </p>
                  <p className="text-sm text-[#1A1A1A]">
                    Anthropic (18 courses: Claude API, MCP, Bedrock, Vertex AI) ·
                    Google AI Professional Certificate · AWS Cloud & Accenture
                    Data
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTab("github")}
                className="rounded-full border border-[#E6E6E6] bg-[#FAFAF8] px-4 py-2 text-xs font-medium text-[#1A1A1A] transition hover:bg-[#F0F0ED]"
              >
                {t.switchToGithub}
              </button>
            </div>

            <p className="text-center font-serif italic text-xl text-[#666666]">
              {t.quoteImpact}
            </p>
          </div>
        )}

        {tab === "leetcode" && (
          <div className="mt-10 space-y-6">
            {LEETCODE_CONFIG.enabled ? (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="editorial-card rounded-2xl p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                      Total Solved
                    </p>
                    <p className="mt-2 font-serif text-4xl text-[#1A1A1A]">
                      {LEETCODE_CONFIG.stats.totalSolved}
                    </p>
                  </div>
                  <div className="editorial-card rounded-2xl p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-700">
                      Easy / Med / Hard
                    </p>
                    <p className="mt-2 font-serif text-2xl text-[#1A1A1A]">
                      {LEETCODE_CONFIG.stats.easy} / {LEETCODE_CONFIG.stats.medium}{" "}
                      / {LEETCODE_CONFIG.stats.hard}
                    </p>
                  </div>
                  <div className="editorial-card rounded-2xl p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                      Contest Rating
                    </p>
                    <p className="mt-2 font-serif text-4xl text-[#1A1A1A]">
                      {LEETCODE_CONFIG.stats.rating}
                    </p>
                  </div>
                  <div className="editorial-card rounded-2xl p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                      Streak / Active
                    </p>
                    <p className="mt-2 font-serif text-3xl text-[#1A1A1A]">
                      {LEETCODE_CONFIG.stats.streakDays}d ·{" "}
                      {LEETCODE_CONFIG.stats.activeDays}d
                    </p>
                  </div>
                </div>
                <div className="flex justify-center">
                  <a
                    href={LEETCODE_CONFIG.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1A1A] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#333333]"
                  >
                    <span>LeetCode ({LEETCODE_CONFIG.username})</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </>
            ) : (
              <div className="rounded-3xl border-2 border-dashed border-[#D4D4D0] bg-white/75 p-8 sm:p-10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div className="max-w-xl">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F2] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#555555]">
                      <span className="h-2 w-2 rounded-full bg-amber-500" />
                      {lang === "en"
                        ? "RESERVED SLOT · DSA ROADMAP"
                        : "ESPAÇO RESERVADO · DSA ROADMAP"}
                    </span>
                    <h3 className="mt-3 font-serif text-3xl text-[#1A1A1A]">
                      {lang === "en"
                        ? "LeetCode Metrics — Ready to Connect"
                        : "Métricas do LeetCode — Pronto para Conectar"}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                      {lang === "en"
                        ? "This space is prepared to display your solved problems, difficulty breakdown, and streak as soon as you start your LeetCode track. Update LEETCODE_CONFIG inside src/data/portfolioData.ts and set enabled: true."
                        : "Este espaço já está estruturado para exibir problemas resolvidos, distribuição por nível e sequência assim que você iniciar sua conta no LeetCode. Basta preencher LEETCODE_CONFIG em src/data/portfolioData.ts com enabled: true."}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setTab("github")}
                      className="rounded-full bg-[#1A1A1A] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#333333]"
                    >
                      {t.switchToGithub}
                    </button>
                    <button
                      type="button"
                      onClick={() => setTab("impact")}
                      className="rounded-full border border-[#E6E6E6] bg-white px-4 py-2 text-xs font-medium text-[#1A1A1A] transition hover:bg-[#F7F7F5]"
                    >
                      {t.switchToImpact}
                    </button>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 opacity-70">
                  {[
                    { label: "Total Solved", val: "—" },
                    { label: "Easy · Medium · Hard", val: "— / — / —" },
                    { label: "Contest Rating", val: "—" },
                    { label: "Streak · Active Days", val: "—" },
                  ].map((slot) => (
                    <div
                      key={slot.label}
                      className="rounded-2xl border border-dashed border-[#D4D4D0] bg-[#FAFAF8] p-4"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
                        {slot.label}
                      </p>
                      <p className="mt-2 font-serif text-3xl text-[#999999]">
                        {slot.val}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
