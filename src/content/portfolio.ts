/**
 * Todo el contenido del portafolio vive en este archivo.
 * Regla: solo información proporcionada por Elisa. Lo que falte va en
 * `pendientes` (o `null` en `periodo`) y se muestra como "Por completar".
 */

export const perfil = {
  nombre: "Elisa María Plazas Figueroa",
  nombreCorto: "Elisa Plazas",
  profesion: "Ingeniera de Sistemas",
  enfoque: "Desarrolladora de Software Backend y Soporte Aplicativo",
  ubicacion: "Sabaneta / Medellín, Antioquia, Colombia",
  disponibilidad: "Disponible para oportunidades remotas o híbridas",
  propuestaDeValor:
    "Más de 8 años en el sector financiero desarrollando software y operando sistemas de misión crítica 24/7: estabilidad operativa, modernización de aplicaciones y automatización de procesos.",
  resumen:
    "Ingeniera de Sistemas con más de 8 años de experiencia en el sector financiero, especializada en desarrollo de software, soporte estructural y operación de sistemas de misión crítica (24/7). Me enfoco en mantener la estabilidad operativa, modernizar aplicaciones y optimizar procesos mediante herramientas de automatización, nube e integración continua. Actualmente complemento mi trayectoria técnica cursando una Maestría en Inteligencia Artificial.",
  cargosDeInteres: [
    "Desarrolladora de Software Senior (Backend / Java / Python)",
    "Ingeniera de Soporte Aplicativo",
    "Operaciones TI",
    "Proyectos aplicados de Inteligencia Artificial",
  ],
  intereses: [
    "Desarrollo Backend",
    "Automatización de procesos",
    "Observabilidad y monitoreo",
    "Arquitectura en la nube",
    "Inteligencia Artificial aplicada",
  ],
  fortalezas: [
    "Resolución de incidentes críticos bajo presión, garantizando disponibilidad 24/7",
    "Migración y retiro seguro de servicios o certificados digitales",
    "Trabajo colaborativo entre áreas técnicas y de negocio",
    "Aprendizaje continuo",
  ],
  datosClave: [
    { etiqueta: "experiencia", valor: "+8 años · sector financiero" },
    { etiqueta: "operación", valor: "misión crítica 24/7" },
    { etiqueta: "en curso", valor: "Maestría en Inteligencia Artificial · VIU" },
    { etiqueta: "inglés", valor: "B2 (MCER) · 2026" },
  ],
};

export const contacto = {
  correo: "eplazasfigueroa@yahoo.es",
  linkedin: "https://www.linkedin.com/in/elisa-maria-plazas-figueroa/",
  github: "https://github.com/ElisaMariaPlazas",
  /** Repositorio de GitHub con el código de este portafolio. null = aún no proporcionado. */
  repositorio: "https://github.com/ElisaMariaPlazas/portafolio" as string | null,
  ubicacion: "Sabaneta / Medellín, Colombia",
};

/* ------------------------------ Proyectos ------------------------------ */

export type SeccionId =
  | "contexto"
  | "objetivo"
  | "contribucion"
  | "proceso"
  | "evidencias"
  | "resultado";

export const seccionesCaso: { id: SeccionId; titulo: string }[] = [
  { id: "contexto", titulo: "Contexto" },
  { id: "objetivo", titulo: "Objetivo" },
  { id: "contribucion", titulo: "Mi contribución" },
  { id: "proceso", titulo: "Proceso" },
  { id: "evidencias", titulo: "Evidencias" },
  { id: "resultado", titulo: "Resultado y aprendizaje" },
];

export type Proyecto = {
  slug: string;
  numero: string;
  nombre: string;
  nombreCorto: string;
  tipo: string;
  /** null = aún no proporcionado → se muestra "Por completar" */
  periodo: string | null;
  contexto: string;
  objetivo: string;
  rol: string;
  contribucion: string[];
  proceso: string[];
  herramientas: string[];
  evidencias: string[];
  notaEvidencias?: string;
  enlaces: { etiqueta: string; url: string }[];
  notaEnlace?: string;
  resultado: string;
  /** Datos que Elisa aún no ha proporcionado, por sección. */
  pendientes: { seccion: SeccionId; texto: string }[];
};

