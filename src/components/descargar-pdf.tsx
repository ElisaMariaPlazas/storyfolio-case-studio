import { Download } from "lucide-react";
import { useEffect, useState } from "react";
import { proyectos } from "@/content/portfolio";
import { generarPdfCasos, nombreArchivo } from "@/lib/caso-pdf";

function descargar(blob: Blob, nombre: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

async function entregar(blob: Blob, nombre: string) {
  const archivo = new File([blob], nombre, { type: "application/pdf" });
  const tactil = matchMedia("(pointer: coarse)").matches;
  if (tactil && navigator.canShare?.({ files: [archivo] })) {
    try {
      await navigator.share({ files: [archivo], title: nombre });
      return;
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return;
    }
  }
  descargar(blob, nombre);
}

/** Descarga en PDF un caso (con `slug`) o todos los casos (sin `slug`). */
export function DescargarPdf({ slug, etiqueta }: { slug?: string; etiqueta: string }) {
  const [pdf, setPdf] = useState<Blob | null>(null);
  const [estado, setEstado] = useState<"reposo" | "generando" | "error">("reposo");

  // El PDF se prepara al cargar la página para que el clic descargue al instante
  // (los celulares bloquean descargas que empiezan tras una espera).
  useEffect(() => {
    let vigente = true;
    setPdf(null);
    const casos = slug ? proyectos.filter((p) => p.slug === slug) : proyectos;
    generarPdfCasos(casos)
      .then((blob) => {
        if (vigente) setPdf(blob);
      })
      .catch((e: unknown) => console.error(e));
    return () => {
      vigente = false;
    };
  }, [slug]);

  const alHacerClic = async () => {
    const casos = slug ? proyectos.filter((p) => p.slug === slug) : proyectos;
    const nombre = nombreArchivo(casos);
    if (pdf) {
      setEstado("reposo");
      void entregar(pdf, nombre);
      return;
    }
    setEstado("generando");
    try {
      const blob = await generarPdfCasos(casos);
      setPdf(blob);
      setEstado("reposo");
      descargar(blob, nombre);
    } catch (e) {
      console.error(e);
      setEstado("error");
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={alHacerClic}
        disabled={estado === "generando"}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-primary px-5 font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground disabled:opacity-60 sm:w-auto"
      >
        <Download className="size-4 shrink-0" aria-hidden />
        {estado === "generando" ? "Preparando PDF…" : etiqueta}
      </button>
      {estado === "error" && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          No se pudo generar el PDF. Inténtalo de nuevo.
        </p>
      )}
    </div>
  );
}
