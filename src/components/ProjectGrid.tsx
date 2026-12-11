import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Database, ExternalLink, Github, Globe, MapPin, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT } from '../data/content';
import { PROJECTS, type Project, type ProjectCategory } from '../data/projects';
import { CodeDeArchitectureDiagram } from './CodeDeArchitectureDiagram';
import { ProjectVisual } from './ProjectVisual';

const CATEGORIES: ProjectCategory[] = [
  'Earth Observation',
  'Data Cubes & Cloud',
  'GeoAI & ML',
  'Web-GIS',
];

export function ProjectGrid({
  selectedProjectId,
  onSelectProjectId,
}: {
  selectedProjectId: string | null;
  onSelectProjectId: (id: string | null) => void;
}) {
  const { lang } = useLanguage();
  const { projects: copy } = CONTENT[lang];
  const [filter, setFilter] = useState<'ALL' | ProjectCategory>('ALL');

  const filteredProjects = useMemo(
    () => (filter === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const activeProject: Project | null = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  // Close on Escape and lock body scroll while modal is open
  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectProjectId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject, onSelectProjectId]);

  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 bg-white/60 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950/35"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E] dark:text-emerald-400">
              {copy.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {copy.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">{copy.subtitle}</p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            <button
              type="button"
              onClick={() => setFilter('ALL')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                filter === 'ALL'
                  ? 'bg-[#0F172A] text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white'
              }`}
            >
              {copy.filterAll}
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  filter === cat
                    ? 'bg-[#0F172A] text-white dark:bg-emerald-500 dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#0F766E]/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-emerald-400/50"
            >
              <ProjectVisual
                visualType={project.visualType}
                image={project.image}
                alt={project.title[lang]}
                className="h-44 w-full border-b border-slate-200 dark:border-slate-800"
              />

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#0F766E]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F766E] dark:bg-emerald-400/15 dark:text-emerald-300">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {project.period}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900 group-hover:text-[#0F766E] dark:text-white dark:group-hover:text-emerald-400">
                  {project.title[lang]}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {project.subtitle[lang]}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary[lang]}
                </p>

                <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-[#C26D3A] dark:text-amber-400" />
                  <span>
                    {project.regionLabel[lang]} · {project.coords}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.links && project.links.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-[#0F766E] hover:text-[#0F766E] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
                      >
                        {link.kind === 'github' ? (
                          <Github className="h-3 w-3" />
                        ) : link.kind === 'paper' ? (
                          <Database className="h-3 w-3 text-[#C26D3A] dark:text-amber-400" />
                        ) : (
                          <Globe className="h-3 w-3 text-[#0F766E] dark:text-emerald-400" />
                        )}
                        <span>{link.label[lang]}</span>
                        <ExternalLink className="h-2.5 w-2.5 text-slate-400" />
                      </a>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onSelectProjectId(project.id)}
                  className="mt-5 inline-flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0F766E] hover:bg-[#0F766E] hover:text-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:bg-emerald-500 dark:hover:text-slate-950"
                >
                  <span>{copy.viewDetails}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => onSelectProjectId(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0F172A]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-xs dark:border-slate-800 dark:bg-[#0F172A]/95">
              <div className="flex items-center gap-2.5">
                <span className="rounded-md bg-[#0F766E]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0F766E] dark:bg-emerald-400/15 dark:text-emerald-300">
                  {activeProject.category}
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {activeProject.regionLabel[lang]} · {activeProject.coords}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectProjectId(null)}
                aria-label={copy.closeModal}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold text-slate-900 dark:text-white"
              >
                {activeProject.title[lang]}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#0F766E] dark:text-emerald-400">
                {activeProject.subtitle[lang]}
              </p>

              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <ProjectVisual
                  visualType={activeProject.visualType}
                  image={activeProject.image}
                  alt={activeProject.title[lang]}
                  className="h-56 w-full"
                />
              </div>

              {activeProject.figures && activeProject.figures.length > 0 && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {activeProject.figures.map((fig) => (
                    <figure
                      key={fig.src}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <img
                        src={fig.src}
                        alt={fig.caption[lang]}
                        className="h-44 w-full object-cover"
                      />
                      <figcaption className="p-2.5 text-xs text-slate-600 dark:text-slate-300">
                        {fig.caption[lang]}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeProject.summary[lang]}
              </p>

              {activeProject.links && activeProject.links.length > 0 && (
                <div className="mt-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {copy.linksHeading}
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {activeProject.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0F766E] hover:bg-[#0F766E] hover:text-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:bg-emerald-500 dark:hover:text-slate-950"
                      >
                        {link.kind === 'github' ? (
                          <Github className="h-3.5 w-3.5" />
                        ) : link.kind === 'paper' ? (
                          <Database className="h-3.5 w-3.5" />
                        ) : (
                          <Globe className="h-3.5 w-3.5" />
                        )}
                        <span>{link.label[lang]}</span>
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {activeProject.hasArchitectureDiagram && (
                <div className="mt-6">
                  <h4 className="mb-2.5 font-display text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                    {copy.architectureHeading}
                  </h4>
                  <CodeDeArchitectureDiagram lang={lang} />
                </div>
              )}

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                    {copy.methodologyHeading}
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                    {activeProject.methodology[lang].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E] dark:bg-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                    {copy.outcomesHeading}
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                    {activeProject.outcomes[lang].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C26D3A] dark:bg-amber-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {copy.stackHeading}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {[...activeProject.sensors, ...activeProject.stack].map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
