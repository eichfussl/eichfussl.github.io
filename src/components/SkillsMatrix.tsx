import { Cloud, Code2, Database, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT } from '../data/content';

const GROUP_ICONS: Record<string, typeof Cloud> = {
  'cloud-cubes': Cloud,
  'webgis-db': Database,
  'programming-ai': Code2,
  'gis-rs': Globe,
};

export function SkillsMatrix() {
  const { lang } = useLanguage();
  const { skills, skillGroups } = CONTENT[lang];

  return (
    <section id="skills" className="border-t border-slate-200/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            {skills.eyebrow}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {skills.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">{skills.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? Globe;
            return (
              <div
                key={group.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F766E]/10 text-[#0F766E]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900">{group.title}</h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200 bg-slate-50/90 px-3 py-1.5 font-mono text-xs text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