export const proyectos: Proyecto[] = [
  {
    slug: "canales-digitales-financieros",
    numero: "01",
    nombre:
      "Estabilización, Soporte Estructural y Modernización en Canales Digitales Financieros",
    nombreCorto: "Canales Digitales Financieros",
    tipo: "Laboral",
    periodo: null,
    contexto:
      "En entornos bancarios de alta transaccionalidad, la disponibilidad continua (24/7) y la actualización segura de componentes son críticas para evitar interrupciones en los servicios hacia los usuarios finales.",
    objetivo:
      "Garantizar la continuidad operativa, ejecutar mejoras evolutivas y gestionar el retiro o actualización de componentes y certificados digitales sin afectar la operación diaria.",
    rol: "Desarrolladora de Software Senior y Analista de Soporte Aplicativo (PersonalSoft)",
    contribucion: [
      "Diagnóstico de incidentes",
      "Implementación de mejoras técnicas",
      "Gestión preventiva de infraestructura aplicativa",
    ],
    proceso: [
      "Monitoreo proactivo de métricas y logs",
      "Análisis de causa raíz ante fallos",
      "Aplicación de mejoras recomendadas por mesas de expertos",
      "Ejecución de despliegues controlados",
      "Retiro ordenado de servicios obsoletos",
    ],
    herramientas: [
      "Java",
      "AS400 / iSeries",
      "DB2",
      "SQL",
      "Azure DevOps",
      "Dynatrace",
      "Grafana",
      "Control-M",
    ],
    evidencias: [
      "Servicios estabilizados",
      "Planes de despliegue y retiro ejecutados sin indisponibilidad",
      "Documentación técnica de soporte",
    ],
    notaEvidencias:
      "Por confidencialidad bancaria, no se publican capturas ni código fuente.",
    enlaces: [],
    notaEnlace: "Enlace no disponible por acuerdos de confidencialidad bancaria.",
    resultado:
      "Mantenimiento exitoso de la disponibilidad operativa 24/7 y reducción de riesgos asociados a certificados vencidos o servicios heredados en ecosistemas híbridos.",
    pendientes: [
      {
        seccion: "evidencias",
        texto:
          "Si la confidencialidad lo permite: una cifra o dato verificable (por ejemplo, cantidad de servicios o certificados gestionados).",
      },
    ],
  },
  {
    slug: "clustering-k-means",
    numero: "02",
    nombre: "Segmentación de Datos mediante Aprendizaje No Supervisado (Clustering K-Means)",
    nombreCorto: "Clustering K-Means",
    tipo: "Académico",
    periodo: null,
    contexto:
      "Como parte de mi formación de posgrado en Inteligencia Artificial, surgió la necesidad de explorar grandes volúmenes de datos sin etiquetar para identificar patrones ocultos y agrupar perfiles de comportamiento.",
    objetivo:
      "Implementar y evaluar un modelo de clustering que permita dividir los datos en grupos coherentes y visualmente interpretables para apoyar la toma de decisiones.",
    rol: "Estudiante / Desarrolladora",
    contribucion: [
      "Limpieza de datos",
      "Entrenamiento del algoritmo",
      "Evaluación del número óptimo de clústeres (K)",
      "Análisis visual de los resultados",
    ],
    proceso: [
      "Carga y preprocesamiento de datasets",
      "Pruebas con distintos valores de K",
      "Entrenamiento del modelo no supervisado",
      "Generación de gráficos comparativos",
      "Redacción de conclusiones técnicas",
    ],
    herramientas: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn", "GitHub"],
    evidencias: [
      "Notebook de código en Python",
      "Visualizaciones de clústeres",
      "Análisis interpretativo de cada grupo resultante",
    ],
    enlaces: [{ etiqueta: "Perfil de GitHub", url: "https://github.com/ElisaMariaPlazas" }],
    resultado:
      "Comprensión práctica de cómo varía la cohesión de los grupos al modificar el hiperparámetro K y cómo traducir métricas matemáticas en hallazgos comprensibles.",
    pendientes: [
      { seccion: "contexto", texto: "Dataset utilizado (nombre, fuente y tamaño)." },
      { seccion: "proceso", texto: "Valor de K elegido y la métrica con la que lo evaluaste." },
      {
        seccion: "evidencias",
        texto: "Enlace directo al repositorio o notebook (hoy solo está el enlace a tu perfil).",
      },
      { seccion: "evidencias", texto: "Imágenes de las visualizaciones de clústeres." },
    ],
  },
  {
    slug: "git-arquitecturas-limpias-desarrollo-web",
    numero: "03",
    nombre: "Prácticas de Control de Versiones, Arquitecturas Limpias y Desarrollo Web",
    nombreCorto: "Git, Arquitecturas Limpias y Web",
    tipo: "Personal / Académico",
    periodo: null,
    contexto:
      "Consolidar buenas prácticas de desarrollo de software, flujos colaborativos en Git y despliegue de sitios estáticos como parte de mi actualización tecnológica continua.",
    objetivo:
      "Documentar ejercicios prácticos sobre flujos de trabajo en Git, simplificación de código y desarrollo web front-end.",
    rol: "Desarrolladora y colaboradora en repositorios abiertos",
    contribucion: [],
    proceso: [
      "Creación y bifurcación (fork) de repositorios",
      "Manejo de ramas",
      "Pull requests",
      "Estructuración con HTML/CSS",
      "Publicación mediante GitHub Pages",
    ],
    herramientas: ["Git", "GitHub", "GitHub Pages", "HTML", "CSS"],
    evidencias: ["Repositorios públicos", "Sitio publicado en GitHub Pages"],
    enlaces: [{ etiqueta: "Perfil de GitHub", url: "https://github.com/ElisaMariaPlazas" }],
    resultado:
      "Aplicación práctica de flujos colaborativos (Pull Shark en GitHub) y despliegue continuo de páginas web estáticas.",
    pendientes: [
      {
        seccion: "contribucion",
        texto: "Qué hiciste tú concretamente en estos repositorios (2 a 4 acciones).",
      },
      { seccion: "evidencias", texto: "Dirección del sitio publicado en GitHub Pages." },
      { seccion: "evidencias", texto: "Enlaces directos a los repositorios de estas prácticas." },
    ],
  },
];

