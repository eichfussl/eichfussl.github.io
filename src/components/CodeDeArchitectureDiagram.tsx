import type { Language } from '../context/LanguageContext';

const LABELS: Record<
  Language,
  {
    caption: string;
    stages: {
      title: string;
      subtitle: string;
      items: string[];
    }[];
  }
> = {
  en: {
    caption: 'End-to-end operational Data Cube architecture deployed on CODE-DE-Lab',
    stages: [
      {
        title: '1. EO Data & Discovery',
        subtitle: 'Catalog & Object Store',
        items: ['Sentinel-1 / 2', 'S3 / EOData', 'STAC API · rstac'],
      },
      {
        title: '2. Cloud Compute',
        subtitle: 'CODE-DE-Lab VMs · Docker',
        items: ['xarray · rioxarray', 'Dask · gdalcubes', 'openEO Workflows'],
      },
      {
        title: '3. Cloud-Native Storage',
        subtitle: 'Analysis-Ready Outputs',
        items: ['Cloud Optimized GeoTIFF', 'Zarr Cubes', 'PostgreSQL / PostGIS'],
      },
      {
        title: '4. Dissemination',
        subtitle: 'Web-GIS & Field Ops',
        items: ['GeoServer WMS / WFS', 'Leaflet / OpenLayers', 'Agric. Field Products'],
      },
    ],
  },
  de: {
    caption: 'Operative End-to-End Data-Cube-Architektur im CODE-DE-Lab',
    stages: [
      {
        title: '1. EO-Daten & Discovery',
        subtitle: 'Katalog & Object Storage',
        items: ['Sentinel-1 / 2', 'S3 / EOData', 'STAC-API · rstac'],
      },
      {
        title: '2. Cloud-Prozessierung',
        subtitle: 'CODE-DE-Lab VMs · Docker',
        items: ['xarray · rioxarray', 'Dask · gdalcubes', 'openEO-Workflows'],
      },
      {
        title: '3. Cloud-Native-Ablage',
        subtitle: 'Analysis-Ready Outputs',
        items: ['Cloud Optimized GeoTIFF', 'Zarr-Cubes', 'PostgreSQL / PostGIS'],
      },
      {
        title: '4. Bereitstellung',
        subtitle: 'Web-GIS & Feldmanagement',
        items: ['GeoServer WMS / WFS', 'Leaflet / OpenLayers', 'Agrar-Datenprodukte'],
      },
    ],
  },
};

const STAGE_ACCENTS = ['#38BDF8', '#10B981', '#2DD4BF', '#C26D3A'];

export function CodeDeArchitectureDiagram({ lang }: { lang: Language }) {
  const copy = LABELS[lang];

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0B1320] p-4 text-slate-100">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
          MuDIP · CODE-DE-Lab Pipeline
        </span>
        <span className="font-mono text-[10px] text-slate-400">Dockerized EO Architecture</span>
      </div>

      {/* Responsive SVG flow diagram on desktop + stacked clean cards on narrow screens */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {copy.stages.map((stage, idx) => {
          const accent = STAGE_ACCENTS[idx];
          return (
            <div key={stage.title} className="relative flex items-stretch">
              <div
                className="flex w-full flex-col justify-between rounded-lg border bg-[#0F1B2D] p-3"
                style={{ borderColor: `${accent}55` }}
              >
                <div>
                  <div className="font-display text-xs font-bold text-white">{stage.title}</div>
                  <div className="mt-0.5 font-mono text-[10px]" style={{ color: accent }}>
                    {stage.subtitle}
                  </div>
                </div>

                <ul className="mt-2.5 space-y-1 border-t border-slate-800 pt-2">
                  {stage.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 font-mono text-[11px] text-slate-300"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {idx < copy.stages.length - 1 && (
                <div
                  className="pointer-events-none hidden items-center pl-1 text-slate-500 lg:flex"
                  aria-hidden="true"
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8h10m0 0L9.5 4.5M13 8l-3.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-3 font-mono text-[11px] text-slate-400">{copy.caption}</p>
    </div>
  );
}
