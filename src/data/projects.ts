import type { Language } from '../context/LanguageContext';

export type ProjectCategory =
  | 'Earth Observation'
  | 'Data Cubes & Cloud'
  | 'GeoAI & ML'
  | 'Web-GIS';

export type ProjectVisualType =
  | 'floodplain'
  | 'sen4moz'
  | 'gfm'
  | 'datacube'
  | 'lidar'
  | 'webgis';

export interface ProjectFigure {
  src: string;
  caption: Record<Language, string>;
}

export interface ProjectLink {
  label: Record<Language, string>;
  url: string;
  kind: 'github' | 'paper' | 'demo';
}

export interface Project {
  id: string;
  category: ProjectCategory;
  visualType: ProjectVisualType;
  coords: string;
  regionLabel: Record<Language, string>;
  period: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  summary: Record<Language, string>;
  methodology: Record<Language, string[]>;
  outcomes: Record<Language, string[]>;
  sensors: string[];
  stack: string[];
  /** Optional relative URL under /assets/projects/... once you add your own map/figure */
  image?: string;
  /** Optional gallery figures for the modal */
  figures?: ProjectFigure[];
  /** Optional repository, paper, or demo links */
  links?: ProjectLink[];
  /** Show interactive-style system architecture diagram inside modal */
  hasArchitectureDiagram?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 'nampula-floodplains',
    category: 'Earth Observation',
    visualType: 'floodplain',
    coords: '15.12° S, 39.27° E',
    regionLabel: {
      en: 'Nampula, Mozambique',
      de: 'Nampula, Mosambik',
    },
    period: '2022 – Present',
    title: {
      en: 'Floodplain Cropland Mapping in Northern Mozambique',
      de: 'Kartierung aktiver Ackerflächen in Auen Nord-Mosambiks',
    },
    subtitle: {
      en: 'B.Sc. Thesis (1.5) · Extended Manuscript Under Review',
      de: 'B.Sc.-Arbeit (1,5) · Erweitertes Manuskript (Under Review)',
    },
    summary: {
      en: 'Multi-sensor Sentinel-1 SAR and Sentinel-2 optical time-series workflow mapping active dry-season floodplain croplands in Nampula Province — developed in my B.Sc. thesis and extended into a manuscript currently under peer review.',
      de: 'Multi-Sensor-Workflow aus Sentinel-1-SAR- und Sentinel-2-Zeitreihen zur Kartierung aktiver Trockenzeit-Ackerflächen in der Provinz Nampula — entstanden aus meiner B.Sc.-Arbeit und erweitert zu einem Manuskript im Peer-Review.',
    },
    methodology: {
      en: [
        'Harmonized Sentinel-1 VV/VH backscatter and cloud-masked Sentinel-2 optical indices across wet-to-dry recession cycles in Google Earth Engine, Python, and R.',
        'Derived seasonal phenological and moisture metrics separating active floodplain croplands from natural riparian wetlands and rainfed uplands.',
        'Extended the original B.Sc. workflow with refined temporal features and validation across Northern Mozambique for journal publication.',
      ],
      de: [
        'Harmonisierung von Sentinel-1 VV/VH-Rückstreuung und wolkenmaskierten optischen Sentinel-2-Indizes über Regen- und Trockenzeiten in Google Earth Engine, Python und R.',
        'Ableitung saisonaler phänologischer und Feuchtigkeitsmetriken zur Abgrenzung aktiver Auen-Ackerflächen von natürlichen Feuchtgebieten.',
        'Erweiterung des B.Sc.-Workflows mit verfeinerten Zeitreihen-Metriken und Validierung über Nord-Mosambik für die Fachpublikation.',
      ],
    },
    outcomes: {
      en: [
        'B.Sc. thesis awarded grade 1.5 at Humboldt-Universität zu Berlin (2022).',
        'Extended workflow and manuscript currently under peer review.',
        'Reproducible workflow code published on GitHub.',
      ],
      de: [
        'B.Sc.-Abschlussarbeit mit Note 1,5 an der Humboldt-Universität zu Berlin (2022).',
        'Erweiterter Workflow und Manuskript befinden sich aktuell im Peer-Review.',
        'Reproduzierbarer Workflow-Code öffentlich auf GitHub dokumentiert.',
      ],
    },
    sensors: ['Sentinel-1 SAR', 'Sentinel-2 MSI'],
    stack: ['Google Earth Engine', 'Python', 'R', 'QGIS'],
    links: [
      {
        label: {
          en: 'Nampula Cropland Mapping',
          de: 'Nampula Cropland Mapping',
        },
        url: 'https://github.com/eichfussl/nampula-cropland-mapping',
        kind: 'github',
      },
    ],
  },
  {
    id: 'sen4moz',
    category: 'Earth Observation',
    visualType: 'sen4moz',
    coords: 'Maputo · Gilé · Niassa',
    regionLabel: {
      en: 'Conservation Areas, Mozambique',
      de: 'Schutzgebiete, Mosambik',
    },
    period: '2024 – 2026',
    title: {
      en: 'SEN4MOZ: Shifting Cultivation Dynamics in Mozambique',
      de: 'SEN4MOZ: Wanderfeldbau-Dynamiken in Schutzgebieten Mosambiks',
    },
    subtitle: {
      en: 'ESA EO Africa · HU Berlin EO Lab & UEM Maputo',
      de: 'ESA EO Africa · HU Berlin EO Lab & UEM Maputo',
    },
    summary: {
      en: 'Copernicus Sentinel-1 and Sentinel-2 time-series mapping of shifting cultivation dynamics across conservation landscapes in Mozambique (Maputo National Park, Gilé National Park, and Niassa Special Reserve).',
      de: 'Kartierung von Wanderfeldbau-Dynamiken (Shifting Cultivation) mit Copernicus-Sentinel-1/2-Zeitreihen in Schutzgebieten Mosambiks (Maputo-Nationalpark, Gilé-Nationalpark, Niassa-Reservat).',
    },
    methodology: {
      en: [
        'Built cloud-based Sentinel-1/2 and PlanetScope Data Cube workflows (FORCE, Google Earth Engine, Python, R) to capture clearing, cultivation, and fallow cycles.',
        'Tested workflow transferability across three contrasting conservation landscapes (Maputo NP, Gilé NP, Niassa Special Reserve) with Universidade Eduardo Mondlane.',
        'Conducted in-situ QField reference data collection during the October 2025 fieldwork campaign in Mozambique.',
      ],
      de: [
        'Aufbau cloudbasierter Sentinel-1/2- und PlanetScope-Data-Cube-Workflows (FORCE, Google Earth Engine, Python, R) zur Erfassung von Rodungs-, Anbau- und Brachezyklen.',
        'Prüfung der Übertragbarkeit über drei Schutzgebietslandschaften (Maputo NP, Gilé NP, Niassa-Reservat) gemeinsam mit der Universidade Eduardo Mondlane.',
        'Erhebung von In-Situ-Referenzdaten mit QField während der Feldkampagne in Mosambik im Oktober 2025.',
      ],
    },
    outcomes: {
      en: [
        'Poster presentation at ESA Living Planet Symposium (LPS) 2025 in Vienna (06/2025).',
        'Completed Mozambique QField validation campaign in October 2025.',
        'Co-authored peer-reviewed English journal article (2026).',
        'Published open dataset and project results on Zenodo (record 19712566).',
      ],
      de: [
        'Posterpräsentation beim ESA Living Planet Symposium (LPS) 2025 in Wien (06/2025).',
        'Durchführung der QField-Feldkampagne in Mosambik im Oktober 2025.',
        'Mitwirkung am englischsprachigen Peer-Review-Fachartikel (2026).',
        'Offener Datensatz und Projektergebnisse auf Zenodo veröffentlicht (Record 19712566).',
      ],
    },
    sensors: ['Sentinel-1 SAR', 'Sentinel-2 MSI', 'PlanetScope'],
    stack: ['FORCE', 'Google Earth Engine', 'Python', 'R', 'QField'],
    links: [
      {
        label: {
          en: 'Sen4Moz Repository',
          de: 'Sen4Moz-Repository',
        },
        url: 'https://github.com/eichfussl/Sen4Moz',
        kind: 'github',
      },
      {
        label: {
          en: 'Zenodo Dataset & Results',
          de: 'Zenodo-Datensatz & Ergebnisse',
        },
        url: 'https://zenodo.org/records/19712566',
        kind: 'paper',
      },
      {
        label: {
          en: 'HU Berlin Project Page',
          de: 'Projektseite (HU Berlin)',
        },
        url: 'https://eolab.geographie.hu-berlin.de/research_projects/sen4moz/',
        kind: 'demo',
      },
    ],
  },
  {
    id: 'zambezia-gfm',
    category: 'GeoAI & ML',
    visualType: 'gfm',
    coords: '16.56° S, 36.61° E',
    regionLabel: {
      en: 'Zambezia, Mozambique',
      de: 'Zambezia, Mosambik',
    },
    period: '2025 – 2027',
    title: {
      en: 'Geospatial Foundation Model Embeddings for Regional Mapping',
      de: 'Geospatial Foundation Model Embeddings für regionale Kartierung',
    },
    subtitle: {
      en: 'M.Sc. Thesis · Universität Leipzig',
      de: 'M.Sc.-Arbeit · Universität Leipzig',
    },
    summary: {
      en: 'Benchmarking Geospatial Foundation Model (GFM) representations for downstream classification and semantic segmentation tasks in Zambezia Province, Mozambique.',
      de: 'Systematische Evaluation von Geospatial Foundation Model (GFM) Embeddings für regionale Klassifikations- und Segmentierungsaufgaben in der Provinz Zambezia (Mosambik).',
    },
    methodology: {
      en: [
        'Extract latent geospatial embeddings from foundation models over multi-temporal Earth Observation chips in Zambezia Province.',
        'Evaluate linear probing and lightweight segmentation heads against task-specific baselines under limited regional label budgets.',
        'Analyze spatial generalization, class separability, and compute trade-offs for operational EO workflows.',
      ],
      de: [
        'Extraktion latenter räumlicher Embeddings aus Foundation Models für multitemporale EO-Kacheln in der Provinz Zambezia.',
        'Vergleich von Linear Probing und kompakten Segmentierungs-Heads gegenüber klassischen Modellen bei begrenzten Trainingsdaten.',
        'Untersuchung räumlicher Generalisierbarkeit, Klassentrennbarkeit und Recheneffizienz.',
      ],
    },
    outcomes: {
      en: [
        'Reproducible benchmarking pipeline in PyTorch for downstream land-cover classification and segmentation.',
        'Supervised by Prof. Dr. P. Rufin & Dr. G. Kramer (expected submission end of 01/2027).',
      ],
      de: [
        'Reproduzierbare Benchmark-Pipeline in PyTorch für Landbedeckungsklassifikation und -segmentierung.',
        'Betreut durch Prof. Dr. P. Rufin & Dr. G. Kramer (Abgabe vorauss. Ende 01/2027).',
      ],
    },
    sensors: ['Multi-Temporal EO', 'Foundation Embeddings'],
    stack: ['Python', 'PyTorch', 'rasterio', 'GDAL', 'Deep Learning'],
  },
  {
    id: 'mudip-codede',
    category: 'Data Cubes & Cloud',
    visualType: 'datacube',
    coords: '52.40° N, 13.22° E',
    regionLabel: {
      en: 'CODE-DE-Lab · Germany',
      de: 'CODE-DE-Lab · Deutschland',
    },
    period: '2023 – Present',
    title: {
      en: 'MuDIP & CODE-DE-Lab Operational EO Data Cubes',
      de: 'MuDIP & operative EO Data Cubes im CODE-DE-Lab',
    },
    subtitle: {
      en: 'Cloud Infrastructure & Agricultural Management · JKI',
      de: 'Cloud-Infrastruktur & Feldmanagement · JKI',
    },
    summary: {
      en: 'Containerized cloud workflows on CODE-DE-Lab (VMs, S3/EOData, Docker) powering agricultural field management with STAC discovery, openEO, xarray/Dask, and COG/Zarr.',
      de: 'Containerisierte Cloud-Workflows im CODE-DE-Lab (VMs, S3/EOData, Docker) für landwirtschaftliches Feldmanagement mit STAC, openEO, xarray/Dask sowie COG/Zarr.',
    },
    methodology: {
      en: [
        'Automated Sentinel-1/2 discovery and lazy data cube assembly via STAC APIs (rstac), gdalcubes, xarray, rioxarray, and distributed Dask workers.',
        'Standardized cloud-native output formats (Cloud Optimized GeoTIFF & Zarr) deployed inside reproducible Docker containers on CODE-DE-Lab VMs.',
        'Evaluated openEO processing graphs alongside custom Python/R pipelines for scalable agricultural monitoring.',
      ],
      de: [
        'Automatisierte Sentinel-1/2-Suche und Lazy-Data-Cube-Erzeugung via STAC-APIs (rstac), gdalcubes, xarray, rioxarray und Dask.',
        'Standardisierte Cloud-Native-Ausgabeformate (COG & Zarr) in reproduzierbaren Docker-Containern auf CODE-DE-Lab-VMs.',
        'Kombination von openEO-Prozessketten und maßgeschneiderten Python/R-Pipelines für skalierbares Agrarmonitoring.',
      ],
    },
    outcomes: {
      en: [
        'Operational cloud pipelines delivering robust geodata products across German agricultural test regions.',
        'Comprehensive workflow documentation and onboarding/supervision of interns in an interdisciplinary team.',
      ],
      de: [
        'Operative Cloud-Pipelines zur Bereitstellung robuster Geodatenprodukte für landwirtschaftliche Regionen.',
        'Nachhaltige Workflow-Dokumentation und fachliche Anleitung von Praktikant:innen.',
      ],
    },
    sensors: ['Sentinel-1 SAR', 'Sentinel-2 MSI', 'S3 / EOData'],
    stack: ['CODE-DE-Lab', 'Docker', 'xarray', 'Dask', 'openEO', 'STAC', 'COG / Zarr'],
    hasArchitectureDiagram: true,
  },
  {
    id: 'fubioo-biodiversity',
    category: 'Earth Observation',
    visualType: 'lidar',
    coords: '52.40° N, 13.22° E',
    regionLabel: {
      en: 'Brandenburg / Permanent Crops · DE',
      de: 'Brandenburg / Dauerkulturen · DE',
    },
    period: '2021 – Present',
    title: {
      en: 'FUBIOO Multimodal LiDAR & PlanetScope Biodiversity',
      de: 'FUBIOO: Multimodale LiDAR- & PlanetScope-Biodiversität',
    },
    subtitle: {
      en: 'JKI FUBIOO Project & B.Eng. Thesis (BHT Berlin)',
      de: 'JKI-Projekt FUBIOO & B.Eng.-Arbeit (BHT Berlin)',
    },
    summary: {
      en: 'Fusing 3D LiDAR point clouds, high-resolution orthophotos, and PlanetScope time series (EBI) to quantify vegetation structure and classify permanent crop landscapes.',
      de: 'Multimodale Fusion von 3D-LiDAR-Punktwolken, Orthofotos und PlanetScope-Zeitreihen (EBI) zur Quantifizierung von Vegetationsstruktur und Klassifizierung in Dauerkulturregionen.',
    },
    methodology: {
      en: [
        'Extracted vertical structural metrics and spatial heterogeneity indices from multi-temporal LiDAR point clouds.',
        'Fused structural parameters with PlanetScope Enhanced Bloom Index (EBI) time series and high-resolution orthophotos.',
        'Built resilient ML classification pipelines handling heterogeneous input data quality and GNSS-verified field plots.',
      ],
      de: [
        'Extraktion vertikaler Strukturmetriken und räumlicher Heterogenitätsindizes aus multitemporalen LiDAR-Punktwolken.',
        'Fusion der Strukturparameter mit PlanetScope-Zeitreihen (EBI) und hochauflösenden Orthofotos.',
        'Entwicklung robuster ML-Klassifizierungspipelines bei heterogener Datenqualität sowie GNSS-gestützter Feldreferenzen.',
      ],
    },
    outcomes: {
      en: [
        'Operational multimodal ML workflows supporting biodiversity monitoring in permanent crop regions at JKI.',
        'B.Eng. thesis at BHT Berlin (2023) establishing structural heterogeneity links to plant community diversity.',
      ],
      de: [
        'Stabile multimodale ML-Workflows für das Biodiversitätsmonitoring in Dauerkulturregionen am JKI.',
        'B.Eng.-Abschlussarbeit an der BHT Berlin (2023) zu Struktur- und Heterogenitätsparametern von Pflanzengemeinschaften.',
      ],
    },
    sensors: ['LiDAR Point Clouds', 'Orthophotos', 'PlanetScope'],
    stack: ['Python', 'R', 'scikit-learn', 'GDAL', 'GNSS', 'QGIS'],
  },
  {
    id: 'berlin-parks-webgis',
    category: 'Web-GIS',
    visualType: 'webgis',
    coords: '52.52° N, 13.41° E',
    regionLabel: {
      en: 'Berlin, Germany',
      de: 'Berlin, Deutschland',
    },
    period: '2020 – 2022',
    title: {
      en: 'Berlin Parks Interactive Web-GIS & Urban Climate',
      de: 'Berlin Parks Web-GIS & urbane Klimadatenanalyse',
    },
    subtitle: {
      en: 'GreenEquityHEALTH · Humboldt-Universität zu Berlin',
      de: 'GreenEquityHEALTH · Humboldt-Universität zu Berlin',
    },
    summary: {
      en: 'User-centered interactive ArcGIS Online Web-GIS platform ("Berlin Parks") paired with spatial analysis of long-term urban meteorological datasets.',
      de: 'Nutzerorientierte Aufbereitung interaktiver ArcGIS Online Web-GIS-Anwendungen („Berlin Parks“) sowie Raumanalyse meteorologischer Langzeitdaten.',
    },
    methodology: {
      en: [
        'Structured urban green-space attributes and accessibility indicators into clean interactive ArcGIS Online web maps and dashboards.',
        'Maintained research group web presence and translated spatial health findings into public-facing interactive map views.',
        'Processed long-term meteorological station records to evaluate spatial thermal patterns across urban neighborhoods.',
      ],
      de: [
        'Aufbereitung urbaner Grünflächen- und Erreichbarkeitsindikatoren in interaktiven ArcGIS-Online-Karten und Web-Tools.',
        'Pflege der Institutswebseiten und nutzerfreundliche Kommunikation räumlicher Gesundheits- und Umweltindikatoren.',
        'Räumliche Auswertung meteorologischer Langzeitdaten im Berliner Stadtgebiet.',
      ],
    },
    outcomes: {
      en: [
        'Publicly accessible interactive Web-GIS experience communicating urban green equity across Berlin.',
        'Foundation for subsequent OGC (GeoServer, WMS/WFS), Leaflet, OpenLayers, and PostGIS Web-GIS engineering.',
      ],
      de: [
        'Öffentlich zugängliches interaktives Web-GIS zur Vermittlung urbaner Grünflächenversorgung in Berlin.',
        'Basis für spätere Web-GIS-Entwicklung mit GeoServer (WMS/WFS), Leaflet, OpenLayers und PostGIS.',
      ],
    },
    sensors: ['Urban Green Cadastre', 'Meteorological Time Series'],
    stack: ['ArcGIS Online', 'Leaflet', 'GeoServer', 'PostgreSQL / PostGIS', 'HTML / JS'],
  },
];

