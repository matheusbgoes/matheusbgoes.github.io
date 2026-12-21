import { Lang, UI_COPY } from "../data/portfolioData";

interface NavbarProps {
  activeSection: string;
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
}

export function Navbar({ activeSection, lang, onToggleLang }: NavbarProps) {
  const t = UI_COPY[lang].nav;
  const links = [
    { id: "about", label: t.about },
    { id: "milestones", label: t.milestones },
    { id: "impact", label: t.metrics },
    { id: "projects", label: t.projects },
    { id: "tech", label: t.skills },
    { id: "contact", label: t.contact },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#E6E6E6] bg-white/90 px-2 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.06)] backdrop-blur-md overflow-x-auto max-w-full"
      >
        {links.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? "bg-[#F0F0ED] text-[#1A1A1A]"
                  : "text-[#666666] hover:bg-[#F7F7F5] hover:text-[#1A1A1A]"
              }`}
            >
              {item.label}
            </a>
          );
        })}

        <div className="mx-1 h-4 w-px bg-[#E6E6E6] shrink-0" />

        <div
          role="group"
          aria-label="Language switch"
          className="flex items-center rounded-full bg-[#F5F5F2] p-0.5 shrink-0"
        >
          <button
            type="button"
            onClick={() => onToggleLang("en")}
            className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
              lang === "en"
                ? "bg-[#1A1A1A] text-white"
                : "text-[#666666] hover:text-[#1A1A1A]"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => onToggleLang("pt")}
            className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
              lang === "pt"
                ? "bg-[#1A1A1A] text-white"
                : "text-[#666666] hover:text-[#1A1A1A]"
            }`}
          >
            PT
          </button>
        </div>
      </nav>
    </header>
  );
}
