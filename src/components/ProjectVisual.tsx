import type { ProjectVisualType } from '../data/projects';

interface ProjectVisualProps {
  visualType: ProjectVisualType;
  image?: string;
  alt: string;
  className?: string;
}

export function ProjectVisual({ visualType, image, alt, className = '' }: ProjectVisualProps) {
  if (image) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        <img src={image} alt={alt} className="h-full w-full object-cover" loading="lazy" />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#0B1320] ${className}`}
      role="img"
      aria-label={alt}
    >
      {visualType === 'floodplain' && (
        <svg viewBox="0 0 400 200" className="h-full w-full">
          <rect width="400" height="200" fill="#0B1320" />
          <g stroke="#1E293B" strokeWidth="1">
            <line x1="0" y1="50" x2="400" y2="50" />
            <line x1="0" y1="100" x2="400" y2="100" />
            <line x1="0" y1="150" x2="400" y2="150" />
            <line x1="100" y1="0" x2="100" y2="200" />
            <line x1="200" y1="0" x2="200" y2="200" />
            <line x1="300" y1="0" x2="300" y2="200" />
          </g>
          <path
            d="M0,138 C75,105 130,150 205,105 C275,62 325,95 400,52 L400,96 C320,136 270,112 205,146 C130,185 75,145 0,174 Z"
            fill="#0F766E"
            fillOpacity="0.48"
          />
          <polygon points="88,124 128,114 136,134 96,144" fill="#10B981" fillOpacity="0.72" />
          <polygon points="168,104 214,90 226,112 178,124" fill="#10B981" fillOpacity="0.82" />
          <polygon points="256,80 308,68 316,88 264,98" fill="#C26D3A" fillOpacity="0.78" />
          <path
            d="M0,156 C75,122 130,166 205,122 C275,80 325,112 400,72"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <text x="16" y="26" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            S1 SAR + S2 MSI · NAMPULA FLOODPLAINS
          </text>
        </svg>
      )}

      {visualType === 'sen4moz' && (
        <svg viewBox="0 0 400 200" className="h-full w-full">
          <rect width="400" height="200" fill="#0B1320" />
          {/* Protected conservation area boundary */}
          <path
            d="M42,48 L225,38 L335,78 L352,162 L145,172 L56,138 Z"
            fill="#0F766E"
            fillOpacity="0.16"
            stroke="#2DD4BF"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          {/* Shifting cultivation active & fallow patches */}
          <rect x="92" y="76" width="38" height="26" rx="4" fill="#C26D3A" fillOpacity="0.72" />
          <rect x="144" y="96" width="34" height="24" rx="4" fill="#10B981" fillOpacity="0.68" />
          <rect x="208" y="68" width="44" height="28" rx="4" fill="#C26D3A" fillOpacity="0.62" />
          <rect x="256" y="112" width="38" height="26" rx="4" fill="#F59E0B" fillOpacity="0.58" />
          <rect x="166" y="132" width="36" height="22" rx="4" fill="#10B981" fillOpacity="0.48" />
          {/* QField transect markers */}
          <circle cx="111" cy="89" r="3.5" fill="#F8FAFC" stroke="#0B1320" strokeWidth="1.5" />
          <circle cx="230" cy="82" r="3.5" fill="#F8FAFC" stroke="#0B1320" strokeWidth="1.5" />
          <circle cx="275" cy="125" r="3.5" fill="#F8FAFC" stroke="#0B1320" strokeWidth="1.5" />
          <text x="16" y="24" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            SEN4MOZ · SHIFTING CULTIVATION · S1/S2
          </text>
        </svg>
      )}

      {visualType === 'gfm' && (
        <svg viewBox="0 0 400 200" className="h-full w-full">
          <rect width="400" height="200" fill="#0B1320" />
          {/* Patch embeddings grid */}
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4].map((col) => {
              const x = 36 + col * 32;
              const y = 42 + row * 30;
              const active = (row + col) % 3 === 0;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width="26"
                  height="24"
                  rx="4"
                  fill={active ? '#10B981' : '#0F766E'}
                  fillOpacity={active ? 0.65 : 0.28}
                  stroke="#34D399"
                  strokeOpacity="0.45"
                />
              );
            })
          )}
          {/* Latent vector projection */}
          <path d="M204 102 L248 102" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="298" cy="78" r="18" fill="#0F766E" fillOpacity="0.45" stroke="#2DD4BF" />
          <circle cx="328" cy="116" r="22" fill="#C26D3A" fillOpacity="0.45" stroke="#F59E0B" />
          <circle cx="282" cy="134" r="14" fill="#10B981" fillOpacity="0.55" stroke="#34D399" />
          <text x="16" y="26" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            GFM LATENT EMBEDDINGS · ZAMBEZIA
          </text>
        </svg>
      )}

      {visualType === 'datacube' && (
        <svg viewBox="0 0 400 200" className="h-full w-full">
          <rect width="400" height="200" fill="#0B1320" />
          {/* Stacked 3D Cube Slices */}
          {[0, 1, 2, 3].map((i) => {
            const offset = i * 22;
            const colors = ['#38BDF8', '#0F766E', '#10B981', '#C26D3A'];
            return (
              <polygon
                key={i}
                points={`${110 + offset * 0.4},${136 - offset} ${250 + offset * 0.4},${136 - offset} ${286 + offset * 0.4},${104 - offset} ${146 + offset * 0.4},${104 - offset}`}
                fill={colors[i]}
                fillOpacity="0.24"
                stroke={colors[i]}
                strokeWidth="1.5"
              />
            );
          })}
          <text x="16" y="26" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            XARRAY · DASK · STAC · COG/ZARR
          </text>
        </svg>
      )}

      {visualType === 'lidar' && (
        <svg viewBox="0 0 400 200" className="h-full w-full">
          <rect width="400" height="200" fill="#0B1320" />
          <line x1="24" y1="162" x2="376" y2="162" stroke="#334155" strokeWidth="1.5" />
          {/* Canopy height bars & point cloud */}
          {[
            48, 56, 78, 108, 124, 118, 92, 64, 54, 72, 98, 134, 142, 128, 86, 60, 52, 66, 84,
            70,
          ].map((h, idx) => {
            const x = 36 + idx * 17;
            return (
              <g key={idx}>
                <line
                  x1={x}
                  y1={160}
                  x2={x}
                  y2={160 - h * 0.72}
                  stroke="#0F766E"
                  strokeOpacity="0.45"
                  strokeWidth="3"
                />
                <circle
                  cx={x}
                  cy={160 - h * 0.72}
                  r="3"
                  fill={h > 100 ? '#34D399' : h > 70 ? '#2DD4BF' : '#F59E0B'}
                />
                <circle
                  cx={x + 2}
                  cy={160 - h * 0.48}
                  r="2"
                  fill="#94A3B8"
                  fillOpacity="0.65"
                />
              </g>
            );
          })}
          <text x="16" y="26" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            3D LIDAR + PLANETSCOPE EBI FUSION
          </text>
        </svg>
      )}

      {visualType === 'webgis' && (
        <svg viewBox="0 0 400 200" className="h-full w-full">
          <rect width="400" height="200" fill="#0B1320" />
          {/* Street / park polygons */}
          <path d="M20,165 L140,45 L380,95" stroke="#1E293B" strokeWidth="6" fill="none" />
          <path d="M60,30 L215,175" stroke="#1E293B" strokeWidth="5" fill="none" />
          <polygon
            points="105,78 168,62 184,104 126,120"
            fill="#10B981"
            fillOpacity="0.38"
            stroke="#34D399"
            strokeWidth="1.5"
          />
          <polygon
            points="220,92 294,84 308,136 232,144"
            fill="#0F766E"
            fillOpacity="0.42"
            stroke="#2DD4BF"
            strokeWidth="1.5"
          />
          <circle cx="146" cy="92" r="5" fill="#F59E0B" stroke="#0B1320" strokeWidth="2" />
          <circle cx="264" cy="112" r="5" fill="#34D399" stroke="#0B1320" strokeWidth="2" />
          <text x="16" y="26" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            OGC WMS/WFS · LEAFLET · POSTGIS
          </text>
        </svg>
      )}
    </div>
  );
}