export type StudySiteCategory = 'field' | 'work' | 'conference';

export interface StudySite {
  id: string;
  lat: number;
  lng: number;
  category: StudySiteCategory;
  name: Record<Language, string>;
  role: Record<Language, string>;
  description: Record<Language, string>;
  projectId?: string;
}

export const STUDY_SITES: StudySite[] = [
  {
    id: 'site-nampula',
    lat: -15.1165,
    lng: 39.2666,
    category: 'field',
    name: {
      en: 'Nampula Province, Mozambique',
      de: 'Provinz Nampula, Mosambik',
    },
    role: {
      en: 'B.Sc. Thesis (1.5) & Manuscript Under Review',
      de: 'B.Sc.-Arbeit (1,5) & Manuskript (Under Review)',
    },
    description: {
      en: 'Sentinel-1/2 floodplain cropland mapping in Northern Mozambique; extended workflow currently under peer review.',
      de: 'Sentinel-1/2-Kartierung aktiver Auen-Ackerflächen in Nord-Mosambik; erweiterter Workflow aktuell im Peer-Review.',
    },
    projectId: 'nampula-floodplains',
  },
  {
    id: 'site-sen4moz',
    lat: -26.42,
    lng: 32.78,
    category: 'field',
    name: {
      en: 'Maputo NP, Gilé NP & Niassa (SEN4MOZ)',
      de: 'Maputo NP, Gilé NP & Niassa (SEN4MOZ)',
    },
    role: {
      en: 'ESA EO Africa SEN4MOZ · Fieldwork (10/2025)',
      de: 'ESA EO Africa SEN4MOZ · Feldarbeit (10/2025)',
    },
    description: {
      en: 'Shifting cultivation dynamics mapping across Mozambican conservation areas with HU Berlin EO Lab, UEM Maputo, and QField in-situ validation.',
      de: 'Kartierung von Wanderfeldbau-Dynamiken in mosambikanischen Schutzgebieten mit HU Berlin EO Lab, UEM Maputo und QField-Validierung.',
    },
    projectId: 'sen4moz',
  },
  {
    id: 'site-zambezia',
    lat: -16.5639,
    lng: 36.6094,
    category: 'field',
    name: {
      en: 'Zambezia Province, Mozambique',
      de: 'Provinz Zambezia, Mosambik',
    },
    role: {
      en: 'M.Sc. Thesis Study Area (Univ. Leipzig)',
      de: 'Untersuchungsgebiet M.Sc.-Arbeit (Univ. Leipzig)',
    },
    description: {
      en: 'Benchmarking Geospatial Foundation Model embeddings for regional classification and segmentation tasks.',
      de: 'Evaluation von Geospatial Foundation Model Embeddings für regionale Klassifikations- und Segmentierungsaufgaben.',
    },
    projectId: 'zambezia-gfm',
  },
  {
    id: 'site-kleinmachnow',
    lat: 52.4036,
    lng: 13.2194,
    category: 'work',
    name: {
      en: 'Kleinmachnow / Brandenburg, Germany',
      de: 'Kleinmachnow / Brandenburg',
    },
    role: {
      en: 'Julius Kühn-Institut (JKI) · FUBIOO & MuDIP',
      de: 'Julius Kühn-Institut (JKI) · FUBIOO & MuDIP',
    },
    description: {
      en: 'GIS Development Engineer building CODE-DE-Lab EO pipelines, LiDAR/orthophoto fusion, and GNSS field campaigns across Brandenburg.',
      de: 'GIS-Entwickler für CODE-DE-Lab-Pipelines, LiDAR/Orthofoto-Fusion sowie hochpräzise GNSS-Feldkampagnen in Brandenburg.',
    },
    projectId: 'mudip-codede',
  },
  {
    id: 'site-berlin',
    lat: 52.52,
    lng: 13.405,
    category: 'work',
    name: {
      en: 'Berlin, Germany',
      de: 'Berlin, Deutschland',
    },
    role: {
      en: 'HU Berlin EO Lab, GreenEquityHEALTH & BHT Berlin',
      de: 'HU Berlin EO Lab, GreenEquityHEALTH & BHT Berlin',
    },
    description: {
      en: 'Home base: multi-sensor EO research, R programming tutorials, Berlin Parks Web-GIS, B.Eng. Geoinformation, and B.Sc. Geography.',
      de: 'Lebens- und Arbeitsmittelpunkt: EO-Forschung, R-Tutorien, Berlin Parks Web-GIS, B.Eng. Geoinformation und B.Sc. Geografie.',
    },
    projectId: 'berlin-parks-webgis',
  },
  {
    id: 'site-leipzig',
    lat: 51.3397,
    lng: 12.3731,
    category: 'work',
    name: {
      en: 'Leipzig, Germany',
      de: 'Leipzig, Deutschland',
    },
    role: {
      en: 'Universität Leipzig · M.Sc. Earth System Data Science',
      de: 'Universität Leipzig · M.Sc. Earth System Data Science',
    },
    description: {
      en: 'Graduate studies in EO Data Science, spatiotemporal modeling, research data management, and deep learning.',
      de: 'Masterstudium in EO Data Science, raumzeitlicher Datenanalyse, Research Data Management und Deep Learning.',
    },
    projectId: 'zambezia-gfm',
  },
  {
    id: 'site-vienna',
    lat: 48.2082,
    lng: 16.3738,
    category: 'conference',
    name: {
      en: 'Vienna, Austria',
      de: 'Wien, Österreich',
    },
    role: {
      en: 'ESA Living Planet Symposium (06/2025)',
      de: 'ESA Living Planet Symposium (06/2025)',
    },
    description: {
      en: 'Presented poster on ESA EO Africa SEN4MOZ shifting cultivation mapping results.',
      de: 'Posterpräsentation zu Wanderfeldbau-Ergebnissen des ESA-EO-Africa-Projekts SEN4MOZ.',
    },
    projectId: 'sen4moz',
  },
  {
    id: 'site-abidjan',
    lat: 5.3599,
    lng: -4.0083,
    category: 'conference',
    name: {
      en: 'Abidjan, Côte d’Ivoire',
      de: 'Abidjan, Elfenbeinküste',
    },
    role: {
      en: 'EO Africa Cloud Computing Workshop (03/2025)',
      de: 'EO Africa Cloud-Computing-Workshop (03/2025)',
    },
    description: {
      en: 'Cloud Computing and Algorithms for EO Analyses Workshop hosted by the EO Africa R&D Facility.',
      de: 'Workshop „Cloud Computing and Algorithms for EO Analyses“ der EO Africa R&D Facility.',
    },
  },
];

