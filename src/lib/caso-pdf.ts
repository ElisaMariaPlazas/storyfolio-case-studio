import type { jsPDF } from "jspdf";
import { contacto, perfil, seccionesCaso, type Proyecto, type SeccionId } from "@/content/portfolio";

/**
 * Contenido de un caso de estudio para el PDF. Sale tal cual de
 * src/content/portfolio.ts, con las mismas secciones y el mismo orden que la
 * página del caso; lo que falta se marca "Por completar", nunca se rellena.
 */
export type BloquePdf =
  | { tipo: "parrafo"; texto: string }
  | { tipo: "lista"; numerada: boolean; items: string[] }
  | { tipo: "nota"; texto: string }
  | { tipo: "enlace"; etiqueta: string; url: string }
  | { tipo: "pendiente"; texto: string };

export type SeccionPdf = { id: SeccionId; numero: string; titulo: string; bloques: BloquePdf[] };

export type CasoPdf = {
  etiqueta: string;
  titulo: string;
  rol: string;
  /** null = no proporcionado */
  periodo: string | null;
  herramientas: string[];
  secciones: SeccionPdf[];
};

export const PERIODO_PENDIENTE = "Por completar: fechas o duración del proyecto";

export function contenidoCaso(p: Proyecto): CasoPdf {
  const propios: Record<SeccionId, BloquePdf[]> = {
    contexto: [{ tipo: "parrafo", texto: p.contexto }],
    objetivo: [{ tipo: "parrafo", texto: p.objetivo }],
    contribucion: [
      { tipo: "parrafo", texto: `Rol: ${p.rol}` },
      ...(p.contribucion.length > 0
        ? [{ tipo: "lista", numerada: false, items: p.contribucion } satisfies BloquePdf]
        : []),
    ],
    proceso: [{ tipo: "lista", numerada: true, items: p.proceso }],
    evidencias: [
      { tipo: "lista", numerada: false, items: p.evidencias },
      ...(p.notaEvidencias
        ? [
            {
              tipo: "nota",
              texto: [p.notaEvidencias, p.notaEnlace].filter(Boolean).join(" "),
            } satisfies BloquePdf,
          ]
        : []),
      ...p.enlaces.map((l) => ({ tipo: "enlace", etiqueta: l.etiqueta, url: l.url }) satisfies BloquePdf),
    ],
    resultado: [{ tipo: "parrafo", texto: p.resultado }],
  };

  return {
    etiqueta: `Caso ${p.numero} · ${p.tipo}`,
    titulo: p.nombre,
    rol: p.rol,
    periodo: p.periodo,
    herramientas: p.herramientas,
    secciones: seccionesCaso.map((s, i) => ({
      id: s.id,
      numero: `0${i + 1}`,
      titulo: s.titulo,
      bloques: [
        ...propios[s.id],
        ...p.pendientes
          .filter((x) => x.seccion === s.id)
          .map((x) => ({ tipo: "pendiente", texto: x.texto }) satisfies BloquePdf),
      ],
    })),
  };
}

export function nombreArchivo(casos: Proyecto[]): string {
  const unico = casos.length === 1 ? casos[0] : undefined;
  return unico
    ? `caso-${unico.numero}-${unico.slug}.pdf`
    : "casos-de-estudio-elisa-plazas.pdf";
}

/* ------------------------------ Dibujo ------------------------------ */

type Rgb = [number, number, number];
const TINTA: Rgb = [24, 38, 42];
const GRIS: Rgb = [92, 106, 110];
const VERDE: Rgb = [0, 112, 84];
const AMBAR: Rgb = [150, 88, 0];
const LINEA: Rgb = [205, 214, 216];

const MARGEN = 56;
const PIE = 40;

type Estilo = {
  fuente: "helvetica" | "times" | "courier";
  peso: "normal" | "bold" | "italic";
  tam: number;
  color: Rgb;
  x?: number;
  despues?: number;
};

