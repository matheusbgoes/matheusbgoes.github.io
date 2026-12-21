import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Milestones } from "./components/Milestones";
import { MetricsSection } from "./components/MetricsSection";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { ResumeModal } from "./components/ResumeModal";
import { Lang } from "./data/portfolioData";

const SECTION_IDS = [
  "about",
  "milestones",
  "impact",
  "projects",
  "tech",
  "contact",
];

function FloatingWireframeCubes() {
  const cubes = [
    { top: "14%", left: "6%", size: 42, rot: 14, emerald: false },
    { top: "27%", right: "7%", size: 54, rot: -18, emerald: true },
    { top: "48%", left: "4%", size: 38, rot: 22, emerald: true },
    { top: "67%", right: "5%", size: 46, rot: -12, emerald: false },
    { top: "86%", left: "8%", size: 36, rot: 9, emerald: false },
  ];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-45"
      aria-hidden="true"
    >
      {cubes.map((c, idx) => (
        <svg
          key={idx}
          viewBox="0 0 64 64"
          style={{
            position: "absolute",
            top: c.top,
            left: c.left,
            right: c.right,
            width: c.size,
            height: c.size,
            transform: `rotate(${c.rot}deg)`,
          }}
        >
          <polygon
            points="32,6 56,19 32,32 8,19"
            fill={c.emerald ? "#ECFDF5" : "#FFFFFF"}
            stroke={c.emerald ? "#10B981" : "#D4D4D0"}
            strokeWidth="1.6"
          />
          <polygon
            points="8,19 32,32 32,58 8,45"
            fill="#FFFFFF"
            stroke={c.emerald ? "#10B981" : "#D4D4D0"}
            strokeWidth="1.6"
          />
          <polygon
            points="56,19 32,32 32,58 56,45"
            fill={c.emerald ? "#D1FAE5" : "#F5F5F2"}
            stroke={c.emerald ? "#10B981" : "#D4D4D0"}
            strokeWidth="1.6"
          />
        </svg>
      ))}
    </div>
  );
}

export function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeSection, setActiveSection] = useState<string>("about");
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAFAF8] text-[#1A1A1A]">
      <FloatingWireframeCubes />
      <Navbar activeSection={activeSection} lang={lang} onToggleLang={setLang} />

      <main className="relative z-10">
        <Hero lang={lang} onOpenResumeModal={() => setResumeOpen(true)} />
        <About lang={lang} />
        <Milestones lang={lang} />
        <MetricsSection lang={lang} />
        <Projects lang={lang} />
        <Skills lang={lang} />
        <Contact lang={lang} onOpenResumeModal={() => setResumeOpen(true)} />
      </main>

      <ResumeModal
        open={resumeOpen}
        lang={lang}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}

export default App;
