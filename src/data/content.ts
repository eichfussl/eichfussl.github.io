import type { Language } from '../context/LanguageContext';

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  gpa: string;
  focus: string;
  thesisTitle?: string;
  thesisMeta?: string;
}

export interface ConferenceItem {
  date: string;
  title: string;
  location: string;
  detail: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface SiteCopy {
  nav: {
    showcase: string;
    projects: string;
    sitesMap: string;
    experience: string;
    skills: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    availability: string;
    name: string;
    role: string;
    summary: string;
    ctaShowcase: string;
    ctaProjects: string;
    ctaGithub: string;
    downloadCv: string;
    locationLabel: string;
    telemetryTitle: string;
    telemetrySubtitle: string;
    telemetryCoords: string;
    stats: { value: string; label: string }[];
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    basemapSat: string;
    basemapLight: string;
    layerExtent: string;
    layerAois: string;
    legendTitle: string;
    legendExtent: string;
    legendAois: string;
    tabs: {
      signal: string;
      pipeline: string;
      outputs: string;
    };
    schematicBadge: string;
    schematicNote: string;
    codeLinksLabel: string;
    signalTitle: string;
    signalCaption: string;
    pipelineSteps: { step: string; title: string; detail: string }[];
    outputsList: { badge: string; title: string; detail: string }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    viewDetails: string;
    closeModal: string;
    methodologyHeading: string;
    outcomesHeading: string;
    stackHeading: string;
    architectureHeading: string;
    linksHeading: string;
    modalVisualHeading: string;
  };
  sitesMap: {
    eyebrow: string;
    title: string;
    subtitle: string;
    resetView: string;
    jumpToProject: string;
    categories: {
      field: string;
      work: string;
      conference: string;
    };
  };
  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      experience: string;
      education: string;
      conferences: string;
    };
    thesisLabel: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    connectLinkedin: string;
    openGithub: string;
    location: string;
    referencesNote: string;
    footerCopyright: string;
    builtWith: string;
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  conferences: ConferenceItem[];
  skillGroups: SkillGroup[];
}

export interface SiteMeta {
  githubUrl: string;
  githubHandle: string;
  orcidUrl: string;
  orcidId: string;
  researchGateUrl: string;
  linkedinUrl: string;
  /** Place a public PDF CV in public/ (e.g. '/CV_Lennart_Eichfuss.pdf') and set the path here */
  cvPdfUrl?: string;
}

export const SITE_META: SiteMeta = {
  githubUrl: 'https://github.com/eichfussl',
  githubHandle: 'github.com/eichfussl',
  orcidUrl: 'https://orcid.org/0000-0003-0991-0281',
  orcidId: '0000-0003-0991-0281',
  researchGateUrl: 'https://www.researchgate.net/profile/Lennart-Eichfuss',
  linkedinUrl: 'https://www.linkedin.com/in/lennart-eichfuss-586bb1220/',
  cvPdfUrl: undefined,
};

