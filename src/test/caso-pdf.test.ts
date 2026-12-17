import { describe, expect, it } from "vitest";

import { proyectos, seccionesCaso } from "@/content/portfolio";
import { contenidoCaso, type BloquePdf } from "@/lib/caso-pdf";

const textos = (b: BloquePdf): string[] =>
  b.tipo === "lista" ? b.items : b.tipo === "enlace" ? [b.etiqueta, b.url] : [b.texto];

describe("contenido del PDF de un caso de estudio", () => {
  it.each(proyectos)("$slug conserva las seis secciones en orden y todo su contenido", (p) => {
    const caso = contenidoCaso(p);
    expect(caso.secciones.map((s) => s.titulo)).toEqual(seccionesCaso.map((s) => s.titulo));

    const todo = caso.secciones.flatMap((s) => s.bloques.flatMap(textos)).join("\n");
    const esperado = [
      p.contexto,
      p.objetivo,
      p.rol,
      p.resultado,
      ...p.contribucion,
      ...p.proceso,
      ...p.evidencias,
      ...p.enlaces.map((l) => l.url),
      ...(p.notaEvidencias ? [p.notaEvidencias] : []),
    ];
    for (const t of esperado) expect(todo).toContain(t);
    expect(caso.titulo).toBe(p.nombre);
    expect(caso.herramientas).toEqual(p.herramientas);
  });

  it.each(proyectos)("$slug no rellena lo que falta: queda como pendiente", (p) => {
    const caso = contenidoCaso(p);
    expect(caso.periodo).toBe(p.periodo);
    for (const s of caso.secciones) {
      const pendientes = s.bloques.filter((b) => b.tipo === "pendiente").map((b) => b.texto);
      expect(pendientes).toEqual(p.pendientes.filter((x) => x.seccion === s.id).map((x) => x.texto));
    }
  });
});
