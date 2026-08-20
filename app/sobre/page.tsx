import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Code2,
  Layers3,
  Palette,
  Sparkles,
} from "lucide-react";

export default function SobrePage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-5xl">
        {/* Volver */}

        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Volver al inicio
        </Link>

        {/* Encabezado */}

        <section className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-transparent p-8 md:p-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            <Sparkles size={16} />
            Sobre el proyecto
          </div>

          <h1 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Sobre BCodeX
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            BCodeX es un espacio dedicado al desarrollo web interactivo, donde
            se reúnen proyectos, animaciones y experimentos creados utilizando
            tecnologías que forman parte del desarrollo web moderno.
          </p>
        </section>

        {/* ¿Qué es BCodeX? */}

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-white">¿Qué es BCodeX?</h2>

          <p className="mt-6 leading-8 text-zinc-400">
            BCodeX nace como un portafolio para mostrar diferentes proyectos
            desarrollados a partir de HTML, CSS y JavaScript. El sitio está
            especialmente orientado a experiencias visuales e interactivas, por
            lo que una parte importante del contenido está relacionada con
            animaciones y gráficos generados directamente en el navegador.
          </p>

          <p className="mt-5 leading-8 text-zinc-400">
            Además de presentar el resultado final de cada proyecto, BCodeX
            permite conocer cómo está construido. Los proyectos incluyen
            información sobre las tecnologías utilizadas y, cuando corresponde,
            el código fuente de HTML, CSS y JavaScript.
          </p>
        </section>

        {/* Objetivo */}

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-white">Objetivo del sitio</h2>

          <p className="mt-6 leading-8 text-zinc-400">
            El objetivo de BCodeX es documentar y presentar proyectos
            interactivos de una forma sencilla de explorar. La idea no es
            solamente mostrar una animación terminada, sino también ofrecer
            contexto sobre la tecnología utilizada y permitir que el visitante
            pueda examinar el código que hace posible cada experiencia.
          </p>

          <p className="mt-5 leading-8 text-zinc-400">
            De esta manera, el sitio funciona tanto como portafolio como
            colección de ejemplos prácticos para personas interesadas en
            aprender sobre desarrollo web, gráficos y animaciones.
          </p>
        </section>

        {/* Tecnologías */}

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-white">
            Tecnologías utilizadas
          </h2>

          <p className="mt-5 leading-8 text-zinc-400">
            Los proyectos publicados en BCodeX utilizan diferentes tecnologías
            dependiendo del tipo de experiencia que se quiera desarrollar.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {/* HTML CSS JS */}

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <Code2 size={26} className="mb-4 text-cyan-400" />

              <h3 className="text-xl font-semibold text-white">
                HTML, CSS y JavaScript
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Son las tecnologías principales utilizadas para construir la
                estructura, los estilos y la lógica de los proyectos web.
              </p>
            </div>

            {/* Canvas */}

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <Palette size={26} className="mb-4 text-cyan-400" />

              <h3 className="text-xl font-semibold text-white">Canvas API</h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Se utiliza para crear gráficos 2D, sistemas de partículas,
                efectos visuales, dibujos dinámicos y diferentes tipos de
                animaciones mediante JavaScript.
              </p>
            </div>

            {/* Three.js */}

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <Layers3 size={26} className="mb-4 text-cyan-400" />

              <h3 className="text-xl font-semibold text-white">Three.js</h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Se utiliza para desarrollar experiencias tridimensionales,
                escenas 3D, modelos, iluminación, cámaras y animaciones
                interactivas dentro del navegador.
              </p>
            </div>

            {/* JavaScript */}

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <BookOpen size={26} className="mb-4 text-cyan-400" />

              <h3 className="text-xl font-semibold text-white">
                Aprendizaje práctico
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                El sitio también incorpora contenido explicativo para comprender
                conceptos relacionados con Canvas API, Three.js y el desarrollo
                de experiencias interactivas.
              </p>
            </div>
          </div>
        </section>

        {/* Qué puedes encontrar */}

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-white">
            ¿Qué puedes encontrar en BCodeX?
          </h2>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <h3 className="text-xl font-semibold text-white">
                Proyectos interactivos
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Una colección de animaciones y experiencias que puedes ejecutar
                directamente desde el navegador.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <h3 className="text-xl font-semibold text-white">
                Código fuente
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Los proyectos permiten consultar sus archivos principales para
                entender cómo fueron construidos y experimentar con ellos.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
              <h3 className="text-xl font-semibold text-white">
                Contenido educativo
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Las páginas de documentación explican conceptos relacionados con
                las tecnologías utilizadas en los proyectos, acompañados de
                ejemplos de código.
              </p>
            </div>
          </div>
        </section>

        {/* Forma de aprendizaje */}

        <section className="mt-16">
          <h2 className="text-3xl font-bold text-white">
            Aprender mediante proyectos
          </h2>

          <p className="mt-6 leading-8 text-zinc-400">
            Una de las ideas principales de BCodeX es utilizar proyectos
            pequeños y ejemplos visuales como una forma práctica de aprender.
            Ver una animación funcionando permite relacionar el código con el
            resultado que produce en pantalla.
          </p>

          <p className="mt-5 leading-8 text-zinc-400">
            Por esta razón, las animaciones forman una parte importante del
            contenido. Cada proyecto puede servir como punto de partida para
            modificar parámetros, estudiar diferentes técnicas o crear una
            versión propia.
          </p>
        </section>

        {/* Explorar */}

        <section className="mt-16 rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-8 md:p-10">
          <h2 className="text-3xl font-bold text-white">Explora BCodeX</h2>

          <p className="mt-5 max-w-3xl leading-8 text-zinc-300">
            Puedes comenzar explorando los proyectos disponibles o consultar las
            guías sobre las tecnologías utilizadas para conocer con mayor
            detalle cómo funcionan las animaciones y gráficos en el navegador.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/#proyectos"
              className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:bg-cyan-300"
            >
              Explorar proyectos
            </Link>

            <Link
              href="/"
              className="rounded-xl border border-white/10 px-6 py-3 font-semibold text-white transition hover:border-cyan-400"
            >
              Volver al inicio
            </Link>
          </div>
        </section>

        {/* Nota final */}

        <section className="mt-16 mb-20">
          <p className="text-sm leading-7 text-zinc-500">
            BCodeX es un proyecto enfocado en la experimentación, el aprendizaje
            y la creación de experiencias interactivas para la web. El contenido
            del sitio se irá ampliando con nuevos proyectos, ejemplos y
            documentación.
          </p>
        </section>
      </div>
    </main>
  );
}