export const CONTENT: Record<Language, SiteCopy> = {
  en: {
    nav: {
      showcase: 'Showcase',
      projects: 'Projects',
      sitesMap: 'Sites Map',
      experience: 'Background',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Berlin, Germany · Earth Observation & Web-GIS',
      availability: 'Open to EO Data Science, GeoAI & GIS Engineering collaborations',
      name: 'Lennart Eichfuss',
      role: 'GIS Development Engineer | Earth Observation, Data Cubes & Web-GIS',
      summary:
        'Remote Sensing Data Scientist and GIS Engineer building cloud-native geodata workflows, Data Cube systems (CODE-DE-Lab, xarray, openEO, FORCE), and interactive Web-GIS applications — with research spanning German agricultural monitoring and floodplain cropland mapping in Mozambique.',
      ctaShowcase: 'Explore Nampula Showcase',
      ctaProjects: 'Selected Projects',
      ctaGithub: 'GitHub',
      downloadCv: 'Download CV (PDF)',
      locationLabel: 'Based in Berlin, Germany',
      telemetryTitle: 'Featured EO Region · Nampula Province',
      telemetrySubtitle: 'Sentinel-1 SAR + Sentinel-2 MSI · Floodplain Croplands',
      telemetryCoords: '15.12° S, 39.27° E · Northern Mozambique',
      stats: [
        { value: '5+ yrs', label: 'EO & GIS Engineering' },
        { value: 'S1 / S2 / LiDAR', label: 'Multi-Sensor Cubes' },
        { value: 'MZ & DE', label: 'Field & Cloud Workflows' },
      ],
    },
    showcase: {
      eyebrow: 'Featured Visual Showcase',
      title: 'Floodplain Cropland Mapping in Nampula, Mozambique',
      subtitle:
        'Combining multi-temporal Sentinel-1 radar and Sentinel-2 optical time series to distinguish active dry-season floodplain agriculture from surrounding wetlands and rainfed uplands — initiated in my B.Sc. thesis (1.5) and extended into a manuscript currently under peer review.',
      basemapSat: 'Satellite',
      basemapLight: 'Clean Map',
      layerExtent: 'Province Extent',
      layerAois: 'Floodplain AOIs',
      legendTitle: 'Map Layers',
      legendExtent: 'Nampula Study Extent',
      legendAois: 'Representative Floodplain Corridors',
      tabs: {
        signal: 'Phenology & Signal',
        pipeline: 'EO Pipeline',
        outputs: 'Thesis & Status',
      },
      schematicBadge: 'Dual-Sensor Conceptual Model',
      schematicNote:
        'Conceptual Sentinel-1 VH and Sentinel-2 NDVI trajectories illustrating dry-season crop emergence in floodplains versus rainfed savanna.',
      codeLinksLabel: 'Public Repository:',
      signalTitle: 'Dual-Sensor Dry-Season Floodplain Signal',
      signalCaption:
        'Sentinel-2 NDVI captures post-flood crop greening while Sentinel-1 VH backscatter tracks surface moisture and canopy structure through cloud cover.',
      pipelineSteps: [
        {
          step: '01',
          title: 'Multi-Sensor Time-Series Ingest',
          detail:
            'Sentinel-1 GRD (VV/VH) backscatter and cloud-masked Sentinel-2 Level-2A optical time series processed via Google Earth Engine, Python, and R.',
        },
        {
          step: '02',
          title: 'Spectral-Temporal & SAR Metrics',
          detail:
            'Seasonal percentiles, phenological integrals, NDVI/NDWI trajectories, and radar backscatter ratios capturing recession agriculture.',
        },
        {
          step: '03',
          title: 'Classification & Floodplain Stratification',
          detail:
            'Supervised machine-learning delineation of active floodplain croplands across heterogeneous smallholder mosaics in Northern Mozambique.',
        },
        {
          step: '04',
          title: 'Workflow Extension & Peer Review',
          detail:
            'Expanded the original B.Sc. thesis pipeline with refined temporal features and regional validation; manuscript is currently under peer review.',
        },
      ],
      outputsList: [
        {
          badge: 'Under Review',
          title: 'Extended Workflow Manuscript',
          detail:
            'Journal manuscript extending the B.Sc. floodplain cropland mapping workflow across Northern Mozambique is currently under peer review.',
        },
        {
          badge: 'B.Sc. Thesis · 1.5',
          title: 'Humboldt-Universität zu Berlin (2022)',
          detail:
            '"Mapping active croplands in floodplains across Northern Mozambique with Sentinel-1 and Sentinel-2 time series data."',
        },
        {
          badge: 'Open Code',
          title: 'Reproducible GitHub Workflow',
          detail:
            'Code and workflow documentation available publicly at github.com/eichfussl/nampula-cropland-mapping.',
        },
      ],
    },
    projects: {
      eyebrow: 'Research & Engineering Portfolio',
      title: 'Selected Projects',
      subtitle:
        'From operational cloud pipelines on CODE-DE-Lab and GeoAI foundation models to multimodal LiDAR fusion and interactive Web-GIS tools.',
      filterAll: 'All',
      viewDetails: 'Inspect Project',
      closeModal: 'Close',
      methodologyHeading: 'Technical Approach & Workflow',
      outcomesHeading: 'Key Results & Deliverables',
      stackHeading: 'Sensors & Stack',
      architectureHeading: 'System Architecture · CODE-DE-Lab',
      linksHeading: 'Code & Repositories',
      modalVisualHeading: 'Project Visual',
    },
    sitesMap: {
      eyebrow: 'Spatial Footprint',
      title: 'Study Sites, Research Hubs & Conferences',
      subtitle:
        'Interactive map linking field regions in Mozambique and Germany with research institutions and international EO workshops.',
      resetView: 'Reset Global View',
      jumpToProject: 'Open linked project',
      categories: {
        field: 'Study Region',
        work: 'Research Hub',
        conference: 'Conference / Workshop',
      },
    },
    timeline: {
      eyebrow: 'Curriculum Vitae',
      title: 'Experience, Education & Conferences',
      subtitle:
        'Combining applied GIS software engineering at the Julius Kühn-Institut with Earth Observation research at Humboldt-Universität and Universität Leipzig.',
      tabs: {
        experience: 'Experience',
        education: 'Education',
        conferences: 'Conferences',
      },
      thesisLabel: 'Thesis',
    },
    skills: {
      eyebrow: 'Technical Stack',
      title: 'Capabilities & Technologies',
      subtitle:
        'Cloud EO infrastructures, spatiotemporal data cubes, GeoAI frameworks, and OGC-compliant Web-GIS.',
    },
    contact: {
      eyebrow: 'Get in Touch',
      title: 'Open to Earth Observation, Data Cube & Web-GIS Collaborations',
      subtitle:
        'Whether cloud-native EO pipelines, geospatial foundation models, or interactive spatial data products — feel free to connect and message me on LinkedIn.',
      connectLinkedin: 'Message on LinkedIn',
      openGithub: 'View GitHub Profile',
      location: 'Berlin, Germany · Open to travel & international fieldwork',
      referencesNote: 'Academic & professional references available upon request.',
      footerCopyright: 'Lennart Eichfuss',
      builtWith: 'Built with React, Tailwind CSS & Leaflet · Hosted on GitHub Pages',
    },
    experience: [
      {
        period: '07/2023 – Present',
        role: 'GIS Developer / GIS Engineer (FUBIOO & MuDIP Projects)',
        organization: 'Julius Kühn-Institut (JKI) — Institute for Strategies and Technology Assessment',
        location: 'Kleinmachnow / Quedlinburg',
        highlights: [
          'MuDIP & CODE-DE-Lab: Engineered operational cloud workflows (VMs, S3/EOData, Docker) for agricultural field management using Sentinel-1/2 time series, STAC APIs (rstac), and Data Cube tools (xarray, rioxarray, Dask, gdalcubes, openEO, COG/Zarr).',
          'FUBIOO & AI Pipelines: Built multimodal data fusion (LiDAR point clouds & orthophotos), resilient analysis pipelines under heterogeneous data quality, and ML classification in permanent crop regions.',
          'Data Products & Team: Delivered production-ready geodata products, reproducible workflow documentation, intern supervision, and interdisciplinary team coordination.',
        ],
        tags: ['CODE-DE-Lab', 'Docker', 'xarray / Dask', 'openEO', 'STAC', 'LiDAR + ML'],
      },
      {
        period: '08/2022 – 07/2026',
        role: 'Research Assistant & Project Collaborator',
        organization: 'Earth Observation Lab, Humboldt-Universität zu Berlin',
        location: 'Berlin',
        highlights: [
          'Cloud-based multi-sensor mapping (Sentinel-1/2, PlanetScope) in Google Earth Engine, Python, and R including Data Cube workflows (e.g. FORCE) for agricultural land-use dynamics.',
          'ESA EO Africa project SEN4MOZ: Conducted fieldwork in Mozambique (10/2025, in-situ QField capture), EO processing, ESA LPS 2025 poster presentation, and co-authored English journal article (2026).',
          'Academic Teaching: Independently led tutorials and R programming supervision for B.Sc. ("Introduction to Georemote Sensing") and M.Sc. ("Earth Observation") courses.',
        ],
        tags: ['Google Earth Engine', 'FORCE', 'SEN4MOZ', 'QField', 'Teaching (R)'],
      },
      {
        period: '04/2021 – 06/2023',
        role: 'Student Research Assistant',
        organization: 'Julius Kühn-Institut (JKI) — Institute for Strategies and Technology Assessment',
        location: 'Kleinmachnow / Quedlinburg',
        highlights: [
          'Researched LiDAR structural metrics, heterogeneity indices, and PlanetScope time series (EBI) across agricultural landscapes.',
          'Executed field campaigns in Brandenburg using high-precision GNSS survey equipment.',
        ],
        tags: ['LiDAR Metrics', 'PlanetScope', 'GNSS Fieldwork', 'Brandenburg'],
      },
      {
        period: '11/2020 – 07/2022',
        role: 'Student Research Assistant',
        organization: 'Junior Research Group GreenEquityHEALTH, Humboldt-Universität zu Berlin',
        location: 'Berlin',
        highlights: [
          'Maintained and designed user-centered interactive ArcGIS Online Web-GIS applications ("Berlin Parks") and institute web pages.',
          'Performed spatial analysis of long-term meteorological datasets.',
        ],
        tags: ['ArcGIS Online', 'Web-GIS', 'Urban Parks', 'Climate Data'],
      },
      {
        period: '10/2020 – 03/2021',
        role: 'Intern',
        organization: 'Julius Kühn-Institut (JKI) — Institute for Strategies and Technology Assessment',
        location: 'Kleinmachnow',
        highlights: [
          'Analyzed optical and LiDAR time series in R for phenological characterization of vegetation classes (trees, shrubs, flower strips).',
        ],
        tags: ['R', 'Phenology', 'Optical & LiDAR'],
      },
    ],
    education: [
      {
        period: '10/2022 – 02/2027 (expected)',
        degree: 'M.Sc. Earth System Data Science and Remote Sensing',
        institution: 'Universität Leipzig',
        gpa: 'Current GPA: 1.7 (80 ECTS)',
        focus: 'EO Data Science, Spatio-temporal Data, Research Data Management, Machine Learning & Deep Learning',
        thesisTitle:
          'Performance Evaluation of Geospatial Foundation Model Embeddings for Regional Classification and Segmentation Tasks in Zambezia Province (Mozambique)',
        thesisMeta: 'Expected submission: end of 01/2027 · Supervised by Prof. Dr. P. Rufin & Dr. G. Kramer',
      },
      {
        period: '10/2018 – 09/2023',
        degree: 'B.Eng. Geoinformation',
        institution: 'Berliner Hochschule für Technik (BHT), Berlin',
        gpa: 'Final GPA: 2.1',
        focus: 'Applied Geoinformatics, Remote Sensing, GIS Development, Web-GIS (GeoServer, WMS/WFS, Leaflet, OpenLayers) & Geodatabases (PostgreSQL/PostGIS)',
        thesisTitle:
          'Monitoring biodiversity in agricultural landscapes: Parameters of heterogeneity and structure of plant communities from fused multitemporal LiDAR and PlanetScope Data',
        thesisMeta: 'Thesis grade: 2.3',
      },
      {
        period: '10/2016 – 07/2022',
        degree: 'B.Sc. Geography',
        institution: 'Humboldt-Universität zu Berlin',
        gpa: 'Final GPA: 1.9',
        focus: 'Remote Sensing, Land Use / Land Cover, Landscape Ecology',
        thesisTitle:
          'Mapping active croplands in floodplains across Northern Mozambique with Sentinel-1 and Sentinel-2 time series data',
        thesisMeta: 'Thesis grade: 1.5',
      },
    ],
    conferences: [
      {
        date: '06/2025',
        title: 'ESA Living Planet Symposium (LPS) 2025',
        location: 'Vienna, Austria',
        detail:
          'Poster presentation on shifting cultivation dynamics in Mozambique conservation areas (ESA EO Africa SEN4MOZ).',
      },
      {
        date: '03/2025',
        title: 'Cloud Computing and Algorithms for EO Analyses Workshop',
        location: 'Abidjan, Côte d’Ivoire',
        detail: 'International training and exchange hosted by the EO Africa R&D Facility.',
      },
    ],
    skillGroups: [
      {
        id: 'cloud-cubes',
        title: 'Cloud & Data Cubes',
        items: [
          'CODE-DE-Lab (VMs, S3/EOData)',
          'CDSE',
          'Google Earth Engine',
          'openEO',
          'FORCE',
          'xarray',
          'rioxarray',
          'Dask',
          'gdalcubes',
          'rstac / STAC APIs',
          'COG & Zarr',
          'Docker',
        ],
      },
      {
        id: 'webgis-db',
        title: 'Web-GIS & Databases',
        items: [
          'GeoServer',
          'OGC Services (WMS, WFS)',
          'Leaflet',
          'OpenLayers',
          'ArcGIS Online',
          'PostgreSQL / PostGIS',
          'SQL',
        ],
      },
      {
        id: 'programming-ai',
        title: 'Programming & GeoAI',
        items: [
          'Python (PyTorch, scikit-learn, rasterio, GDAL, numpy, pandas)',
          'R',
          'JavaScript / TypeScript',
          'Agentic Coding (Antigravity, Ollama)',
          'Julia',
          'Java',
        ],
      },
      {
        id: 'gis-rs',
        title: 'GIS, Remote Sensing & Languages',
        items: [
          'QGIS',
          'ArcGIS',
          'SNAP',
          'eCognition',
          'QField',
          'German (Native)',
          'English (Fluent / UNIcert II B2)',
          'French (A1)',
        ],
      },
    ],
  },
  de: {
    nav: {
      showcase: 'Showcase',
      projects: 'Projekte',
      sitesMap: 'Projektkarte',
      experience: 'Werdegang',
      skills: 'Kompetenzen',
      contact: 'Kontakt',
    },
    hero: {
      eyebrow: 'Berlin · Earth Observation & Web-GIS',
      availability: 'Offen für Projekte in EO Data Science, GeoAI & GIS-Entwicklung',
      name: 'Lennart Eichfuss',
      role: 'GIS-Entwicklungsingenieur | Earth Observation, Data Cubes & Web-GIS',
      summary:
        'Remote Sensing Data Scientist und GIS-Entwickler mit Fokus auf cloudbasierte Geodaten-Workflows, Data-Cube-Systeme (CODE-DE-Lab, xarray, openEO, FORCE) und nutzerorientierte Web-GIS-Anwendungen — von Agrarmonitoring in Deutschland bis zur Überschwemmungsflächen-Kartierung in Mosambik.',
      ctaShowcase: 'Nampula-Showcase ansehen',
      ctaProjects: 'Ausgewählte Projekte',
      ctaGithub: 'GitHub',
      downloadCv: 'Lebenslauf (PDF)',
      locationLabel: 'Standort Berlin, Deutschland',
      telemetryTitle: 'Fokusregion · Provinz Nampula',
      telemetrySubtitle: 'Sentinel-1 SAR + Sentinel-2 MSI · Auen-Ackerbau',
      telemetryCoords: '15,12° S, 39,27° O · Nord-Mosambik',
      stats: [
        { value: '5+ Jahre', label: 'EO & GIS Engineering' },
        { value: 'S1 / S2 / LiDAR', label: 'Multi-Sensor Data Cubes' },
        { value: 'MZ & DE', label: 'Feld- & Cloud-Workflows' },
      ],
    },
    showcase: {
      eyebrow: 'Visuelles Leitprojekt',
      title: 'Kartierung aktiver Ackerflächen in Auenlandschaften, Nampula (Mosambik)',
      subtitle:
        'Kombination multitemporaler Sentinel-1-Radar- und optischer Sentinel-2-Zeitreihen zur Abgrenzung aktiver Trockenzeit-Ackerflächen von umliegenden Feuchtgebieten — entwickelt in meiner B.Sc.-Arbeit (1,5) und erweitert zu einem Manuskript aktuell im Peer-Review.',
      basemapSat: 'Satellit',
      basemapLight: 'Basiskarte',
      layerExtent: 'Untersuchungsraum',
      layerAois: 'Auen-Korridore',
      legendTitle: 'Kartenebenen',
      legendExtent: 'Provinz Nampula (Untersuchungsraum)',
      legendAois: 'Repräsentative Auen-Korridore',
      tabs: {
        signal: 'Phänologie & Signal',
        pipeline: 'EO-Pipeline',
        outputs: 'Arbeit & Status',
      },
      schematicBadge: 'Dual-Sensor-Konzeptmodell',
      schematicNote:
        'Konzeptioneller Verlauf von Sentinel-1 VH und Sentinel-2 NDVI zur Abgrenzung von Trockenzeit-Auenackerbau gegenüber Regenfrucht-Savanne.',
      codeLinksLabel: 'Öffentliches Repository:',
      signalTitle: 'Dual-Sensor-Signal der Trockenzeit-Auen',
      signalCaption:
        'Sentinel-2 NDVI erfasst das Vegetationswachstum nach dem Rückgang des Hochwassers, während Sentinel-1 VH-Rückstreuung Bodenfeuchte und Struktur auch bei Bewölkung abbildet.',
      pipelineSteps: [
        {
          step: '01',
          title: 'Multi-Sensor-Zeitreihen-Ingest',
          detail:
            'Sentinel-1 GRD (VV/VH) und wolkenmaskierte optische Sentinel-2-L2A-Zeitreihen prozessiert in Google Earth Engine, Python und R.',
        },
        {
          step: '02',
          title: 'Spektral-temporale & SAR-Metriken',
          detail:
            'Saisonale Perzentile, phänologische Integrale, NDVI/NDWI-Verläufe und Radar-Rückstreuverhältnisse zur Erfassung kleinräumiger Nutzung.',
        },
        {
          step: '03',
          title: 'Klassifikation & Auen-Stratifizierung',
          detail:
            'Überwachte Machine-Learning-Klassifizierung aktiver Ackerflächen innerhalb heterogener kleinbäuerlicher Mosaike in Nord-Mosambik.',
        },
        {
          step: '04',
          title: 'Workflow-Erweiterung & Peer Review',
          detail:
            'Erweiterung der ursprünglichen B.Sc.-Pipeline durch verfeinerte Zeitreihen-Metriken und regionale Validierung; Manuskript aktuell im Peer-Review.',
        },
      ],
      outputsList: [
        {
          badge: 'Under Review',
          title: 'Erweitertes Manuskript (Peer Review)',
          detail:
            'Fachmanuskript zur Erweiterung des B.Sc.-Workflows für aktive Auen-Ackerflächen in Nord-Mosambik befindet sich aktuell im Peer-Review.',
        },
        {
          badge: 'B.Sc.-Arbeit · 1,5',
          title: 'Humboldt-Universität zu Berlin (2022)',
          detail:
            '„Mapping active croplands in floodplains across Northern Mozambique with Sentinel-1 and Sentinel-2 time series data.“',
        },
        {
          badge: 'Open Code',
          title: 'Reproduzierbarer GitHub-Workflow',
          detail:
            'Code und Workflow-Dokumentation öffentlich verfügbar unter github.com/eichfussl/nampula-cropland-mapping.',
        },
      ],
    },
    projects: {
      eyebrow: 'Forschung & Entwicklung',
      title: 'Ausgewählte Projekte',
      subtitle:
        'Von operativen Cloud-Workflows im CODE-DE-Lab über Geospatial Foundation Models bis hin zu multimodaler LiDAR-Fusion und Web-GIS.',
      filterAll: 'Alle',
      viewDetails: 'Details ansehen',
      closeModal: 'Schließen',
      methodologyHeading: 'Methodik & Workflow',
      outcomesHeading: 'Ergebnisse & Mehrwert',
      stackHeading: 'Sensoren & Stack',
      architectureHeading: 'Systemarchitektur · CODE-DE-Lab',
      linksHeading: 'Code & Repositories',
      modalVisualHeading: 'Projekt-Visualisierung',
    },
    sitesMap: {
      eyebrow: 'Räumliche Übersicht',
      title: 'Untersuchungsgebiete, Standorte & Konferenzen',
      subtitle:
        'Interaktive Karte meiner Projektregionen in Mosambik und Deutschland sowie beteiligter Forschungsstandorte und Fachkonferenzen.',
      resetView: 'Gesamtansicht',
      jumpToProject: 'Zum verknüpften Projekt',
      categories: {
        field: 'Projektregion',
        work: 'Forschungsstandort',
        conference: 'Konferenz / Workshop',
      },
    },
    timeline: {
      eyebrow: 'Lebenslauf',
      title: 'Berufserfahrung, Ausbildung & Konferenzen',
      subtitle:
        'Verbindung aus operativer GIS-Entwicklung am Julius Kühn-Institut und Fernerkundungsforschung an der HU Berlin und Universität Leipzig.',
      tabs: {
        experience: 'Berufserfahrung',
        education: 'Ausbildung',
        conferences: 'Konferenzen',
      },
      thesisLabel: 'Abschlussarbeit',
    },
    skills: {
      eyebrow: 'Technologie-Stack',
      title: 'Fähigkeiten & Technologien',
      subtitle:
        'Cloud-EO-Infrastrukturen, raumzeitliche Data Cubes, GeoAI-Frameworks und OGC-konformes Web-GIS.',
    },
    contact: {
      eyebrow: 'Kontakt',
      title: 'Offen für Projekte in Earth Observation, Data Cubes & Web-GIS',
      subtitle:
        'Ob cloudbasierte EO-Pipelines, Geospatial Foundation Models oder interaktive Geodatenprodukte — ich freue mich über eine Nachricht auf LinkedIn.',
      connectLinkedin: 'Auf LinkedIn kontaktieren',
      openGithub: 'GitHub-Profil öffnen',
      location: 'Berlin, Deutschland · Bereitschaft zu Dienstreisen & Feldkampagnen',
      referencesNote: 'Akademische und berufliche Referenzen auf Anfrage.',
      footerCopyright: 'Lennart Eichfuss',
      builtWith: 'Erstellt mit React, Tailwind CSS & Leaflet · Gehostet auf GitHub Pages',
    },
    experience: [
      {
        period: 'Seit 07/2023',
        role: 'GIS-Entwickler / GIS Engineer (FUBIOO & MuDIP Projekt)',
        organization: 'Julius Kühn-Institut (JKI) — Institut für Strategien und Folgeabschätzung',
        location: 'Kleinmachnow / Quedlinburg',
        highlights: [
          'MuDIP & CODE-DE-Lab: Entwicklung operativer Workflows im CODE-DE-Lab (VMs, S3/EOData, Docker) für landwirtschaftliches Feldmanagement auf Basis von Sentinel-1/2-Zeitreihen, STAC-APIs (rstac) und Data-Cube-Tools (xarray, rioxarray, Dask, gdalcubes, openEO, COG/Zarr).',
          'FUBIOO & KI-Pipelines: Multimodale Datenfusion (LiDAR-Punktwolken & Orthofotos), stabile Analyse-Pipelines bei heterogener Datenqualität und Machine-Learning-Klassifizierung in Dauerkulturregionen.',
          'Datenprodukte & Team: Aufbereitung robuster Geodatenprodukte, nachhaltige Workflow-Dokumentation, Anleitung von Praktikant:innen sowie Fachkommunikation im interdisziplinären Projektteam.',
        ],
        tags: ['CODE-DE-Lab', 'Docker', 'xarray / Dask', 'openEO', 'STAC', 'LiDAR + ML'],
      },
      {
        period: '08/2022 – 07/2026',
        role: 'Studentische Hilfskraft & Projektmitarbeiter',
        organization: 'Earth Observation Lab, Humboldt-Universität zu Berlin',
        location: 'Berlin',
        highlights: [
          'Cloudbasierte Multi-Sensor-Kartierung (Sentinel-1/2, PlanetScope) in Google Earth Engine, Python und R inkl. Data-Cube-Ansätzen (u. a. FORCE) für agrarische Landnutzungsdynamiken.',
          'ESA EO Africa Projekt SEN4MOZ: Feldarbeit in Mosambik (10/2025, In-Situ-Erfassung mit QField), EO-Prozessierung, ESA-LPS-Posterpräsentation (2025) und englischsprachiger Fachartikel (2026).',
          'Akademische Lehre: Eigenständige Tutorien und R-Programmierbetreuung für Bachelor- („Einführung in die Geofernerkundung“) und Master-Module („Earth Observation“).',
        ],
        tags: ['Google Earth Engine', 'FORCE', 'SEN4MOZ', 'QField', 'Lehre (R)'],
      },
      {
        period: '04/2021 – 06/2023',
        role: 'Studentische Hilfskraft',
        organization: 'Julius Kühn-Institut (JKI) — Institut für Strategien und Folgeabschätzung',
        location: 'Kleinmachnow / Quedlinburg',
        highlights: [
          'Forschung zu LiDAR-Metriken, Heterogenitätsindizes und PlanetScope-Zeitreihen (EBI) in Agrarlandschaften.',
          'Durchführung von Feldkampagnen mit hochpräzisen GNSS-Geräten in Brandenburg.',
        ],
        tags: ['LiDAR-Metriken', 'PlanetScope', 'GNSS-Feldarbeit', 'Brandenburg'],
      },
      {
        period: '11/2020 – 07/2022',
        role: 'Studentische Hilfskraft',
        organization: 'Junior Research Group GreenEquityHEALTH, Humboldt-Universität zu Berlin',
        location: 'Berlin',
        highlights: [
          'Betreuung und nutzerorientierte Aufbereitung interaktiver ArcGIS Online Tools („Berlin Parks“) sowie Pflege von Institutswebseiten.',
          'Raumanalyse meteorologischer Langzeitdaten.',
        ],
        tags: ['ArcGIS Online', 'Web-GIS', 'Berlin Parks', 'Klimadaten'],
      },
      {
        period: '10/2020 – 03/2021',
        role: 'Praktikant',
        organization: 'Julius Kühn-Institut (JKI) — Institut für Strategien und Folgeabschätzung',
        location: 'Kleinmachnow',
        highlights: [
          'Zeitreihenanalyse optischer und LiDAR-Daten in R zur phänologischen Charakterisierung von Vegetationsarten (Bäume, Sträucher, Blühstreifen).',
        ],
        tags: ['R', 'Phänologie', 'Optik & LiDAR'],
      },
    ],
    education: [
      {
        period: '10/2022 – 02/2027 (vorauss.)',
        degree: 'M.Sc. Earth System Data Science and Remote Sensing',
        institution: 'Universität Leipzig',
        gpa: 'Aktueller Schnitt: 1,7 (80 ECTS)',
        focus: 'EO Data Science, Spatio-temporal Data, Research Data Management, Machine Learning & Deep Learning',
        thesisTitle:
          'Performance Evaluation of Geospatial Foundation Model Embeddings for Regional Classification and Segmentation Tasks in Zambezia Province (Mozambique)',
        thesisMeta: 'Abgabe vorauss. Ende 01/2027 · Betreuung: Prof. Dr. P. Rufin & Dr. G. Kramer',
      },
      {
        period: '10/2018 – 09/2023',
        degree: 'B.Eng. Geoinformation',
        institution: 'Berliner Hochschule für Technik (BHT), Berlin',
        gpa: 'Gesamtnote: 2,1',
        focus: 'Angewandte Geoinformatik, Remote Sensing, GIS-Entwicklung, Web-GIS (GeoServer, WMS/WFS, Leaflet, OpenLayers) und Geodatenbanken (PostgreSQL/PostGIS)',
        thesisTitle:
          'Monitoring biodiversity in agricultural landscapes: Parameters of heterogeneity and structure of plant communities from fused multitemporal LiDAR and PlanetScope Data',
        thesisMeta: 'Note: 2,3',
      },
      {
        period: '10/2016 – 07/2022',
        degree: 'B.Sc. Geografie',
        institution: 'Humboldt-Universität zu Berlin',
        gpa: 'Gesamtnote: 1,9',
        focus: 'Remote Sensing, Landnutzung/Landbedeckung, Landschaftsökologie',
        thesisTitle:
          'Mapping active croplands in floodplains across Northern Mozambique with Sentinel-1 and Sentinel-2 time series data',
        thesisMeta: 'Note: 1,5',
      },
    ],
    conferences: [
      {
        date: '06/2025',
        title: 'ESA Living Planet Symposium (LPS) 2025',
        location: 'Wien, Österreich',
        detail:
          'Posterpräsentation zu Wanderfeldbau-Dynamiken in mosambikanischen Schutzgebieten (ESA EO Africa SEN4MOZ).',
      },
      {
        date: '03/2025',
        title: 'Cloud Computing and Algorithms for EO Analyses Workshop',
        location: 'Abidjan, Elfenbeinküste',
        detail: 'Internationaler Fachworkshop der EO Africa R&D Facility.',
      },
    ],
    skillGroups: [
      {
        id: 'cloud-cubes',
        title: 'Cloud & Data Cubes',
        items: [
          'CODE-DE-Lab (VMs, S3/EOData)',
          'CDSE',
          'Google Earth Engine',
          'openEO',
          'FORCE',
          'xarray',
          'rioxarray',
          'Dask',
          'gdalcubes',
          'rstac / STAC-APIs',
          'COG & Zarr',
          'Docker',
        ],
      },
      {
        id: 'webgis-db',
        title: 'Web-GIS & Datenbanken',
        items: [
          'GeoServer',
          'OGC-Webservices (WMS, WFS)',
          'Leaflet',
          'OpenLayers',
          'ArcGIS Online',
          'PostgreSQL / PostGIS',
          'SQL',
        ],
      },
      {
        id: 'programming-ai',
        title: 'Programmierung & KI',
        items: [
          'Python (PyTorch, scikit-learn, rasterio, GDAL, numpy, pandas)',
          'R',
          'JavaScript / TypeScript',
          'Agentic Coding (Antigravity, Ollama)',
          'Julia',
          'Java',
        ],
      },
      {
        id: 'gis-rs',
        title: 'GIS, Fernerkundung & Sprachen',
        items: [
          'QGIS',
          'ArcGIS',
          'SNAP',
          'eCognition',
          'QField',
          'Deutsch (Muttersprache)',
          'Englisch (Verhandlungssicher / UNIcert II B2)',
          'Französisch (A1)',
        ],
      },
    ],
  },
};
