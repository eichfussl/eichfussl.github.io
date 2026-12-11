import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Award, ExternalLink, Github, Layers, Map as MapIcon, Satellite, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT } from '../data/content';
import {
  NAMPULA_AOIS_GEOJSON,
  NAMPULA_EXTENT_GEOJSON,
  type NampulaFeatureProperties,
} from '../data/projects';

type BasemapMode = 'satellite' | 'light';
type ResultTab = 'signal' | 'pipeline' | 'outputs';

const ESRI_SATELLITE_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
const ESRI_TOPO_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}';

export function FeaturedShowcase() {
  const { lang } = useLanguage();
  const { showcase } = CONTENT[lang];

  const [basemap, setBasemap] = useState<BasemapMode>('satellite');
  const [showExtent, setShowExtent] = useState(true);
  const [showAois, setShowAois] = useState(true);
  const [activeTab, setActiveTab] = useState<ResultTab>('signal');

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const satLayerRef = useRef<L.TileLayer | null>(null);
  const lightLayerRef = useRef<L.TileLayer | null>(null);
  const extentLayerRef = useRef<L.GeoJSON | null>(null);
  const aoisLayerRef = useRef<L.GeoJSON | null>(null);

  // Initialize Leaflet map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const map = L.map(container, {
      center: [-14.78, 39.25],
      zoom: 8,
      scrollWheelZoom: false,
    });

    const satLayer = L.tileLayer(ESRI_SATELLITE_URL, {
      attribution: 'Tiles &copy; Esri &mdash; Esri, Maxar, Earthstar Geographics',
      maxZoom: 18,
    });

    const lightLayer = L.tileLayer(ESRI_TOPO_URL, {
      attribution:
        'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, USGS, FAO, NPS, GIS User Community',
      maxZoom: 19,
    });

    satLayer.addTo(map);

    mapRef.current = map;
    satLayerRef.current = satLayer;
    lightLayerRef.current = lightLayer;

    return () => {
      map.remove();
      mapRef.current = null;
      satLayerRef.current = null;
      lightLayerRef.current = null;
      extentLayerRef.current = null;
      aoisLayerRef.current = null;
    };
  }, []);

  // Sync basemap toggle
  useEffect(() => {
    const map = mapRef.current;
    const sat = satLayerRef.current;
    const light = lightLayerRef.current;
    if (!map || !sat || !light) return;

    if (basemap === 'satellite') {
      if (map.hasLayer(light)) map.removeLayer(light);
      if (!map.hasLayer(sat)) sat.addTo(map);
    } else {
      if (map.hasLayer(sat)) map.removeLayer(sat);
      if (!map.hasLayer(light)) light.addTo(map);
    }
  }, [basemap]);

  // Sync GeoJSON overlays & language popups
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (extentLayerRef.current) {
      map.removeLayer(extentLayerRef.current);
      extentLayerRef.current = null;
    }
    if (aoisLayerRef.current) {
      map.removeLayer(aoisLayerRef.current);
      aoisLayerRef.current = null;
    }

    if (showExtent) {
      const extentLayer = L.geoJSON(NAMPULA_EXTENT_GEOJSON, {
        style: {
          color: '#38BDF8',
          weight: 2,
          dashArray: '6 5',
          fillColor: '#0F766E',
          fillOpacity: 0.08,
        },
        onEachFeature: (feature, layer) => {
          const props = feature.properties as NampulaFeatureProperties;
          layer.bindPopup(
            `<div style="min-width:190px">
              <div style="font-weight:700;color:#0F172A;margin-bottom:4px">${props.name[lang]}</div>
              <div style="color:#475569;margin-bottom:6px">${props.detail[lang]}</div>
              <div style="font-family:monospace;font-size:11px;color:#0F766E">${props.sensors}</div>
            </div>`
          );
        },
      }).addTo(map);
      extentLayerRef.current = extentLayer;
    }

    if (showAois) {
      const aoisLayer = L.geoJSON(NAMPULA_AOIS_GEOJSON, {
        style: {
          color: '#10B981',
          weight: 2.2,
          fillColor: '#10B981',
          fillOpacity: 0.28,
        },
        onEachFeature: (feature, layer) => {
          const props = feature.properties as NampulaFeatureProperties;
          layer.bindPopup(
            `<div style="min-width:195px">
              <div style="font-weight:700;color:#0F172A;margin-bottom:4px">${props.name[lang]}</div>
              <div style="color:#475569;margin-bottom:6px">${props.detail[lang]}</div>
              <div style="font-family:monospace;font-size:11px;color:#0F766E">${props.sensors}</div>
            </div>`
          );
        },
      }).addTo(map);
      aoisLayerRef.current = aoisLayer;
    }
  }, [lang, showExtent, showAois]);

  return (
    <section id="showcase" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0F766E] dark:text-emerald-400">
              <Satellite className="h-3.5 w-3.5" />
              <span>{showcase.eyebrow}</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {showcase.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {showcase.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="w-full font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 lg:w-auto lg:pr-1 dark:text-slate-400">
              {showcase.codeLinksLabel}
            </span>
            <a
              href="https://github.com/eichfussl/nampula-cropland-mapping"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-[#0F766E] hover:text-[#0F766E] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
            >
              <Github className="h-3.5 w-3.5" />
              <span>nampula-cropland-mapping</span>
              <ExternalLink className="h-3 w-3 text-slate-400" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Interactive Leaflet Satellite Map */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => setBasemap('satellite')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    basemap === 'satellite'
                      ? 'bg-[#0F172A] text-white dark:bg-emerald-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <Satellite className="h-3.5 w-3.5" />
                  <span>{showcase.basemapSat}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBasemap('light')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    basemap === 'light'
                      ? 'bg-[#0F172A] text-white dark:bg-emerald-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  <MapIcon className="h-3.5 w-3.5" />
                  <span>{showcase.basemapLight}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowExtent((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    showExtent
                      ? 'border-sky-400/60 bg-sky-50 text-sky-900 dark:border-sky-400/40 dark:bg-sky-500/15 dark:text-sky-300'
                      : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-sky-500" />
                  <span>{showcase.layerExtent}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAois((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    showAois
                      ? 'border-emerald-400/60 bg-emerald-50 text-emerald-900 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                      : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>{showcase.layerAois}</span>
                </button>
              </div>
            </div>

            <div className="relative h-[380px] w-full sm:h-[440px]">
              <div ref={mapContainerRef} className="h-full w-full" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
                  <Layers className="h-3.5 w-3.5 text-[#0F766E] dark:text-emerald-400" />
                  {showcase.legendTitle}:
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-3.5 rounded-xs border border-dashed border-sky-500 bg-sky-500/15" />
                  {showcase.legendExtent}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-3.5 rounded-xs border border-emerald-500 bg-emerald-500/35" />
                  {showcase.legendAois}
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                15.12°S, 39.27°E
              </span>
            </div>
          </div>

          {/* Companion Results & Methodology Panel */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/80">
            <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50/80 p-1.5 dark:border-slate-800 dark:bg-slate-950/60">
              {(
                [
                  ['signal', showcase.tabs.signal],
                  ['pipeline', showcase.tabs.pipeline],
                  ['outputs', showcase.tabs.outputs],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`rounded-lg px-2 py-2 text-xs font-semibold transition-colors ${
                    activeTab === key
                      ? 'bg-white text-[#0F172A] shadow-2xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              {activeTab === 'signal' && (
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300">
                    <Sparkles className="h-3 w-3 text-[#C26D3A] dark:text-amber-400" />
                    <span>{showcase.schematicBadge}</span>
                  </div>

                  <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                    {showcase.signalTitle}
                  </h3>

                  {/* Schematic Multi-Sensor Time-Series SVG Chart */}
                  <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-[#0B1320] p-3.5">
                    <svg
                      viewBox="0 0 340 175"
                      className="h-44 w-full"
                      role="img"
                      aria-label={showcase.signalTitle}
                    >
                      {/* Dry season window highlight */}
                      <rect
                        x="130"
                        y="18"
                        width="135"
                        height="128"
                        fill="#10B981"
                        fillOpacity="0.1"
                        rx="4"
                      />
                      <text x="148" y="30" fill="#34D399" fontSize="8.5" fontFamily="monospace">
                        DRY-SEASON FLOODPLAIN CROPS
                      </text>

                      {/* Axes */}
                      <g stroke="#334155" strokeWidth="1">
                        <line x1="32" y1="20" x2="32" y2="146" />
                        <line x1="32" y1="146" x2="325" y2="146" />
                        <line x1="32" y1="62" x2="325" y2="62" strokeDasharray="3 3" strokeOpacity="0.5" />
                        <line x1="32" y1="104" x2="325" y2="104" strokeDasharray="3 3" strokeOpacity="0.5" />
                      </g>

                      {/* Rainfed / Natural baseline */}
                      <path
                        d="M36,74 C76,56 105,82 145,112 C185,134 225,136 268,128 C295,118 312,92 322,74"
                        fill="none"
                        stroke="#64748B"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />

                      {/* Active Floodplain Cropland S2 NDVI */}
                      <path
                        d="M36,108 C70,118 102,120 135,98 C168,62 204,42 238,54 C272,68 296,105 322,116"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="2.6"
                      />

                      {/* Sentinel-1 SAR VH Moisture Proxy */}
                      <path
                        d="M36,52 C72,44 106,56 142,84 C178,108 214,96 248,92 C282,88 302,68 322,56"
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="2"
                      />

                      {/* Month labels */}
                      <g fill="#94A3B8" fontSize="9" fontFamily="monospace">
                        <text x="34" y="162">Jan</text>
                        <text x="84" y="162">Mar</text>
                        <text x="134" y="162">May</text>
                        <text x="184" y="162">Jul</text>
                        <text x="234" y="162">Sep</text>
                        <text x="284" y="162">Nov</text>
                      </g>
                    </svg>

                    <div className="mt-2 flex flex-wrap gap-3 border-t border-slate-800 pt-2 font-mono text-[10px] text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-0.5 w-3 bg-emerald-400" />
                        S2 NDVI (Active Floodplain)
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-0.5 w-3 bg-sky-400" />
                        S1 VH Backscatter
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-0.5 w-3 border-t border-dashed border-slate-400" />
                        Rainfed / Savanna
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {showcase.signalCaption}
                  </p>
                </div>
              )}

              {activeTab === 'pipeline' && (
                <div className="space-y-3">
                  {showcase.pipelineSteps.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 dark:border-slate-700/80 dark:bg-slate-800/50"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="rounded-md bg-[#0F172A] px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-400 dark:bg-slate-950">
                          {item.step}
                        </span>
                        <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'outputs' && (
                <div className="space-y-3">
                  {showcase.outputsList.map((out) => (
                    <div
                      key={out.title}
                      className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 dark:border-slate-700/80 dark:bg-slate-800/50"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#0F766E]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F766E] dark:bg-emerald-400/15 dark:text-emerald-300">
                          <Award className="h-3 w-3" />
                          {out.badge}
                        </span>
                      </div>
                      <h4 className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                        {out.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {out.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <p className="mt-4 border-t border-slate-100 pt-3 font-mono text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
                {showcase.schematicNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
