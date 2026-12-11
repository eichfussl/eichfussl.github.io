import { BookOpen, ExternalLink, FileDown, Github, MapPin, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, SITE_META } from '../data/content';

export function ContactFooter() {
  const { lang } = useLanguage();
  const { contact } = CONTENT[lang];

  return (
    <footer
      id="contact"
      className="border-t border-slate-800 bg-[#0B1320] text-slate-200 dark:bg-[#060A12]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
              {contact.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {contact.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {contact.subtitle}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                {contact.location}
              </span>
              <span>·</span>
              <span>{contact.referencesNote}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <div className="flex w-full max-w-md flex-col gap-3">
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{contact.connectLinkedin}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-75" />
              </a>

              <div className="flex flex-wrap gap-2">
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>{contact.openGithub}</span>
                </a>

                <a
                  href={SITE_META.orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-[#A6CE39]/70 hover:text-white"
                >
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#A6CE39] text-[8px] font-bold text-slate-950">
                    iD
                  </span>
                  <span>ORCID</span>
                  <ExternalLink className="h-3 w-3 text-slate-500" />
                </a>

                <a
                  href={SITE_META.researchGateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-[#00CCBB]/70 hover:text-white"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#00CCBB]" />
                  <span>ResearchGate</span>
                  <ExternalLink className="h-3 w-3 text-slate-500" />
                </a>

                {SITE_META.cvPdfUrl && (
                  <a
                    href={SITE_META.cvPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-emerald-400/70 hover:text-white"
                  >
                    <FileDown className="h-3.5 w-3.5 text-emerald-400" />
                    <span>CV (PDF)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-800/90 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>
            &copy; {new Date().getFullYear()} {contact.footerCopyright}
          </span>
          <span className="font-mono text-[11px]">{contact.builtWith}</span>
        </div>
      </div>
    </footer>
  );
}
