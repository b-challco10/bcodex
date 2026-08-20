import Link from "next/link";
import { ArrowLeft, Cookie, ShieldCheck } from "lucide-react";

export default function CookiesPage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-4xl">
        {/* Volver */}

        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Volver al inicio
        </Link>

        {/* Encabezado */}

        <header className="mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            <Cookie size={17} />
            Cookies
          </div>

          <h1 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Política de cookies
          </h1>

          <p className="mt-5 leading-8 text-zinc-400">
            Esta página explica qué son las cookies, para qué pueden utilizarse
            en BCodex y cómo pueden gestionarse desde el navegador.
          </p>

          <p className="mt-4 text-sm text-zinc-500">
            Última actualización: 18 de agosto de 2026
          </p>
        </header>

        {/* Contenido */}

        <div className="space-y-12">
          {/* 1 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              1. ¿Qué son las cookies?
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Las cookies son pequeños archivos de información que un sitio web
              puede almacenar en el navegador del visitante. Permiten que
              determinadas funciones recuerden información durante una visita o
              entre diferentes visitas.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              También pueden utilizarse tecnologías similares para almacenar o
              consultar información relacionada con el dispositivo desde el que
              se accede a un sitio web.
            </p>
          </section>

          {/* 2 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              2. ¿Para qué pueden utilizarse?
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Dependiendo de las funciones y servicios incorporados en BCodex,
              las cookies pueden utilizarse para diferentes finalidades.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
                <h3 className="font-semibold text-white">Funcionamiento</h3>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  Pueden ser necesarias para determinadas funciones técnicas del
                  sitio.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
                <h3 className="font-semibold text-white">Preferencias</h3>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  Pueden permitir recordar determinadas preferencias de
                  navegación.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
                <h3 className="font-semibold text-white">Estadísticas</h3>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  Si se incorporan herramientas de análisis, pueden utilizarse
                  para comprender cómo se utiliza el sitio.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
                <h3 className="font-semibold text-white">Publicidad</h3>

                <p className="mt-2 text-sm leading-6 text-zinc-500">
                  Los servicios publicitarios pueden utilizar cookies para
                  mostrar anuncios y medir su rendimiento.
                </p>
              </div>
            </div>
          </section>

          {/* 3 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              3. Cookies de terceros
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Algunas funciones de BCodex pueden depender de servicios
              proporcionados por terceros. Estos servicios pueden utilizar sus
              propias cookies o tecnologías similares de acuerdo con sus
              respectivas políticas.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              La presencia y finalidad de estas cookies dependerá de los
              servicios externos que estén activos en cada momento.
            </p>
          </section>

          {/* 4 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              4. Publicidad y cookies
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Si BCodex incorpora publicidad mediante servicios de terceros,
              estos pueden utilizar cookies para determinadas funciones
              relacionadas con la publicidad, como mostrar anuncios, limitar la
              frecuencia con la que aparecen o medir su rendimiento.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              La información específica sobre las cookies utilizadas con fines
              publicitarios se actualizará cuando dichos servicios sean
              incorporados al sitio.
            </p>
          </section>

          {/* 5 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              5. ¿Cómo gestionar las cookies?
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              La mayoría de los navegadores permiten controlar, bloquear o
              eliminar las cookies desde sus opciones de configuración.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Puedes consultar la configuración de privacidad y cookies del
              navegador que utilizas para conocer las opciones disponibles.
            </p>

            <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6">
              <div className="flex gap-4">
                <ShieldCheck className="mt-1 shrink-0 text-cyan-400" />

                <div>
                  <h3 className="font-semibold text-white">Ten en cuenta</h3>

                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    Desactivar determinadas cookies puede afectar al
                    funcionamiento de algunas características de un sitio web.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 6 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              6. Cookies utilizadas por BCodex
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              BCodex puede modificar los servicios y funcionalidades disponibles
              a lo largo del tiempo. Por este motivo, las cookies utilizadas
              pueden cambiar cuando se incorporen nuevas herramientas al sitio.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Cuando se incorporen servicios que utilicen cookies, esta página
              podrá actualizarse para explicar su finalidad y funcionamiento de
              forma más específica.
            </p>
          </section>

          {/* 7 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              7. Relación con la política de privacidad
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              El uso de cookies puede implicar el tratamiento de determinada
              información relacionada con la navegación. Para conocer cómo
              BCodex aborda la privacidad de los visitantes, puedes consultar
              nuestra{" "}
              <Link
                href="/privacidad"
                className="text-cyan-400 underline underline-offset-4 transition hover:text-cyan-300"
              >
                Política de privacidad
              </Link>
              .
            </p>
          </section>

          {/* 8 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              8. Cambios en esta política
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Esta política puede actualizarse cuando se incorporen nuevos
              servicios, funcionalidades o tecnologías al sitio.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              La fecha de actualización que aparece al principio de esta página
              permite conocer cuándo fue revisado por última vez su contenido.
            </p>
          </section>

          {/* 9 */}

          <section>
            <h2 className="text-2xl font-bold text-white">9. Contacto</h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Si tienes alguna pregunta relacionada con esta política o con el
              uso de cookies en BCodex, puedes comunicarte mediante nuestra{" "}
              <Link
                href="/contacto"
                className="text-cyan-400 underline underline-offset-4 transition hover:text-cyan-300"
              >
                página de contacto
              </Link>
              .
            </p>
          </section>
        </div>

        {/* Nota final */}

        <section className="mt-16 mb-10 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-6 md:p-8">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <Cookie size={20} className="text-cyan-400" />
            Sobre las cookies
          </h2>

          <p className="mt-3 leading-7 text-zinc-400">
            Las tecnologías utilizadas por BCodex pueden cambiar con el tiempo.
            Esta política se actualizará cuando sea necesario para reflejar los
            servicios realmente utilizados por el sitio.
          </p>
        </section>
      </div>
    </main>
  );
}
