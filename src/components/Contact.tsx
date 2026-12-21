import { FormEvent, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { Lang, PROFILE_META, UI_COPY } from "../data/portfolioData";

interface ContactProps {
  lang: Lang;
  onOpenResumeModal: () => void;
}

export function Contact({ lang, onOpenResumeModal }: ContactProps) {
  const t = UI_COPY[lang].contact;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("sending");

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append(
        "_subject",
        subject.trim() || `Portfolio Contact from ${name.trim()}`
      );
      formData.append("message", message.trim());

      const res = await fetch(
        `https://formsubmit.co/ajax/${PROFILE_META.email}`,
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
          signal: controller.signal,
        }
      );
      const data = (await res.json()) as {
        success?: string | boolean;
        message?: string;
      };
      const isOk =
        res.ok && (data.success === true || data.success === "true");
      if (!isOk) throw new Error(data.message || "Form delivery error");
      setStatus("sent");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE_META.email}`;
    }
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section id="contact" className="relative pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#666666]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl tracking-tight text-[#1A1A1A]">
            {t.title}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#555555]">{t.sub}</p>
        </div>

        <form
          id="contact-form"
          onSubmit={handleSubmit}
          className="editorial-card mx-auto mt-10 max-w-2xl rounded-3xl p-6 sm:p-8 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#555555]"
              >
                {t.nameLabel}
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePh}
                className="mt-1.5 w-full rounded-xl border border-[#E6E6E6] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#1A1A1A] outline-none transition focus:border-[#1A1A1A]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#555555]"
              >
                {t.emailLabel}
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPh}
                className="mt-1.5 w-full rounded-xl border border-[#E6E6E6] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#1A1A1A] outline-none transition focus:border-[#1A1A1A]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#555555]"
            >
              {t.subjectLabel}
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={t.subjectPh}
              className="mt-1.5 w-full rounded-xl border border-[#E6E6E6] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#1A1A1A] outline-none transition focus:border-[#1A1A1A]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#555555]"
              >
                {t.msgLabel}
              </label>
              <span className="font-mono text-[11px] text-[#666666]">
                {message.length} / 1000
              </span>
            </div>
            <textarea
              id="contact-message"
              rows={4}
              required
              maxLength={1000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.msgPh}
              className="mt-1.5 w-full rounded-xl border border-[#E6E6E6] bg-[#FAFAF8] px-3.5 py-2.5 text-sm text-[#1A1A1A] outline-none transition focus:border-[#1A1A1A]"
            />
          </div>

          {status === "sent" && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
              <strong>{t.sentTitle}</strong> {t.sentSub} {PROFILE_META.email}.
            </div>
          )}

          {status === "error" && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 flex flex-wrap items-center justify-between gap-2">
              <span>{t.errorNote}</span>
              <a
                href={`mailto:${PROFILE_META.email}?subject=${encodeURIComponent(subject || "Portfolio Contact")}`}
                className="font-mono font-semibold underline"
              >
                mailto:{PROFILE_META.email}
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#333333] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{status === "sending" ? t.sendingBtn : t.sendBtn}</span>
          </button>
        </form>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="group inline-flex flex-col items-center focus:outline-none"
          >
            <span className="font-serif text-2xl sm:text-4xl text-[#1A1A1A] underline decoration-[#E6E6E6] underline-offset-8 transition group-hover:decoration-emerald-500">
              {PROFILE_META.email}
            </span>
            <span className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[#666666]">
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t.copyHint}</span>
                </>
              )}
            </span>
          </button>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE_META.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E6E6] bg-white px-5 py-2.5 font-mono text-xs font-medium text-[#1A1A1A] transition hover:bg-[#F7F7F5]"
            >
              <span>LINKEDIN</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE_META.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E6E6] bg-white px-5 py-2.5 font-mono text-xs font-medium text-[#1A1A1A] transition hover:bg-[#F7F7F5]"
            >
              <span>GITHUB</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${PROFILE_META.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E6E6] bg-white px-5 py-2.5 font-mono text-xs font-medium text-[#1A1A1A] transition hover:bg-[#F7F7F5]"
            >
              <span>EMAIL</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onOpenResumeModal}
              className="inline-flex items-center gap-2 rounded-full border border-[#E6E6E6] bg-white px-5 py-2.5 font-mono text-xs font-medium text-[#1A1A1A] transition hover:bg-[#F7F7F5]"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{t.resumeBtn} ↓</span>
            </button>
          </div>

          <p className="mt-10 font-serif italic text-xl text-[#666666]">
            {t.quote}
          </p>
        </div>

        <footer className="mt-14 border-t border-[#E6E6E6] pt-6 text-center font-mono text-xs text-[#666666]">
          {t.footer}
        </footer>
      </div>

      {/* Floating circular Back to Top button matching the reference */}
      <button
        type="button"
        onClick={scrollTop}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#E6E6E6] bg-white/95 text-[#1A1A1A] shadow-md backdrop-blur transition hover:-translate-y-0.5 hover:bg-[#F7F7F5]"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </section>
  );
}
