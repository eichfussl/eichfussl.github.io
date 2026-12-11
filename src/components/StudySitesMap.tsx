import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { ArrowUpRight, Globe2, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CONTENT } from '../data/content';
import { STUDY_SITES, type StudySiteCategory } from '../data/projects';

const CATEGORY_COLORS: Record<StudySiteCategory, string> = {
  field: '#10B981',
  work: '#0F766E',
  conference: '#C26D3A',
};

const ESRI_GRAY_BASE_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';
const ESRI_GRAY_REF_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}';
const ESRI_DARK_BASE_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}';
const ESRI_DARK_REF_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}';

export function StudySitesMap({
  onJumpToProject,
}: {
  onJumpToProject: (projectId: string) => void;
}) {
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const { sitesMap: copy } = CONTENT[lang];

  const [activeSiteId, setActiveSiteId] = useState<string>(STUDY_SITES[0].id);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const lightGroupRef = useRef<L.LayerGroup | null>(null);
  const darkGroupRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());

  // Initialize Leaflet map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const map = L.map(container, {
      center: [22, 16],
      zoom: 2,
      minZoom: 2,
      scrollWheelZoom: false,
    });

    const lightGroup = L.layerGroup([
      L.tileLayer(ESRI_GRAY_BASE_URL, {
        attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
        maxZoom: 16,
      }),
      L.tileLayer(ESRI_GRAY_REF_URL, {
        maxZoom: 16,
      }),
    ]);

    const darkGroup = L.layerGroup([
      L.tileLayer(ESRI_DARK_BASE_URL, {
        attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
        maxZoom: 16,
      }),
      L.tileLayer(ESRI_DARK_REF_URL, {
        maxZoom: 16,
      }),
    ]);

    mapRef.current = map;
    lightGroupRef.current = lightGroup;
    darkGroupRef.current = darkGroup;

    return () => {
      map.remove();
      mapRef.current = null;
      lightGroupRef.current = null;
      darkGroupRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  // Sync light/dark Esri Canvas basemap with theme
  useEffect(() => {
    const map = mapRef.current;
    const lightGroup = lightGroupRef.current;
    const darkGroup = darkGroupRef.current;
    if (!map || !lightGroup || !darkGroup) return;

    if (theme === 'dark') {
      if (map.hasLayer(lightGroup)) map.removeLayer(lightGroup);
      if (!map.hasLayer(darkGroup)) darkGroup.addTo(map);
    } else {
      if (map.hasLayer(darkGroup)) map.removeLayer(darkGroup);
      if (!map.hasLayer(lightGroup)) lightGroup.addTo(map);
    }
  }, [theme]);

  // Render/update markers when language changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((marker) => map.removeLayer(marker));
    markersRef.current.clear();

    STUDY_SITES.forEach((site) => {
      const color = CATEGORY_COLORS[site.category];
      const marker = L.circleMarker([site.lat, site.lng], {
        radius: 8,
        color: '#FFFFFF',
        weight: 2,
        fillColor: color,
        fillOpacity: 0.92,
      }).addTo(map);

      marker.bindPopup(
        `<div style="min-width:190px">
          <div style="font-size:11px;font-family:monospace;color:${color};font-weight:600;margin-bottom:2px">${copy.categories[site.category]}</div>
          <div style="font-weight:700;color:#0F172A;margin-bottom:3px">${site.name[lang]}</div>
          <div style="font-size:12px;font-weight:600;color:#334155;margin-bottom:4px">${site.role[lang]}</div>
          <div style="font-size:12px;color:#475569">${site.description[lang]}</div>
        </div>`
      );

      marker.on('click', () => {
        setActiveSiteId(site.id);
      });

      markersRef.current.set(site.id, marker);
    });
  }, [lang, copy.categories]);

  const handleSelectSite = (siteId: string) => {
    setActiveSiteId(siteId);
    const site = STUDY_SITES.find((s) => s.id === siteId);
    const map = mapRef.current;
    const marker = markersRef.current.get(siteId);
    if (site && map) {
      map.flyTo([site.lat, site.lng], 6, { duration: 0.8 });
      marker?.openPopup();
    }
  };

  const handleResetView = () => {
    const map = mapRef.current;
    if (map) {
      map.closePopup();
      map.flyTo([22, 16], 2, { duration: 0.75 });
    }
  };

  return (
    <section
      id="sites-map"
      className="border-t border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E] dark:text-emerald-400">
              <Globe2 className="h-3.5 w-3.5" />
              <span>{copy.eyebrow}</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {copy.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">{copy.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-[#0F766E] hover:text-[#0F766E] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{copy.resetView}</span>
          </button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Interactive Map */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="h-[380px] w-full sm:h-[460px]">
              <div ref={mapContainerRef} className="h-full w-full" />
            </div>

            <div className="flex flex-wrap items-center gap-5 border-t border-slate-200 bg-slate-50/75 px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              {(['field', 'work', 'conference'] as StudySiteCategory[]).map((cat) => (
                <span key={cat} className="inline-flex items-center gap-2 font-medium">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLORS[cat] }}
                  />
                  {copy.categories[cat]}
                </span>
              ))}
            </div>
          </div>

          {/* Synchronized Site Selector */}
          <div className="flex max-h-[505px] flex-col gap-2.5 overflow-y-auto pr-1 lg:col-span-5">
            {STUDY_SITES.map((site) => {
              const isSelected = site.id === activeSiteId;
              const badgeColor = CATEGORY_COLORS[site.category];
              return (
                <div
                  key={site.id}
                  className={`rounded-xl border p-4 transition-all ${
                    isSelected
                      ? 'border-[#0F766E] bg-white shadow-sm dark:border-emerald-400 dark:bg-slate-900'
                      : 'border-slate-200 bg-white/75 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700 dark:hover:bg-slate-900'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectSite(site.id)}
                    className="w-full text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold"
                        style={{ color: badgeColor }}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: badgeColor }}
                        />
                        {copy.categories[site.category]}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {site.lat.toFixed(2)}°, {site.lng.toFixed(2)}°
                      </span>
                    </div>

                    <h3 className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                      {site.name[lang]}
                    </h3>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      {site.role[lang]}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {site.description[lang]}
                    </p>
                  </button>

                  {site.projectId && (
                    <button
                      type="button"
                      onClick={() => onJumpToProject(site.projectId!)}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline dark:text-emerald-400"
                    >
                      <span>{copy.jumpToProject}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