/* ------------------------------ Habilidades ------------------------------ */

export type Habilidad = { nombre: string; detalle?: string };

export const habilidades: { categoria: string; items: Habilidad[] }[] = [
  {
    categoria: "Desarrollo Backend",
    items: [
      { nombre: "Java", detalle: "programación reactiva" },
      { nombre: "Python" },
      { nombre: "C#" },
      { nombre: "PHP" },
      { nombre: "RPG/CLP" },
    ],
  },
  {
    categoria: "Bases de datos · gestión y seguridad",
    items: [{ nombre: "SQL" }, { nombre: "DB2" }, { nombre: "DynamoDB" }],
  },
  {
    categoria: "Análisis y visualización de datos",
    items: [{ nombre: "Power BI" }, { nombre: "Pandas" }, { nombre: "Scikit-learn" }],
  },
  {
    categoria: "Nube y entrega continua",
    items: [
      { nombre: "AWS", detalle: "Lambda, Fargate, ECS, CodePipeline, DynamoDB" },
      { nombre: "Azure DevOps" },
      { nombre: "CI/CD" },
      { nombre: "Git" },
      { nombre: "GitHub" },
    ],
  },
  {
    categoria: "Plataformas, monitoreo y operación",
    items: [
      { nombre: "AS400 / iSeries" },
      { nombre: "Dynatrace" },
      { nombre: "Grafana" },
      { nombre: "Control-M" },
      { nombre: "Soporte estructural de aplicaciones" },
    ],
  },
  {
    categoria: "Habilidades transversales",
    items: [
      { nombre: "Pensamiento analítico" },
      { nombre: "Gestión de continuidad operativa" },
      { nombre: "Comunicación asertiva con equipos multidisciplinarios" },
      { nombre: "Pedagogía tecnológica" },
      { nombre: "Adaptabilidad" },
      { nombre: "Responsabilidad" },
    ],
  },
];