function dibujarCasos(doc: jsPDF, casos: Proyecto[]) {
  const ancho = doc.internal.pageSize.getWidth();
  const alto = doc.internal.pageSize.getHeight();
  const limite = alto - MARGEN - PIE;
  let y = MARGEN;

  const reservar = (h: number) => {
    if (y + h > limite) {
      doc.addPage();
      y = MARGEN;
    }
  };

  const lineas = (texto: string, e: Estilo): string[] => {
    doc.setFont(e.fuente, e.peso);
    doc.setFontSize(e.tam);
    return doc.splitTextToSize(texto, ancho - MARGEN - (e.x ?? MARGEN)) as string[];
  };

  const escribir = (texto: string, e: Estilo) => {
    const paso = e.tam * 1.45;
    for (const linea of lineas(texto, e)) {
      reservar(paso);
      doc.setFont(e.fuente, e.peso);
      doc.setFontSize(e.tam);
      doc.setTextColor(...e.color);
      doc.text(linea, e.x ?? MARGEN, y + e.tam);
      y += paso;
    }
    y += e.despues ?? 0;
  };

  const regla = () => {
    doc.setDrawColor(...LINEA);
    doc.setLineWidth(0.6);
    doc.line(MARGEN, y, ancho - MARGEN, y);
  };

  const cuerpo: Estilo = { fuente: "helvetica", peso: "normal", tam: 10.5, color: TINTA };
  const rotulo: Estilo = { fuente: "courier", peso: "bold", tam: 8, color: GRIS };

  const dato = (nombre: string, valor: string, color: Rgb = TINTA) => {
    reservar(40);
    escribir(nombre.toUpperCase(), { ...rotulo, despues: 1 });
    escribir(valor, { ...cuerpo, color, despues: 8 });
  };

  const bloque = (b: BloquePdf) => {
    if (b.tipo === "parrafo") {
      escribir(b.texto, { ...cuerpo, despues: 8 });
    } else if (b.tipo === "lista") {
      b.items.forEach((item, i) => {
        const marca = b.numerada ? `${i + 1}.` : "•";
        reservar(cuerpo.tam * 1.45);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(cuerpo.tam);
        doc.setTextColor(...VERDE);
        doc.text(marca, MARGEN + 2, y + cuerpo.tam);
        escribir(item, { ...cuerpo, x: MARGEN + 20, despues: 3 });
      });
      y += 5;
    } else if (b.tipo === "nota") {
      escribir(b.texto, { ...cuerpo, peso: "italic", tam: 9.5, color: GRIS, despues: 8 });
    } else if (b.tipo === "enlace") {
      reservar(34);
      escribir(b.etiqueta, { ...cuerpo, peso: "bold", despues: 0 });
      const antes = y;
      escribir(b.url, { ...cuerpo, color: VERDE, despues: 8 });
      doc.link(MARGEN, antes, ancho - 2 * MARGEN, y - antes - 8, { url: b.url });
    } else {
      const e: Estilo = { ...cuerpo, tam: 9.5, x: MARGEN + 12 };
      reservar(lineas(b.texto, e).length * e.tam * 1.45 + 22);
      const inicio = y;
      escribir("POR COMPLETAR", { ...rotulo, color: AMBAR, x: MARGEN + 12, despues: 1 });
      escribir(b.texto, e);
      doc.setDrawColor(...AMBAR);
      doc.setLineWidth(1.5);
      doc.line(MARGEN + 2, inicio + 2, MARGEN + 2, y);
      y += 10;
    }
  };

  casos.forEach((p, indice) => {
    if (indice > 0) doc.addPage();
    y = MARGEN;
    const caso = contenidoCaso(p);

    escribir(perfil.nombre, { fuente: "helvetica", peso: "bold", tam: 11, color: TINTA });
    escribir(`${perfil.profesion} · ${perfil.enfoque}`, { ...cuerpo, tam: 9, color: GRIS, despues: 10 });
    regla();
    y += 18;

    escribir(caso.etiqueta.toUpperCase(), { ...rotulo, tam: 9, color: VERDE, despues: 4 });
    escribir(caso.titulo, { fuente: "times", peso: "bold", tam: 20, color: TINTA, despues: 14 });

    dato("Mi rol", caso.rol);
    if (caso.periodo) dato("Periodo", caso.periodo);
    else dato("Periodo", PERIODO_PENDIENTE, AMBAR);
    dato("Herramientas", caso.herramientas.join(" · "));
    y += 4;

    for (const s of caso.secciones) {
      reservar(70);
      regla();
      y += 12;
      escribir(s.numero, { ...rotulo, tam: 9, color: VERDE });
      escribir(s.titulo, { fuente: "times", peso: "bold", tam: 14, color: TINTA, despues: 6 });
      s.bloques.forEach(bloque);
      y += 6;
    }
  });

  const paginas = doc.getNumberOfPages();
  for (let n = 1; n <= paginas; n++) {
    doc.setPage(n);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...GRIS);
    doc.text(`${perfil.nombre} · ${contacto.correo}`, MARGEN, alto - 32);
    doc.text(`Página ${n} de ${paginas}`, ancho - MARGEN, alto - 32, { align: "right" });
  }
}

export async function generarPdfCasos(casos: Proyecto[]): Promise<Blob> {
  const { jsPDF: Documento } = await import("jspdf");
  const doc = new Documento({ unit: "pt", format: "a4" });
  doc.setProperties({
    title:
      casos.length === 1 && casos[0]
        ? `${casos[0].nombre} · Caso de estudio`
        : "Casos de estudio",
    author: perfil.nombre,
  });
  dibujarCasos(doc, casos);
  return doc.output("blob");
}
