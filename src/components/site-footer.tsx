import { contacto, perfil } from "@/content/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {perfil.nombre} · {contacto.ubicacion}
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a className="hover:text-primary" href={`mailto:${contacto.correo}`}>
            Correo
          </a>
          <a
            className="hover:text-primary"
            href={contacto.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="hover:text-primary"
            href={contacto.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
