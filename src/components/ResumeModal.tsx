import { X, Download, FileText } from "lucide-react";
import { Lang, RESUMES, UI_COPY } from "../data/portfolioData";

interface ResumeModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

export function ResumeModal({ open, lang, onClose }: ResumeModalProps) {
  if (!open) return null;
  const t = UI_COPY[lang].resumeModal;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="editorial-card w-full max-w-xl rounded-3xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
              ATS READY · PDF
            </p>
            <h3
              id="resume-modal-title"
              className="mt-1 font-serif text-3xl text-[#1A1A1A]"
            >
              {t.title}
            </h3>
            <p className="mt-1 text-sm text-[#555555]">{t.sub}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="rounded-full border border-[#E6E6E6] p-2 text-[#555555] transition hover:bg-[#F7F7F5] hover:text-[#1A1A1A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {RESUMES.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#E6E6E6] bg-[#FAFAF8] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E6E6E6]">
                    <FileText className="h-4 w-4 text-[#1A1A1A]" />
                  </span>
                  <div>
                    <h4 className="font-medium text-[#1A1A1A]">
                      {lang === "en" ? item.roleEn : item.rolePt}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#666666]">
                      {lang === "en" ? item.focusEn : item.focusPt}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2 pl-12">
                <a
                  href={item.fileEn}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1A1A] px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-[#333333]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.enBadge}</span>
                </a>
                <a
                  href={item.filePt}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E6E6] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1A1A1A] transition hover:bg-[#F0F0ED]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.ptBadge}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
