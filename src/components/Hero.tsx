import {
  ArrowDownRight,
  BookOpen,
  Compass,
  ExternalLink,
  FileDown,
  Github,
  Layers,
  MapPin,
  Satellite,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, SITE_META } from '../data/content';

export function Hero() {
  const { lang } = useLanguage();
  const { hero } = CONTENT[lang];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-topo-grid pt-14 pb-16 sm:pt-20 sm:pb-24 dark:border-slate-800/80"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAFBF9]/60 via-[#FAFBF9]/85 to-[#FAFBF9] dark:from-[#090F1A]/70 dark:via-[#090F1A]/90 dark:to-[#090F1A]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F766E]/25 bg-[#0F766E]/8 px-3.5 py-1.5 font-mono text-xs font-medium text-[#0F766E] dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
              <MapPin className="h-3.5 w-3.5" />
              <span>{hero.eyebrow}</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-medium text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              <span>{hero.availability}</span>
            </div>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            {hero.name}
          </h1>

          <p className="mt-3 font-display text-lg font-semibold text-[#0F766E] sm:text-xl dark:text-emerald-400">
            {hero.role}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {hero.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0F766E] dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
            >
              <Satellite className="h-4 w-4 text-emerald-400 dark:text-slate-950" />
              <span>{hero.ctaShowcase}</span>
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-[#0F766E] hover:text-[#0F766E] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
            >
              <span>{hero.ctaProjects}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>{hero.ctaGithub}</span>
            </a>
            {SITE_META.cvPdfUrl && (
              <a
                href={SITE_META.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-[#0F766E] hover:text-[#0F766E] dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
              >
                <FileDown className="h-4 w-4" />
                <span>{hero.downloadCv}</span>
              </a>
            )}
          </div>

          {/* Academic & Professional Profile Links */}
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
            <a
              href={SITE_META.orcidUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-[#A6CE39] hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#A6CE39] dark:hover:text-white"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#A6CE39] text-[9px] font-bold text-white dark:text-slate-950">
                iD
              </span>
              <span>ORCID: {SITE_META.orcidId}</span>
              <ExternalLink className="h-3 w-3 text-slate-400" />
            </a>
            <a
              href={SITE_META.researchGateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-[#00CCBB] hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#00CCBB] dark:hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#00A396] dark:text-[#00CCBB]" />
              <span>ResearchGate</span>
              <ExternalLink className="h-3 w-3 text-slate-400" />
            </a>
            {SITE_META.linkedinUrl && (
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-[#0A66C2] hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-white"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 text-slate-400" />
              </a>
            )}
          </div>

          {/* Stats strip */}
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-slate-200/90 pt-6 dark:border-slate-800">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-xs text-slate-500 dark:text-slate-400">{stat.label}</dt>
                <dd className="mt-1 font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Column: EO Telemetry / Featured Study Preview Card */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1320] p-6 text-slate-100 shadow-xl">
            <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#0F766E]/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#C26D3A]/20 blur-3xl" />

            <div className="relative flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                  EO Telemetry · Active AOI
                </span>
              </div>
              <Compass className="h-4 w-4 text-slate-400" />
            </div>

            {/* Stylized Floodplain Vector SVG */}
            <div className="relative my-5 overflow-hidden rounded-xl border border-slate-800/90 bg-[#0F1B2D] p-4">
              <svg
                viewBox="0 0 360 170"
                className="h-40 w-full"
                role="img"
                aria-label="Stylized Nampula floodplain radar and optical swath illustration"
              >
                <defs>
                  <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0F766E" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.3" />
                  </linearGradient>
                  <linearGradient id="cropGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#C26D3A" stopOpacity="0.65" />
                  </linearGradient>
                </defs>
                {/* Grid */}
                <g stroke="#1E293B" strokeWidth="0.8">
                  <line x1="0" y1="34" x2="360" y2="34" />
                  <line x1="0" y1="68" x2="360" y2="68" />
                  <line x1="0" y1="102" x2="360" y2="102" />
                  <line x1="0" y1="136" x2="360" y2="136" />
                  <line x1="72" y1="0" x2="72" y2="170" />
                  <line x1="144" y1="0" x2="144" y2="170" />
                  <line x1="216" y1="0" x2="216" y2="170" />
                  <line x1="288" y1="0" x2="288" y2="170" />
                </g>
                {/* Floodplain corridor */}
                <path
                  d="M-10,125 C55,95 95,135 155,92 C215,50 265,98 370,42 L370,84 C270,132 215,92 160,126 C100,164 55,134 -10,158 Z"
                  fill="url(#riverGrad)"
                />
                {/* Active cropland patches */}
                <polygon
                  points="86,108 118,96 128,115 95,124"
                  fill="url(#cropGrad)"
                  stroke="#34D399"
                  strokeWidth="1"
                />
                <polygon
                  points="158,86 196,74 205,94 166,102"
                  fill="url(#cropGrad)"
                  stroke="#34D399"
                  strokeWidth="1"
                />
                <polygon
                  points="232,68 272,62 278,80 238,86"
                  fill="url(#cropGrad)"
                  stroke="#F59E0B"
                  strokeWidth="1"
                />
                {/* River centerline */}
                <path
                  d="M-10,142 C55,112 95,150 155,108 C215,66 265,112 370,60"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.6"
                  strokeDasharray="4 3"
                />
                {/* Floodplain sample points */}
                <circle cx="110" cy="110" r="3.5" fill="#F59E0B" stroke="#0B1320" strokeWidth="1.5" />
                <circle cx="182" cy="88" r="3.5" fill="#34D399" stroke="#0B1320" strokeWidth="1.5" />
                <circle cx="254" cy="73" r="3.5" fill="#34D399" stroke="#0B1320" strokeWidth="1.5" />
              </svg>

              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>NAMPULA · S1 SAR + S2 MSI</span>
                <span className="text-emerald-400">EPSG:4326</span>
              </div>
            </div>

            <div className="relative space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-base font-bold text-white">
                    {hero.telemetryTitle}
                  </h2>
                  <p className="text-xs text-slate-400">{hero.telemetrySubtitle}</p>
                </div>
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#C26D3A]" />
              </div>

              <div className="font-mono text-xs text-emerald-300/90">
                {hero.telemetryCoords}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {['Sentinel-1 SAR', 'Sentinel-2 MSI', 'Data Cubes', 'GeoAI', 'Web-GIS'].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {badge}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
