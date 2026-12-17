import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { DescargarPdf } from "@/components/descargar-pdf";
import { Pendiente } from "@/components/pendiente";
import { proyectos, seccionesCaso, type SeccionId } from "@/content/portfolio";
import { PERIODO_PENDIENTE } from "@/lib/caso-pdf";

export const Route = createFileRoute("/proyectos/$slug")({
  loader: ({ params }) => {
    const proyecto = proyectos.find((p) => p.slug === params.slug);
    if (!proyecto) throw notFound();
    return { proyecto };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Caso de estudio no encontrado" }, { name: "robots", content: "noindex" }] };
    }
    const t = `${loaderData.proyecto.nombreCorto} · Caso de estudio · Elisa Plazas`;
    const d = loaderData.proyecto.objetivo;
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CasoDeEstudio,
  notFoundComponent: NoEncontrado,
  errorComponent: ErrorCaso,
});

function NoEncontrado() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
      <h1 className="font-display text-3xl">Caso de estudio no encontrado</h1>
      <p className="mt-3 text-muted-foreground">El proyecto que buscas no existe o cambió de dirección.</p>
      <Link
        to="/"
        hash="proyectos"
        className="mt-6 inline-flex h-11 items-center rounded-md bg-primary px-5 font-medium text-primary-foreground"
      >
        Ver todos los proyectos
      </Link>
    </div>
  );
}

function ErrorCaso({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
      <h1 className="font-display text-3xl">No se pudo cargar este caso</h1>
      <Link to="/" hash="proyectos" className="mt-6 inline-block text-primary underline">
        Volver a proyectos
      </Link>
    </div>
  );
}

