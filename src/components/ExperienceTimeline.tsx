import { useState } from 'react';
import { Briefcase, GraduationCap, MapPin, Presentation } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT } from '../data/content';

type TimelineTab = 'experience' | 'education' | 'conferences';

export function ExperienceTimeline() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang];
  const [activeTab, setActiveTab] = useState<TimelineTab>('experience');

  return (
    <section
      id="experience"
      className="border-t border-slate-200/80 bg-white/60 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E] dark:text-emerald-400">
              {copy.timeline.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {copy.timeline.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              {copy.timeline.subtitle}
            </p>
          </div>

          <div
            className="inline-flex w-fit rounded-xl border border-slate-200 bg-white p-1 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
            role="tablist"
            aria-label="CV sections"
          >
            <button
              type="button"
              onClick={() => setActiveTab('experience')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'experience'
                  ? 'bg-[#0F172A] text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>{copy.timeline.tabs.experience}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('education')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'education'
                  ? 'bg-[#0F172A] text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>{copy.timeline.tabs.education}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('conferences')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'conferences'
                  ? 'bg-[#0F172A] text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Presentation className="h-3.5 w-3.5" />
              <span>{copy.timeline.tabs.conferences}</span>
            </button>
          </div>
        </div>

        <div className="mt-10 space-y-5">
          {activeTab === 'experience' &&
            copy.experience.map((item) => (
              <article
                key={`${item.period}-${item.role}`}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#0F766E] dark:text-emerald-400">
                      {item.organization}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-1 sm:items-end">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E] dark:bg-emerald-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}

          {activeTab === 'education' &&
            copy.education.map((edu) => (
              <article
                key={`${edu.period}-${edu.degree}`}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#0F766E] dark:text-emerald-400">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-1 sm:items-end">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                      {edu.period}
                    </span>
                    <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {edu.gpa}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{edu.focus}</p>

                {edu.thesisTitle && (
                  <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-700/80 dark:bg-slate-800/60">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C26D3A] dark:text-amber-400">
                      {copy.timeline.thesisLabel}
                    </span>
                    <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-100">
                      {edu.thesisTitle}
                    </p>
                    {edu.thesisMeta && (
                      <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {edu.thesisMeta}
                      </p>
                    )}
                  </div>
                )}
              </article>
            ))}

          {activeTab === 'conferences' && (
            <div className="grid gap-5 md:grid-cols-2">
              {copy.conferences.map((conf) => (
                <article
                  key={`${conf.date}-${conf.title}`}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900/80"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#C26D3A]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#C26D3A] dark:bg-amber-400/15 dark:text-amber-300">
                      {conf.date}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" />
                      {conf.location}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {conf.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {conf.detail}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
