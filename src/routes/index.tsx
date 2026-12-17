import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { DescargarPdf } from "@/components/descargar-pdf";
import { Pendiente } from "@/components/pendiente";
import {
  certificaciones,
  contacto,
  estudios,
  habilidades,
  idiomas,
  perfil,
  proyectos,
} from "@/content/portfolio";

const titulo = "Elisa María Plazas Figueroa · Ingeniera de Sistemas, Backend y Soporte Aplicativo";
const descripcion =
  "Portafolio de Elisa María Plazas Figueroa: más de 8 años en el sector financiero en desarrollo backend, soporte aplicativo y operación de sistemas de misión crítica 24/7.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: titulo },
      { name: "description", content: descripcion },
      { property: "og:title", content: titulo },
      { property: "og:description", content: descripcion },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Seccion({
  id,
  numero,
  titulo: tituloSeccion,
  children,
}: {
  id: string;
  numero: string;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{numero}</p>
        <h2 className="mt-2 font-display text-3xl text-foreground sm:text-4xl">{tituloSeccion}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      {/* Inicio */}
      <section id="inicio" className="fondo-rejilla">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center">
          <div className="min-w-0">
            <p className="flex items-start gap-2 font-mono text-xs uppercase tracking-[0.16em] text-primary">
              <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              <span>{perfil.ubicacion}</span>
            </p>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] text-foreground sm:text-6xl">
              {perfil.nombre}
            </h1>
            <p className="mt-4 text-lg text-foreground sm:text-xl">
              {perfil.profesion} <span className="text-primary">/</span> {perfil.enfoque}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {perfil.propuestaDeValor}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/"
                hash="proyectos"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/85"
              >
                Explorar proyectos <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                to="/"
                hash="contacto"
                className="inline-flex h-12 items-center justify-center rounded-md border border-border px-6 font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Contactarme
              </Link>
            </div>
          </div>

          <div className="min-w-0 rounded-lg border border-border bg-card shadow-panel">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="size-2.5 rounded-full bg-primary" aria-hidden />
              <span className="font-mono text-xs text-muted-foreground">perfil.resumen</span>
            </div>
            <dl className="divide-y divide-border">
              {perfil.datosClave.map((d) => (
                <div key={d.etiqueta} className="px-4 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {d.etiqueta}
                  </dt>
                  <dd className="mt-1 text-base text-foreground">{d.valor}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Sobre mí */}
      <Seccion id="sobre-mi" numero="01 · Sobre mí" titulo="Estabilidad operativa y modernización, con mirada hacia la IA">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <p className="text-lg leading-relaxed text-foreground/90">{perfil.resumen}</p>
            <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Cargos y áreas de interés
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {perfil.cargosDeInteres.map((c) => (
                <li key={c} className="rounded-md border border-border px-3 py-1.5 text-sm">
                  {c}
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Intereses profesionales
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {perfil.intereses.map((c) => (
                <li key={c} className="rounded-md bg-secondary px-3 py-1.5 text-sm">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 rounded-lg border border-border bg-card p-6">
            <h3 className="font-display text-xl">Fortalezas</h3>
            <ul className="mt-4 space-y-4">
              {perfil.fortalezas.map((f, i) => (
                <li key={f} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                  <span className="font-mono text-xs text-primary">0{i + 1}</span>
                  <span className="text-sm leading-relaxed text-foreground/90">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Seccion>

      {/* Habilidades */}
      <Seccion id="habilidades" numero="02 · Habilidades y herramientas" titulo="Con qué trabajo">
        <p className="-mt-4 mb-8 max-w-2xl text-sm text-muted-foreground">
          Los números junto a una herramienta llevan al caso de estudio donde la apliqué.
        </p>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {habilidades.map((cat) => (
            <div key={cat.categoria} className="min-w-0 rounded-lg border border-border bg-card p-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                {cat.categoria}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((item) => {
                  const usados = proyectos.filter((p) => p.herramientas.includes(item.nombre));
                  return (
                    <li
                      key={item.nombre}
                      className="max-w-full rounded-md border border-border px-2.5 py-1.5 text-sm"
                    >
                      <span>{item.nombre}</span>
                      {item.detalle && (
                        <span className="text-muted-foreground"> · {item.detalle}</span>
                      )}
                      {usados.map((p) => (
                        <Link
                          key={p.slug}
                          to="/proyectos/$slug"
                          params={{ slug: p.slug }}
                          aria-label={`${item.nombre} en el proyecto ${p.numero}: ${p.nombreCorto}`}
                          className="ml-1.5 inline-block rounded-sm bg-primary/15 px-1.5 font-mono text-xs text-primary hover:bg-primary hover:text-primary-foreground"
                        >
                          {p.numero}
                        </Link>
                      ))}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-lg border border-border bg-card p-5">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Idiomas</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {idiomas.map((i) => (
              <li key={i.idioma} className="text-sm">
                <span className="font-medium text-foreground">{i.idioma}</span>
                <span className="text-muted-foreground"> — {i.nivel}</span>
              </li>
            ))}
          </ul>
        </div>
      </Seccion>

      {/* Proyectos */}
      <Seccion id="proyectos" numero="03 · Proyectos" titulo="Casos de estudio">
        <ul className="grid gap-5 lg:grid-cols-3">
          {proyectos.map((p) => (
            <li key={p.slug} className="min-w-0">
              <Link
                to="/proyectos/$slug"
                params={{ slug: p.slug }}
                className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-3xl text-primary">{p.numero}</span>
                  <span className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {p.tipo}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl leading-snug text-foreground">
                  {p.nombre}
                </h3>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Objetivo
                </p>
                <p className="mt-1 text-sm leading-relaxed text-foreground/85">{p.objetivo}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {p.herramientas.map((h) => (
                    <li key={h} className="rounded-sm bg-secondary px-2 py-1 font-mono text-[11px]">
                      {h}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-primary">
                  Ver caso de estudio
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <DescargarPdf etiqueta="Descargar todos los casos en PDF" />
        </div>
      </Seccion>

      {/* Formación */}
      <Seccion id="formacion" numero="04 · Formación" titulo="Estudios y certificaciones">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Estudios formales
            </h3>
            <ol className="mt-5 space-y-6 border-l border-border pl-6">
              {estudios.map((e) => (
                <li key={e.titulo} className="relative">
                  <span
                    className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-primary"
                    aria-hidden
                  />
                  <p className="font-mono text-xs text-primary">{e.estado}</p>
                  <p className="mt-1 font-medium leading-snug text-foreground">{e.titulo}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{e.institucion}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Diplomados y certificaciones técnicas
            </h3>
            <ul className="mt-5 divide-y divide-border rounded-lg border border-border bg-card">
              {certificaciones.map((c) => (
                <li key={c.titulo} className="px-5 py-4">
                  <p className="font-medium leading-snug text-foreground">{c.titulo}</p>
                  {(c.entidad ?? c.fecha) && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {[c.entidad, c.fecha].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  {c.detalle && (
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {c.detalle}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Seccion>

      {/* Contacto */}
      <Seccion id="contacto" numero="05 · Contacto" titulo="Conversemos">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start">
          <div className="min-w-0">
            <p className="max-w-xl text-lg leading-relaxed text-foreground/90">
              {contacto.ubicacion} — {perfil.disponibilidad}.
            </p>
            <a
              href={`mailto:${contacto.correo}`}
              className="mt-6 inline-flex max-w-full items-center gap-3 rounded-md bg-primary px-5 py-3.5 font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              <Mail className="size-5 shrink-0" aria-hidden />
              <span className="min-w-0 break-all">{contacto.correo}</span>
            </a>
          </div>
          <ul className="grid gap-3">
            {[
              { texto: "LinkedIn", detalle: "elisa-maria-plazas-figueroa", url: contacto.linkedin },
              { texto: "GitHub", detalle: "ElisaMariaPlazas", url: contacto.github },
            ].map((l) => (
              <li key={l.texto}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border bg-card px-5 py-4 transition-colors hover:border-primary"
                >
                  <span className="min-w-0">
                    <span className="block font-medium text-foreground">{l.texto}</span>
                    <span className="block truncate font-mono text-xs text-muted-foreground">
                      {l.detalle}
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-primary" aria-hidden />
                </a>
              </li>
            ))}
            <li>
              {contacto.repositorio ? (
                <a
                  href={contacto.repositorio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-border bg-card px-5 py-4 transition-colors hover:border-primary"
                >
                  <span className="min-w-0">
                    <span className="block font-medium text-foreground">
                      Repositorio de este portafolio
                    </span>
                    <span className="block truncate font-mono text-xs text-muted-foreground">
                      {contacto.repositorio.replace(/^https?:\/\/(www\.)?github\.com\//, "")}
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-primary" aria-hidden />
                </a>
              ) : (
                <Pendiente>
                  Dirección del repositorio de GitHub con el código de este portafolio.
                </Pendiente>
              )}
            </li>
          </ul>
        </div>
      </Seccion>
    </>
  );
}