export const idiomas = [
  { idioma: "Español", nivel: "Nativo" },
  { idioma: "Inglés", nivel: "B2 · Certificado por OpenEnglish (MCER, 2026)" },
];

/* ------------------------------ Formación ------------------------------ */

export const estudios = [
  {
    titulo: "Maestría en Inteligencia Artificial",
    institucion: "Universidad Internacional de Valencia (VIU)",
    estado: "En curso",
  },
  {
    titulo: "Ingeniería de Sistemas",
    institucion: "Universidad Nacional Abierta y a Distancia (UNAD)",
    estado: "Graduada · Diciembre 2023",
  },
  {
    titulo: "Especialización Tecnológica en Gestión y Seguridad en Bases de Datos",
    institucion: "SENA (Regional Caldas)",
    estado: "Graduada · Diciembre 2019",
  },
  {
    titulo:
      "Licenciatura en Educación Básica con énfasis en Matemáticas, Humanidades y Lengua Castellana",
    institucion: "Universidad Pedagógica y Tecnológica de Colombia (UPTC)",
    estado: "Graduada · Julio 2018",
  },
  {
    titulo: "Tecnología en Análisis y Desarrollo de Sistemas de Información (ADSI)",
    institucion: "SENA (CIMM Sogamoso)",
    estado: "Graduada · Agosto 2015",
  },
];

export const certificaciones: {
  titulo: string;
  entidad?: string;
  fecha?: string;
  detalle?: string;
}[] = [
  {
    titulo: "Ruta de Formación AWS Partner & Cloud Architecture",
    fecha: "2021",
    detalle:
      "AWS Partner Accreditation (Technical), Cloud Economics, Migrating to AWS, AWS Security Fundamentals, Containers on AWS (Fargate, ECS), AWS Lambda Foundations, DevOps Navigate, Well-Architected Best Practices y Amazon DynamoDB for Serverless Architectures.",
  },
  {
    titulo: "Fundamentos de Data Analytics (255 horas)",
    entidad: "Guayerd – IBM SkillsBuild",
    fecha: "Diciembre 2024",
  },
  {
    titulo: "Análisis y Visualización de Datos con Excel y Power BI",
    entidad: "IBM SkillsBuild",
    fecha: "Septiembre 2024",
  },
  {
    titulo: "Análisis de Casos de Data Science y Machine Learning",
    entidad: "Buk",
    fecha: "Enero 2025",
  },
  {
    titulo: "Diplomado en Diseño Web Usable y Accesible (120 horas)",
    entidad: "CUN, Colnodo y Google",
    fecha: "2018",
  },
  {
    titulo: "Introducción Power IBM y Lenguaje de Programación RPGLE",
    entidad: "Sistemas GyG S.A.S.",
    fecha: "2016",
  },
  { titulo: "Programación Orientada a Objetos en Java y Bases de Datos", entidad: "SENA" },
  {
    titulo: "Introducción a la Programación con Python e Integración de IA",
    entidad: "Universidad Católica de Oriente",
    fecha: "2026",
  },
  { titulo: "Certificación de Inglés Nivel B2 (MCER)", entidad: "OpenEnglish", fecha: "2026" },
];
