import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {/* BCodex */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white">BCodeX</h2>

            <p className="mt-3 text-sm leading-7 text-zinc-400">
              Colección de proyectos interactivos desarrollados con Canvas API,
              JavaScript y Three.js para aprender programación gráfica de forma
              práctica.
            </p>
          </div>

          {/* Navegación */}
          <div className="text-center">
            <h3 className="mb-4 font-semibold text-white">Navegación</h3>

            <div className="flex flex-col gap-3 text-zinc-400">
              <Link href="/sobre" className="hover:text-cyan-400">
                Sobre
              </Link>

              <Link href="/contacto" className="hover:text-cyan-400">
                Contacto
              </Link>

              <Link href="/tutoriales" className="hover:text-cyan-400">
                Tutoriales
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div className="text-center md:text-right">
            <h3 className="mb-4 font-semibold text-white">Legal</h3>

            <div className="flex flex-col gap-3 text-zinc-400">
              <Link href="/privacidad" className="hover:text-cyan-400">
                Política de privacidad
              </Link>

              <Link href="/cookies" className="hover:text-cyan-400">
                Cookies
              </Link>

              <Link href="/terminos" className="hover:text-cyan-400">
                Términos y condiciones
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} BCodeX · Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
