import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Code2,
  ExternalLink,
  Scale,
  ShieldCheck,
} from "lucide-react";

export default function TerminosPage() {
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
            <Scale size={17} />
            Términos de uso
          </div>

          <h1 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Términos y condiciones
          </h1>

          <p className="mt-5 leading-8 text-zinc-400">
            Estos términos establecen las condiciones generales para utilizar
            BCodex, consultar sus contenidos y acceder a los proyectos y
            recursos disponibles en el sitio.
          </p>

          <p className="mt-4 text-sm text-zinc-500">
            Última actualización: 18 de agosto de 2026
          </p>
        </header>

        <div className="space-y-12">
          {/* 1 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              1. Aceptación de los términos
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Al acceder y utilizar BCodex, aceptas estos términos de uso. Si no
              estás de acuerdo con alguna de sus disposiciones, puedes dejar de
              utilizar el sitio.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Estos términos pueden actualizarse cuando sea necesario para
              reflejar cambios en el funcionamiento, contenido o servicios
              disponibles en BCodex.
            </p>
          </section>

          {/* 2 */}

          <section>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
              <BookOpen size={22} className="text-cyan-400" />
              2. Sobre BCodex
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              BCodex es un sitio dedicado a mostrar proyectos y experimentos
              relacionados con el desarrollo web, especialmente animaciones,
              gráficos interactivos y tecnologías como HTML, CSS, JavaScript,
              Canvas API y Three.js.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              El contenido tiene principalmente una finalidad educativa,
              demostrativa y de exploración técnica.
            </p>
          </section>

          {/* 3 */}

          <section>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
              <Code2 size={22} className="text-cyan-400" />
              3. Proyectos y código
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Algunos proyectos disponibles en BCodex pueden incluir una opción
              para consultar o descargar sus archivos de código.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              El uso de dichos archivos debe realizarse respetando las
              condiciones de licencia o atribución que correspondan a cada
              proyecto y a los recursos utilizados en él.
            </p>

            <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6">
              <div className="flex gap-4">
                <ShieldCheck className="mt-1 shrink-0 text-cyan-400" />

                <div>
                  <h3 className="font-semibold text-white">Uso responsable</h3>

                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    Antes de reutilizar un proyecto o alguno de sus recursos,
                    revisa las condiciones aplicables al material
                    correspondiente.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 4 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              4. Propiedad intelectual
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              El diseño, estructura, textos, elementos gráficos y demás
              contenidos originales de BCodex pertenecen a sus respectivos
              titulares, salvo que se indique expresamente lo contrario.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Las marcas, bibliotecas, frameworks, imágenes, modelos, texturas u
              otros recursos pertenecientes a terceros mantienen sus respectivos
              derechos y condiciones de uso.
            </p>
          </section>

          {/* 5 */}

          <section>
            <h2 className="text-2xl font-bold text-white">5. Uso permitido</h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Puedes utilizar BCodex para consultar sus contenidos, explorar los
              proyectos publicados y aprender sobre las tecnologías utilizadas
              en ellos.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              No debes utilizar el sitio de una manera que pueda perjudicar su
              funcionamiento, interferir con otros usuarios o intentar acceder
              de forma no autorizada a sistemas o información.
            </p>
          </section>

          {/* 6 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              6. Exactitud del contenido
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Se procura mantener la información publicada en BCodex clara y
              actualizada. Sin embargo, el contenido puede contener errores,
              cambios pendientes de actualización o ejemplos que necesiten
              modificaciones debido a la evolución de las tecnologías web.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Los ejemplos de código tienen una finalidad principalmente
              educativa y pueden requerir ajustes dependiendo del navegador,
              dispositivo, entorno de desarrollo o versiones de las herramientas
              utilizadas.
            </p>
          </section>

          {/* 7 */}

          <section>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
              <ExternalLink size={22} className="text-cyan-400" />
              7. Enlaces externos
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              BCodex puede incluir enlaces hacia sitios web, documentación,
              repositorios u otros recursos externos.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Estos sitios son administrados por terceros. BCodex no controla
              necesariamente su contenido, disponibilidad, políticas de
              privacidad o condiciones de uso.
            </p>
          </section>

          {/* 8 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              8. Disponibilidad del sitio
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Se intenta mantener BCodex disponible y funcionando correctamente,
              pero no se garantiza que el sitio esté disponible de manera
              permanente o sin interrupciones.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              También pueden realizarse cambios, actualizaciones, mantenimientos
              o modificaciones en los proyectos y funcionalidades del sitio.
            </p>
          </section>

          {/* 9 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              9. Limitación de responsabilidad
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              BCodex proporciona sus contenidos y proyectos con una finalidad
              informativa y educativa. El uso que cada visitante haga de los
              ejemplos, recursos o código disponible es responsabilidad del
              propio usuario.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Antes de utilizar código o recursos en un proyecto propio, se
              recomienda comprobar sus requisitos, dependencias y condiciones de
              uso.
            </p>
          </section>

          {/* 10 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              10. Privacidad y cookies
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              El tratamiento de información relacionada con los visitantes se
              encuentra explicado en la{" "}
              <Link
                href="/privacidad"
                className="text-cyan-400 underline underline-offset-4 transition hover:text-cyan-300"
              >
                Política de privacidad
              </Link>
              .
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              Para conocer cómo pueden utilizarse las cookies y tecnologías
              similares en el sitio, puedes consultar la{" "}
              <Link
                href="/cookies"
                className="text-cyan-400 underline underline-offset-4 transition hover:text-cyan-300"
              >
                Política de cookies
              </Link>
              .
            </p>
          </section>

          {/* 11 */}

          <section>
            <h2 className="text-2xl font-bold text-white">
              11. Cambios en los términos
            </h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Estos términos pueden modificarse cuando existan cambios
              importantes en BCodex, en sus funcionalidades o en la forma en que
              se ofrecen sus contenidos.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              La fecha de actualización indicada al comienzo de esta página
              permite identificar cuándo se revisó por última vez el documento.
            </p>
          </section>

          {/* 12 */}

          <section>
            <h2 className="text-2xl font-bold text-white">12. Contacto</h2>

            <p className="mt-5 leading-8 text-zinc-400">
              Si tienes preguntas sobre estos términos, el contenido del sitio o
              los proyectos publicados, puedes comunicarte a través de la{" "}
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

        {/* Cierre */}

        <section className="mt-16 mb-10 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-6 md:p-8">
          <h2 className="text-xl font-bold text-white">Uso de BCodex</h2>

          <p className="mt-3 leading-7 text-zinc-400">
            Al utilizar el sitio, esperamos que puedas aprovechar sus proyectos
            y recursos como una herramienta para aprender, experimentar y
            desarrollar tus propias ideas de forma responsable.
          </p>
        </section>
      </div>
    </main>
  );
}
