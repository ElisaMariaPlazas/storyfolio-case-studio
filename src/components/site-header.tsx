import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { perfil } from "@/content/portfolio";

const enlaces = [
  { hash: "inicio", texto: "Inicio" },
  { hash: "sobre-mi", texto: "Sobre mí" },
  { hash: "habilidades", texto: "Habilidades" },
  { hash: "proyectos", texto: "Proyectos" },
  { hash: "formacion", texto: "Formación" },
  { hash: "contacto", texto: "Contacto" },
];

export function SiteHeader() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          to="/"
          hash="inicio"
          onClick={() => setAbierto(false)}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary font-mono text-sm font-bold text-primary-foreground">
            EP
          </span>
          <span className="truncate font-display text-lg text-foreground">
            {perfil.nombreCorto}
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {enlaces.map((e) => (
            <Link
              key={e.hash}
              to="/"
              hash={e.hash}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {e.texto}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          onClick={() => setAbierto((v) => !v)}
          className="grid size-11 shrink-0 place-items-center rounded-md border border-border text-foreground md:hidden"
        >
          {abierto ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {abierto && (
        <nav
          id="menu-movil"
          aria-label="Menú móvil"
          className="border-t border-border bg-background px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col">
            {enlaces.map((e) => (
              <li key={e.hash}>
                <Link
                  to="/"
                  hash={e.hash}
                  onClick={() => setAbierto(false)}
                  className="block rounded-md px-3 py-3 text-base text-foreground hover:bg-secondary"
                >
                  {e.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