export interface NampulaFeatureProperties {
  id: string;
  kind: 'extent' | 'aoi';
  name: Record<Language, string>;
  detail: Record<Language, string>;
  sensors: string;
}

export const NAMPULA_EXTENT_GEOJSON: GeoJSON.FeatureCollection<
  GeoJSON.Polygon,
  NampulaFeatureProperties
> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        id: 'nampula-study-extent',
        kind: 'extent',
        name: {
          en: 'Northern Mozambique / Nampula Study Frame',
          de: 'Untersuchungsrahmen Nord-Mosambik / Nampula',
        },
        detail: {
          en: 'Regional Sentinel-1/2 tile frame covering coastal-to-inland river basins.',
          de: 'Regionaler Sentinel-1/2-Kachelrahmen vom Küstenhinterland bis zu den Flusseinzugsgebieten.',
        },
        sensors: 'Sentinel-1 GRD · Sentinel-2 L2A',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [37.9, -15.95],
            [40.65, -15.95],
            [40.65, -13.65],
            [37.9, -13.65],
            [37.9, -15.95],
          ],
        ],
      },
    },
  ],
};

export const NAMPULA_AOIS_GEOJSON: GeoJSON.FeatureCollection<
  GeoJSON.Polygon,
  NampulaFeatureProperties
> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        id: 'monapo-basin',
        kind: 'aoi',
        name: {
          en: 'Monapo River Floodplain Corridor',
          de: 'Auen-Korridor Monapo-Fluss',
        },
        detail: {
          en: 'Representative alluvial corridor with dry-season recession cropping and mixed smallholder plots.',
          de: 'Repräsentativer Schwemmland-Korridor mit Trockenzeit-Ackerbau und kleinbäuerlichen Parzellen.',
        },
        sensors: 'S1 VV/VH + S2 NDVI · GEE',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [39.15, -15.05],
            [39.75, -15.05],
            [39.95, -14.82],
            [39.32, -14.78],
            [39.15, -15.05],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'lurio-corridor',
        kind: 'aoi',
        name: {
          en: 'Lúrio River Floodplain Zone',
          de: 'Auenbereich Lúrio-Fluss',
        },
        detail: {
          en: 'Northern border river basin characterized by seasonal inundation dynamics and riparian agriculture.',
          de: 'Nördliches Flusseinzugsgebiet mit ausgeprägter saisonaler Überflutungsdynamik und Uferlandwirtschaft.',
        },
        sensors: 'S1 SAR + S2 MSI · Time Series',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [38.65, -14.12],
            [39.48, -14.08],
            [39.58, -13.84],
            [38.75, -13.88],
            [38.65, -14.12],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'mecuburi-basin',
        kind: 'aoi',
        name: {
          en: 'Mecubúri Agricultural Basin',
          de: 'Agrar-Einzugsgebiet Mecubúri',
        },
        detail: {
          en: 'Inland valley-bottom wetlands (dambo/baixa) supporting year-round moisture-retaining cultivation.',
          de: 'Binnenländische Talauen (Dambo/Baixa) mit ganzjährig feuchtespeichernder landwirtschaftlicher Nutzung.',
        },
        sensors: 'S1/S2 Time Series · GEE',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [38.45, -14.82],
            [39.02, -14.84],
            [39.08, -14.52],
            [38.52, -14.5],
            [38.45, -14.82],
          ],
        ],
      },
    },
  ],
};
