# Project Visuals & Spatial Assets

Drop your own maps, classification figures, poster exports, or GeoJSON overlays in this folder so they are served directly from `/assets/projects/<filename>`.

## How to Wire Your Real Results

1. Place your files in this directory, for example:
   - `public/assets/projects/nampula-cropland-map.png`
   - `public/assets/projects/sen4moz-lps2025-poster.jpg`
   - `public/assets/projects/nampula-floodplains.geojson`
2. Open `src/data/projects.ts` and update the corresponding project entry:
   - Set `image: '/assets/projects/nampula-cropland-map.png'` to replace the schematic card artwork with your real result figure.
   - Add items to `figures: [...]` to display full-resolution figures inside the project detail modal and the Featured Nampula Showcase gallery.
   - Optionally replace or extend `NAMPULA_AOIS` (or pass a `geojsonPath`) with your exported GeoJSON study boundaries (WGS84 / EPSG:4326).

> Note: Keep file sizes web-friendly (ideally under ~1–2 MB per image/GeoJSON) for fast loading on GitHub Pages.