function Bloque({
  id,
  numero,
  titulo,
  children,
}: {
  id: SeccionId;
  numero: string;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="border-t border-border py-10">
      <p className="font-mono text-xs text-primary">{numero}</p>
      <h2 id={`${id}-titulo`} className="mt-1 font-display text-2xl text-foreground sm:text-3xl">
        {titulo}
      </h2>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

function CasoDeEstudio() {
  const { proyecto: p } = Route.useLoaderData();
  const indice = proyectos.findIndex((x) => x.slug === p.slug);
  const anterior = proyectos[indice - 1];
  const siguiente = proyectos[indice + 1];
  const pendientesDe = (s: SeccionId) => p.pendientes.filter((x) => x.seccion === s);
  const listaPendientes = (s: SeccionId) =>
    pendientesDe(s).map((x) => <Pendiente key={x.texto}>{x.texto}</Pendiente>);

  return (
    <article>
      {/* Encabezado */}
      <header className="fondo-rejilla border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <Link
            to="/"
            hash="proyectos"
            className="inline-flex items-center gap-2 py-2 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden /> Todos los proyectos
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-primary">Caso {p.numero}</span>
            <span className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {p.tipo}
            </span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-3xl leading-tight text-foreground sm:text-5xl">
            {p.nombre}
          </h1>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
            <div className="bg-card p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Mi rol
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-foreground">{p.rol}</dd>
            </div>
            <div className="bg-card p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Periodo
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed">
                {p.periodo ?? (
                  <span data-pendiente className="text-accent">
                    {PERIODO_PENDIENTE}
                  </span>
                )}
              </dd>
            </div>
            <div className="bg-card p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Herramientas
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {p.herramientas.map((h) => (
                  <span key={h} className="rounded-sm bg-secondary px-2 py-1 font-mono text-[11px]">
                    {h}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          <div className="mt-6">
            <DescargarPdf slug={p.slug} etiqueta="Descargar este caso en PDF" />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-x-12 px-5 sm:px-8 lg:grid-cols-[200px_minmax(0,1fr)]">
        {/* Índice del caso */}
        <nav
          aria-label="Secciones del caso"
          className="sticky top-16 z-30 -mx-5 min-w-0 border-b border-border bg-background/95 px-5 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-24 lg:mx-0 lg:self-start lg:border-b-0 lg:bg-transparent lg:px-0 lg:py-10 lg:backdrop-blur-none"
        >
          <ul className="flex gap-1 overflow-x-auto py-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-border lg:py-0">
            {seccionesCaso.map((s, i) => (
              <li key={s.id} className="shrink-0">
                <a
                  href={`#${s.id}`}
                  className="block whitespace-nowrap rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-primary lg:-ml-px lg:rounded-none lg:border-l lg:border-transparent lg:px-4 lg:hover:border-primary"
                >
                  <span className="mr-2 font-mono text-xs text-primary">0{i + 1}</span>
                  {s.titulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 pb-10 [&>section:first-child]:border-t-0">
          <Bloque id="contexto" numero="01" titulo="Contexto">
            <p className="max-w-3xl text-lg leading-relaxed text-foreground/90">{p.contexto}</p>
            {listaPendientes("contexto")}
          </Bloque>

          <Bloque id="objetivo" numero="02" titulo="Objetivo">
            <p className="max-w-3xl border-l-2 border-primary pl-5 text-lg leading-relaxed text-foreground">
              {p.objetivo}
            </p>
            {listaPendientes("objetivo")}
          </Bloque>

          <Bloque id="contribucion" numero="03" titulo="Mi contribución">
            <p className="text-sm text-muted-foreground">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em]">Rol · </span>
              <span className="text-foreground">{p.rol}</span>
            </p>
            {p.contribucion.length > 0 && (
              <ul className="grid gap-3 sm:grid-cols-2">
                {p.contribucion.map((c) => (
                  <li
                    key={c}
                    className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-lg border border-border bg-card p-4"
                  >
                    <Check className="mt-0.5 size-4 text-primary" aria-hidden />
                    <span className="text-foreground/90">{c}</span>
                  </li>
                ))}
              </ul>
            )}
            {listaPendientes("contribucion")}
          </Bloque>

          <Bloque id="proceso" numero="04" titulo="Proceso">
            <ol className="max-w-3xl">
              {p.proceso.map((paso, i) => (
                <li
                  key={paso}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-l border-border pb-6 pl-5 last:pb-0"
                >
                  <span className="-ml-[37px] grid size-8 place-items-center rounded-full border border-primary bg-background font-mono text-xs text-primary">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-foreground/90">{paso}</span>
                </li>
              ))}
            </ol>
            {listaPendientes("proceso")}
          </Bloque>

          <Bloque id="evidencias" numero="05" titulo="Evidencias">
            <ul className="grid gap-3 sm:grid-cols-2">
              {p.evidencias.map((e) => (
                <li
                  key={e}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-lg border border-border bg-card p-4"
                >
                  <Check className="mt-0.5 size-4 text-primary" aria-hidden />
                  <span className="text-foreground/90">{e}</span>
                </li>
              ))}
            </ul>
            {p.notaEvidencias && (
              <p className="grid max-w-3xl grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-lg bg-secondary p-4 text-sm text-foreground/90">
                <Lock className="mt-0.5 size-4 text-muted-foreground" aria-hidden />
                <span>
                  {p.notaEvidencias} {p.notaEnlace}
                </span>
              </p>
            )}
            {p.enlaces.length > 0 && (
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {p.enlaces.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-primary px-5 font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {l.etiqueta} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                ))}
              </div>
            )}
            {listaPendientes("evidencias")}
          </Bloque>

          <Bloque id="resultado" numero="06" titulo="Resultado y aprendizaje">
            <p className="max-w-3xl text-lg leading-relaxed text-foreground/90">{p.resultado}</p>
            {listaPendientes("resultado")}
          </Bloque>

          {/* Navegación entre casos */}
          <nav
            aria-label="Otros casos de estudio"
            className="grid gap-3 border-t border-border pt-8 sm:grid-cols-2"
          >
            {anterior ? (
              <Link
                to="/proyectos/$slug"
                params={{ slug: anterior.slug }}
                className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <ArrowLeft className="size-3.5" aria-hidden /> Caso anterior
                </span>
                <span className="mt-2 block font-display text-lg">{anterior.nombreCorto}</span>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {siguiente ? (
              <Link
                to="/proyectos/$slug"
                params={{ slug: siguiente.slug }}
                className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary sm:text-right"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground sm:justify-end">
                  Caso siguiente <ArrowRight className="size-3.5" aria-hidden />
                </span>
                <span className="mt-2 block font-display text-lg">{siguiente.nombreCorto}</span>
              </Link>
            ) : (
              <Link
                to="/"
                hash="contacto"
                className="rounded-lg border border-primary bg-primary/10 p-5 transition-colors hover:bg-primary/20 sm:text-right"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground sm:justify-end">
                  ¿Hablamos? <ArrowRight className="size-3.5" aria-hidden />
                </span>
                <span className="mt-2 block font-display text-lg">Contactarme</span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
